import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, it, vi } from "vitest"
import { GamesTable } from "@/components/games-table"

vi.mock("next/navigation", () => ({ useRouter: () => ({ refresh: vi.fn() }) }))
afterEach(cleanup)

const games = [
  { id: "one", title: "Draft game", description: null, status: "draft" as const, created_at: "2026-12-09T10:00:00Z" },
  { id: "two", title: "Published game", description: null, status: "published" as const, created_at: "2026-12-09T10:00:00Z" },
]

it("filters games by status while preview actions remain disabled", () => {
  render(<GamesTable games={games} preview />)
  expect(screen.getAllByRole("button", { name: "Edit" })).toHaveLength(2)
  fireEvent.mouseDown(screen.getByRole("tab", { name: "Drafts" }), { button: 0, ctrlKey: false })
  expect(screen.getByText("Draft game")).toBeVisible()
  expect(screen.queryByText("Published game")).not.toBeInTheDocument()
  expect(screen.getByRole("button", { name: "Edit" })).toBeDisabled()
  expect(screen.getByRole("button", { name: "Delete event: Draft game" })).toBeDisabled()
})

it("explains an empty game list", () => {
  render(<GamesTable games={[]} preview />)
  expect(screen.getByText("No games yet")).toBeVisible()
  expect(screen.getByText("Create your first game to get started.")).toBeVisible()
})
