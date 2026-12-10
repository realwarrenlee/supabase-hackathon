"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Gamepad2, LayoutDashboard, Plus } from "lucide-react"
import { Brand } from "@/components/Brand"
import { LogoutButton } from "@/components/LogoutButton"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Sidebar, SidebarContent, SidebarFooter, SidebarGroup, SidebarGroupContent, SidebarGroupLabel, SidebarHeader, SidebarMenu, SidebarMenuButton, SidebarMenuItem } from "@/components/ui/sidebar"

export type SidebarGame = { id: string; title: string; status: string }

export function AppSidebar({ games, totalGames, email, preview = false }: {
  games: SidebarGame[]
  totalGames: number
  email: string
  preview?: boolean
}) {
  const pathname = usePathname()
  const dashboardUrl = preview ? "/preview/dashboard" : "/dashboard"

  return (
    <Sidebar role="complementary" aria-label="Host navigation" collapsible="none" className="w-full shrink-0 border-b md:sticky md:top-0 md:h-svh md:w-[--sidebar-width] md:border-b-0">
      <SidebarHeader className="px-5 py-6"><Brand /></SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem>
                {preview ? <SidebarMenuButton disabled className="bg-primary text-primary-foreground"><Plus /><span>Create game</span></SidebarMenuButton> : (
                  <SidebarMenuButton asChild className="bg-primary text-primary-foreground hover:bg-primary/90 hover:text-primary-foreground">
                    <Link href="/events/new"><Plus /><span>Create game</span></Link>
                  </SidebarMenuButton>
                )}
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton asChild isActive={pathname === dashboardUrl}>
                  <Link href={dashboardUrl} aria-current={pathname === dashboardUrl ? "page" : undefined}><LayoutDashboard /><span>Dashboard</span></Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
        <SidebarGroup className="hidden md:block">
          <SidebarGroupLabel>Recent games</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {games.map(game => (
                <SidebarMenuItem key={game.id}>
                  {preview ? <SidebarMenuButton disabled><Gamepad2 /><span>{game.title}</span></SidebarMenuButton> : (
                    <SidebarMenuButton asChild isActive={pathname.startsWith(`/events/${game.id}`)}>
                      <Link href={`/events/${game.id}`}><Gamepad2 /><span>{game.title}</span></Link>
                    </SidebarMenuButton>
                  )}
                </SidebarMenuItem>
              ))}
              {games.length === 0 && <li className="px-2 py-2 text-xs text-muted-foreground">Your games will appear here.</li>}
              {totalGames > games.length && <SidebarMenuItem><SidebarMenuButton asChild><Link href={dashboardUrl}>View all games ({totalGames})</Link></SidebarMenuButton></SidebarMenuItem>}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      {!preview && <SidebarFooter className="gap-3 border-t border-sidebar-border p-4">
        <div className="flex items-center gap-3">
          <Avatar className="h-8 w-8 rounded-lg"><AvatarFallback className="rounded-lg bg-primary/10 text-xs font-semibold text-primary">{email[0]?.toUpperCase() || "H"}</AvatarFallback></Avatar>
          <div className="min-w-0 text-sm"><p className="font-medium">Host account</p><p className="truncate text-xs text-muted-foreground">{email}</p></div>
        </div>
        <LogoutButton />
      </SidebarFooter>}
    </Sidebar>
  )
}
