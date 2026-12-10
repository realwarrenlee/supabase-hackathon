import { redirect } from "next/navigation"
import { HostDashboardShell } from "@/components/HostDashboardShell"
import { createClient } from "@/lib/supabase/server"

/** Maximum number of recent events to show in the sidebar before truncating. */
const SIDEBAR_EVENT_LIMIT = 6

/**
 * Dashboard layout — Server Component auth guard + sidebar nav.
 *
 * Redirects unauthenticated users to /login. Loads the admin's most recent
 * events and hands them to the client-side {@link HostDashboardShell}, which renders
 * the navigation links with active-state highlighting via `usePathname()`.
 *
 * Requirements: 2.7
 */
export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect("/login")
  }

  // Fetch the most recent events for the sidebar's quick-switcher.
  // We also grab the total count so we can render a "Show all (N)" link when
  // the user has more events than fit in the sidebar.
  const [{ data: recentEvents }, { count: totalEventCount }] = await Promise.all([
    supabase
      .from("events")
      .select("id, title, status, theme_id, custom_theme")
      .eq("admin_id", user.id)
      .order("created_at", { ascending: false })
      .limit(SIDEBAR_EVENT_LIMIT),
    supabase
      .from("events")
      .select("*", { count: "exact", head: true })
      .eq("admin_id", user.id),
  ])

  return (
    <HostDashboardShell games={recentEvents ?? []} totalGames={totalEventCount ?? 0} email={user.email ?? "Host"}>
      {children}
    </HostDashboardShell>
  )
}
