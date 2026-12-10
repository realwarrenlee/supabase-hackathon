"use client"

import { useState, type FormEvent } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"

export function JoinGameForm() {
  const router = useRouter()
  const [code, setCode] = useState("")
  const [error, setError] = useState("")

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const normalizedCode = code.trim().toUpperCase()
    if (!/^[A-Z0-9]{6}$/.test(normalizedCode)) {
      setError("Enter the 6-character game code from your host.")
      return
    }
    router.push(`/join/${normalizedCode}`)
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <label htmlFor="game-code" className="sr-only">Game code</label>
      <div className="flex flex-col gap-2.5">
        <input
          id="game-code"
          name="code"
          type="text"
          autoComplete="off"
          autoCapitalize="characters"
          spellCheck={false}
          maxLength={6}
          value={code}
          onChange={(event) => {
            setCode(event.target.value.toUpperCase().replace(/[^A-Z0-9]/g, ""))
            setError("")
          }}
          placeholder="Enter code"
          aria-invalid={!!error}
          aria-describedby={error ? "game-code-error" : undefined}
          className="h-14 w-full min-w-0 shrink-0 rounded-md border border-input bg-white px-4 font-mono text-base tracking-[0.15em] transition-colors placeholder:font-sans placeholder:tracking-normal placeholder:text-muted-foreground/80 hover:border-foreground/30 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/15"
        />
        <Button type="submit" size="lg" className="h-14 shrink-0 gap-4 px-6">
          Join
        </Button>
      </div>
      {error && <p id="game-code-error" role="alert" className="mt-2 text-sm text-destructive">{error}</p>}
    </form>
  )
}
