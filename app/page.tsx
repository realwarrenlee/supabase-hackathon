import Link from "next/link"
import Image from "next/image"
import { ArrowUpRight } from "lucide-react"
import { Brand } from "@/components/Brand"
import { JoinGameForm } from "@/components/JoinGameForm"
import { buttonVariants } from "@/components/ui/button"

const steps = [
  { image: "03-question-1.png", title: "Read the prompt", alt: "A player sees ChatGPT’s Singapore dish prompt with four answer choices" },
  { image: "04-answer-submitted.png", title: "Make your guess", alt: "Answer submitted confirmation while the player waits for the reveal" },
  { image: "05-results-1-alex.png", title: "See the reveal", alt: "Correct answer reveal awarding points for choosing Hainanese Chicken Rice" },
]

const hostScreens = [
  { image: "12-dashboard.png", title: "Your dashboard", alt: "Host dashboard showing the published Mindread AI Showdown game" },
  { image: "05-published-game.png", title: "Your questions", alt: "Five AI questions with a game code and QR code for players to join" },
  { image: "11-final-results.png", title: "The winner’s podium", alt: "Final podium with Alex first, Maya second, and Kai third" },
]

export default function Home() {
  return (
    <div className="flex min-h-[100dvh] flex-col bg-white">
      <header className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-7 sm:px-10">
        <Brand />
        <Link href="/login" className={buttonVariants({ variant: "outline", className: "px-4" })}>
          Host a Game <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
        </Link>
      </header>
      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col px-6 sm:px-10">
        <section aria-labelledby="hero-title" className="flex flex-col items-center pb-20 pt-14 text-center sm:pb-24 sm:pt-20 lg:pt-24">
          <h1 id="hero-title" className="max-w-3xl text-[clamp(2.25rem,5vw,4rem)] font-semibold leading-[1.06] tracking-[-0.065em]">
            Can you read<br />an AI&apos;s <span className="text-primary">mind?</span>
          </h1>
          <div className="mt-10 w-full max-w-[320px] text-left">
            <JoinGameForm />
          </div>
        </section>
        <section aria-label="How to play" className="pb-16 pt-10 sm:pb-24 sm:pt-12">
          <ol className="grid gap-12 sm:grid-cols-3 sm:gap-6 lg:gap-10">
            {steps.map(({ image, title, alt }, index) => (
              <li key={image} className="min-w-0">
                <figure>
                  <div className="rounded-3xl border border-border/60 bg-muted/60 px-6 pt-7 lg:px-9">
                    <Image
                      src={`/screenshots/phone/${image}`}
                      width={390}
                      height={844}
                      alt={alt}
                      sizes="(max-width: 640px) 260px, (max-width: 1024px) 25vw, 260px"
                      className="mx-auto h-auto w-full max-w-[260px] rounded-t-[1.5rem] border-[4px] border-b-0 border-foreground bg-white shadow-sm"
                    />
                  </div>
                  <figcaption className="mt-6 text-center">
                    <h2 className="text-base font-semibold"><span className="mr-2 text-primary">{index + 1}.</span>{title}</h2>
                  </figcaption>
                </figure>
              </li>
            ))}
          </ol>
        </section>
        <section aria-label="Host a game" className="pb-16 sm:pb-24">
          <ul className="grid gap-10 sm:grid-cols-2 sm:gap-8">
            {hostScreens.map(({ image, title, alt }, index) => (
              <li key={image} className={index === 2 ? "sm:col-span-2" : "min-w-0"}>
                <figure>
                  <a href={`/screenshots/laptop/${image}`} target="_blank" rel="noreferrer" className="block overflow-hidden rounded-2xl border bg-muted/60 p-3 transition-shadow hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary sm:p-4">
                    <Image
                      src={`/screenshots/laptop/${image}`}
                      width={1440}
                      height={900}
                      alt={alt}
                      sizes={index === 2 ? "(max-width: 1152px) 90vw, 1040px" : "(max-width: 640px) 90vw, (max-width: 1152px) 44vw, 500px"}
                      className="h-auto w-full rounded-lg border bg-white"
                    />
                    <span className="sr-only">Open full screenshot in a new tab</span>
                  </a>
                  <figcaption className="mt-5 text-center">
                    <h2 className="text-base font-semibold">{title}</h2>
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </section>
      </main>
      <footer className="mx-auto flex w-full max-w-6xl items-center justify-center px-6 py-6 text-xs text-muted-foreground sm:px-10">
        <span className="flex items-center gap-1.5">Built for <span className="inline-flex items-center gap-1 font-medium text-foreground"><svg aria-hidden="true" width="12" height="14" viewBox="0 0 24 28" fill="none"><path d="M13.5 1 2 16h10l-1.5 11L22 12H12L13.5 1Z" fill="currentColor" className="text-primary" /></svg>Supabase Builder Day</span></span>
      </footer>
    </div>
  )
}
