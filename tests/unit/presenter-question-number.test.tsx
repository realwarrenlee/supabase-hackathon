import { act, cleanup, render, screen } from "@testing-library/react"
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"
import PresentPage from "@/app/(dashboard)/sessions/[sessionId]/present/page"

const { handlers, push } = vi.hoisted(() => ({
  handlers: {} as Record<string, (event: { payload: Record<string, unknown> }) => void>,
  push: vi.fn(),
}))

vi.mock("next/navigation", () => ({
  useParams: () => ({ sessionId: "test-session" }),
  useRouter: () => ({ push }),
}))
vi.mock("@/components/QRCodeDisplay", () => ({ QRCodeDisplay: () => null }))
vi.mock("@/lib/supabase/client", () => ({
  createClient: () => {
    const channel = {
      on: (_type: string, filter: { event: string }, handler: typeof handlers[string]) => {
        handlers[filter.event] = handler
        return channel
      },
      subscribe: vi.fn(),
      presenceState: () => ({}),
    }
    return { channel: () => channel, removeChannel: vi.fn() }
  },
}))

const questions = [0, 1].map((index) => ({
  id: `question-${index}`,
  position: index,
  question_type: "single_select",
  text: `Prompt ${index + 1}`,
  image_url: null,
  time_limit: 120,
  answer_options: [],
}))

function session(status = "lobby", count = 2) {
  return {
    id: "test-session",
    status,
    event_id: "test-event",
    current_question_id: null,
    current_question_index: null,
    question_started_at: null,
    events: {
      id: "test-event", title: "Test game", join_code: "ABC123",
      theme_id: "default", custom_theme: null, questions: questions.slice(0, count),
    },
  }
}

async function broadcast(event: string, payload: Record<string, unknown>) {
  await act(async () => { handlers[event]({ payload }) })
}

beforeEach(() => {
  for (const key of Object.keys(handlers)) delete handlers[key]
})

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

describe("Presenter question numbering", () => {
  it("updates the ordinal and final-question control from live broadcasts", async () => {
    vi.stubGlobal("fetch", vi.fn(async () => Response.json({ session: session() })))
    render(<PresentPage />)
    await screen.findByRole("button", { name: "Start Quiz" })

    for (const index of [0, 1]) {
      const question = questions[index]
      await broadcast("session_state_changed", {
        status: "question",
        currentQuestionIndex: index,
        questionStartedAt: new Date().toISOString(),
        currentQuestion: {
          id: question.id, text: question.text, questionType: question.question_type,
          imageUrl: null, timeLimitSeconds: 120, options: [],
        },
      })
      expect(screen.getByText(`Question ${index + 1} of 2`)).toBeVisible()
    }

    await broadcast("leaderboard_updated", { isFinal: false, entries: [] })
    await broadcast("session_state_changed", { status: "leaderboard", currentQuestionIndex: 1 })
    expect(screen.getByRole("button", { name: "Show Final Results →" })).toBeVisible()
  })

  it("updates the ordinal from the advance response when no broadcast arrives", async () => {
    vi.stubGlobal("fetch", vi.fn(async (url: string) => {
      if (url.endsWith("/advance")) {
        return Response.json({ session: {
          status: "question", current_question_id: questions[0].id,
          current_question_index: 0, question_started_at: new Date().toISOString(),
        } })
      }
      if (url.endsWith("/live")) return Response.json({})
      return Response.json({ session: session("countdown", 1) })
    }))
    render(<PresentPage />)
    expect(await screen.findByText("Question 1 of 1", {}, { timeout: 5000 })).toBeVisible()
  })
})
