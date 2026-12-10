import { AppSidebar, type SidebarGame } from "@/components/app-sidebar"
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar"

export function HostDashboardShell({ children, games, totalGames, email, preview = false }: {
  children: React.ReactNode
  games: SidebarGame[]
  totalGames: number
  email: string
  preview?: boolean
}) {
  return (
    <SidebarProvider open className="host-dashboard flex-col bg-sidebar md:flex-row">
      <AppSidebar games={games} totalGames={totalGames} email={email} preview={preview} />
      <SidebarInset className="min-w-0 md:m-2 md:ml-0 md:rounded-xl md:border md:shadow-sm">
        {children}
      </SidebarInset>
    </SidebarProvider>
  )
}
