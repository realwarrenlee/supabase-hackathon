"use client"

import { useState } from "react"
import { Gamepad2 } from "lucide-react"
import { EventActions } from "@/components/EventActions"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

export type HostGame = { id: string; title: string; description: string | null; status: "draft" | "published"; created_at: string }

export function GamesTable({ games, preview = false }: { games: HostGame[]; preview?: boolean }) {
  const [filter, setFilter] = useState("all")
  const visibleGames = games.filter(game => filter === "all" || game.status === filter)

  return (
    <div className="flex flex-1 flex-col gap-8 px-4 py-6 lg:px-6 lg:py-8">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div><h1 className="text-2xl font-semibold tracking-tight">Your games</h1><p className="mt-2 text-sm text-muted-foreground">Create a game, add your prompts, and bring everyone together.</p></div>
      </div>
      <Tabs value={filter} onValueChange={setFilter}>
        <TabsList aria-label="Filter games">
          <TabsTrigger value="all">All games</TabsTrigger>
          <TabsTrigger value="draft">Drafts</TabsTrigger>
          <TabsTrigger value="published">Published</TabsTrigger>
        </TabsList>
        <TabsContent value={filter} className="mt-5">
          <div className="overflow-hidden rounded-xl border">
            <Table>
              <TableHeader className="bg-muted/60"><TableRow><TableHead className="px-5">Game</TableHead><TableHead>Status</TableHead><TableHead className="hidden md:table-cell">Created</TableHead><TableHead className="pr-5 text-right">Actions</TableHead></TableRow></TableHeader>
              <TableBody>
                {visibleGames.map(game => (
                  <TableRow key={game.id}>
                    <TableCell className="min-w-[180px] px-5 py-5"><div className="font-medium">{game.title}</div>{game.description && <p className="mt-1 max-w-sm text-sm text-muted-foreground">{game.description}</p>}</TableCell>
                    <TableCell><Badge variant="outline" className={game.status === "published" ? "border-primary/20 bg-primary/5 font-normal text-primary" : "font-normal text-muted-foreground"}>{game.status === "published" ? "Published" : "Draft"}</Badge></TableCell>
                    <TableCell className="hidden whitespace-nowrap text-sm text-muted-foreground md:table-cell">{new Date(game.created_at).toLocaleDateString("en-SG", { day: "numeric", month: "short", year: "numeric", timeZone: "Asia/Singapore" })}</TableCell>
                    <TableCell className="pr-5"><div className="flex justify-end"><EventActions id={game.id} title={game.title} readOnly={preview} /></div></TableCell>
                  </TableRow>
                ))}
                {visibleGames.length === 0 && <TableRow><TableCell colSpan={4} className="h-56 text-center"><Gamepad2 aria-hidden="true" className="mx-auto mb-3 h-8 w-8 text-muted-foreground/60" /><p className="font-medium">{filter === "all" ? "No games yet" : `No ${filter} games`}</p><p className="mt-2 text-sm text-muted-foreground">{filter === "all" ? "Create your first game to get started." : "Try another tab to see your games."}</p></TableCell></TableRow>}
              </TableBody>
            </Table>
          </div>
        </TabsContent>
      </Tabs>
      {preview && <p className="text-xs text-muted-foreground">This is a preview with sample games. Creating, editing, and deleting are disabled.</p>}
    </div>
  )
}
