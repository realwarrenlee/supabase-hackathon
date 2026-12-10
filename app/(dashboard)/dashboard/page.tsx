import { createClient } from "@/lib/supabase/server"
import { GamesTable } from "@/components/games-table"

/**
 * Dashboard page — RSC that fetches and renders the admin's event list.
 *
 * Requirements: 2.7
 */
export default async function DashboardPage() {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  // Layout already guards auth; this is a safety net for type narrowing.
  if (!user) return null

  const { data: events } = await supabase
    .from("events")
    .select("*")
    .eq("admin_id", user.id)
    .order("created_at", { ascending: false })

  const eventList = events ?? []

  return <GamesTable games={eventList} />
}
