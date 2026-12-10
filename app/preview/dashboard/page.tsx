import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { HostDashboardShell } from "@/components/HostDashboardShell"
import { GamesTable } from "@/components/games-table"

export const metadata: Metadata = {
  title: "Host dashboard preview — Mindread",
  robots: { index: false, follow: false },
}

const events = [
  { id: "preview-builder-day", title: "Builder Day", description: "Can you guess what the AI actually said?", status: "published" as const, theme_id: "forest" },
  { id: "preview-team-game", title: "Team game", description: "A few rounds for the next team get-together.", status: "draft" as const, theme_id: "violet" },
  { id: "preview-warm-up", title: "The warm-up", description: "A quick game to get everyone thinking.", status: "draft" as const, theme_id: "ocean" },
].map(event => ({ ...event, created_at: "2026-12-09T10:00:00+08:00", custom_theme: null }))

export default function DashboardPreview() {
  if (process.env.NODE_ENV !== "development") notFound()

  return (
    <HostDashboardShell games={events} totalGames={events.length} email="Sample data" preview>
      <GamesTable games={events} preview />
    </HostDashboardShell>
  )
}
