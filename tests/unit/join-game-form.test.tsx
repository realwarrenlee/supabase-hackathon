import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"
import { JoinGameForm } from "@/components/JoinGameForm"

const { push } = vi.hoisted(() => ({ push: vi.fn() }))
vi.mock("next/navigation", () => ({ useRouter: () => ({ push }) }))

afterEach(() => {
  cleanup()
  push.mockClear()
})

describe("Mindread game entry", () => {
  it("keeps an incomplete code on the page and explains how to fix it", () => {
    render(<JoinGameForm />)
    fireEvent.change(screen.getByLabelText("Game code"), { target: { value: "abc" } })
    fireEvent.click(screen.getByRole("button", { name: "Join" }))
    expect(screen.getByRole("alert")).toHaveTextContent("6-character game code")
    expect(push).not.toHaveBeenCalled()
  })

  it("normalizes the code and goes directly to nickname entry", () => {
    render(<JoinGameForm />)
    const input = screen.getByLabelText("Game code")
    fireEvent.change(input, { target: { value: "ab c123" } })
    fireEvent.submit(screen.getByRole("button", { name: "Join" }).closest("form")!)
    expect(input).toHaveValue("ABC123")
    expect(push).toHaveBeenCalledWith("/join/ABC123")
  })
})
