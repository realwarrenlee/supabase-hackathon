import { act, cleanup, render, screen } from "@testing-library/react"
import { afterEach, beforeEach, expect, it, vi } from "vitest"
import PlayPage from "@/app/play/[sessionId]/page"

const { handlers, replace } = vi.hoisted(() => ({
  handlers: {} as Record<string, (event: { payload: unknown }) => void>,
  replace: vi.fn(),
}))
const router = { replace }

vi.mock("next/navigation", () => ({
  useParams: () => ({ sessionId: "test-session" }),
  useRouter: () => router,
}))
vi.mock("@/lib/supabase/client", () => ({
  createClient: () => {
    const channel = {
      on: (_type: string, filter: { event: string }, handler: typeof handlers[string]) => {
        handlers[filter.event] = handler
        return channel
      },
      subscribe: vi.fn(),
    }
    return { channel: () => channel, removeChannel: vi.fn() }
  },
}))

beforeEach(() => {
  sessionStorage.clear()
  replace.mockClear()
  for (const key of Object.keys(handlers)) delete handlers[key]
  vi.stubGlobal("fetch", vi.fn(async () => Response.json({ session: { status: "lobby" } })))
})

afterEach(() => {
  cleanup()
  vi.useRealTimers()
  vi.unstubAllGlobals()
})

it("redirects participants without a stored token to the join page", () => {
  render(<PlayPage />)
  expect(replace).toHaveBeenCalledWith("/join")
  expect(fetch).not.toHaveBeenCalled()
})

it("resets an expired timer when the next question arrives", async () => {
  sessionStorage.setItem("hoot_participant_token", "participant-token")
  render(<PlayPage />)
  await screen.findByText("Waiting for host to start…")
  vi.useFakeTimers()

  function showQuestion(id: string, seconds: number, startedAt = new Date().toISOString()) {
    act(() => handlers.session_state_changed({ payload: {
      status: "question",
      questionStartedAt: startedAt,
      currentQuestion: {
        id, text: `Prompt ${id}`, questionType: "single_select", imageUrl: null,
        timeLimitSeconds: seconds,
        options: [{ id: "answer", text: "Answer", imageUrl: null, position: 0 }],
      },
    } }))
  }

  showQuestion("first", 5, new Date(Date.now() - 6000).toISOString())
  act(() => vi.advanceTimersByTime(200))
  expect(screen.getByRole("alert")).toHaveTextContent("Time's up!")
  expect(screen.getByRole("button", { name: "Answer" })).toBeDisabled()

  showQuestion("second", 30)
  expect(screen.getByText("30s")).toBeInTheDocument()
  expect(screen.queryByRole("alert")).not.toBeInTheDocument()
  expect(screen.getByRole("button", { name: "Answer" })).toBeEnabled()
})
