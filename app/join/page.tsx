import { Brand } from "@/components/Brand"
import { JoinGameForm } from "@/components/JoinGameForm"

export default function JoinPage() {
  return (
    <main className="flex min-h-[100dvh] flex-col items-center justify-center px-6 py-12">
      <div className="w-full max-w-[460px]">
        <Brand />
        <h1 className="mt-12 text-3xl font-semibold tracking-tight">Ready to read its mind?</h1>
        <div className="mt-8"><JoinGameForm /></div>
      </div>
    </main>
  )
}
