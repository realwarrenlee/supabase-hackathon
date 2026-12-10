"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Pencil, Trash2 } from "lucide-react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { Spinner } from "@/components/ui/spinner"

export function EventActions({ id, title, readOnly = false }: { id: string; title: string; readOnly?: boolean }) {
  const router = useRouter()
  const [deleting, setDeleting] = useState(false)

  async function handleDelete() {
    if (!confirm(`Delete "${title}"? This cannot be undone.`)) return
    setDeleting(true)
    try {
      const res = await fetch(`/api/v1/events/${id}`, { method: "DELETE" })
      if (res.status === 204) {
        toast.success(`"${title}" deleted`)
        router.refresh()
        return
      }
      const body = await res.json()
      if (body?.error?.code === "SESSION_ACTIVE") {
        toast.error("Cannot delete event", { description: "An active session is running for this event. End it first." })
      } else {
        toast.error(body?.error?.message ?? "Failed to delete event.")
      }
    } catch {
      toast.error("An unexpected error occurred.")
    } finally {
      setDeleting(false)
    }
  }

  return (
    <div className="flex items-center gap-2">
      {readOnly ? <Button size="sm" variant="outline" disabled><Pencil />Edit</Button> : <Button asChild size="sm" variant="outline"><Link href={`/events/${id}`}><Pencil />Edit</Link></Button>}
      <Button variant="ghost" size="icon" className="h-9 w-9 text-muted-foreground hover:bg-destructive/10 hover:text-destructive" disabled={readOnly || deleting} onClick={handleDelete} aria-label={`Delete event: ${title}`}>
        {deleting ? <Spinner size="sm" /> : <Trash2 />}
      </Button>
    </div>
  )
}
