import { cleanup, render, screen } from "@testing-library/react"
import { afterEach, expect, it, vi } from "vitest"
import { EventCard } from "@/components/EventCard"

vi.mock("next/navigation", () => ({ useRouter: () => ({ refresh: vi.fn() }) }))
afterEach(cleanup)

it("shows a sample event without editing or deleting it", () => {
  render(<EventCard readOnly event={{ id: "sample", title: "Builder Day", description: "Sample game", status: "draft", created_at: "2026-12-09T00:00:00Z", theme_id: "forest", custom_theme: null }} />)
  expect(screen.getByRole("heading", { name: "Builder Day" })).toBeVisible()
  expect(screen.getByRole("button", { name: "Edit" })).toBeDisabled()
  expect(screen.getByRole("button", { name: "Delete event: Builder Day" })).toBeDisabled()
  expect(screen.queryByRole("link")).not.toBeInTheDocument()
})
