import Link from "next/link"
import Image from "next/image"
import { ArrowUpRight, CheckCircle2, Clock } from "lucide-react"
import { Brand } from "@/components/Brand"
import { JoinGameForm } from "@/components/JoinGameForm"
import { buttonVariants } from "@/components/ui/button"

const steps = [
  {
    image: "03-question-1.png",
    title: "Read the prompt",
    description: "See the exact prompt asked to an AI alongside four plausible answers.",
    alt: "A player sees ChatGPT’s Singapore dish prompt with four answer choices",
    align: "object-top",
  },
  {
    image: "04-answer-submitted.png",
    title: "Make your guess",
    description: "Pick what you think the AI actually said before the countdown hits zero.",
    alt: "Answer submitted confirmation while the player waits for the reveal",
    align: "object-top",
  },
  {
    image: "05-results-1-alex.png",
    title: "See the reveal",
    description: "Faster right answers earn up to 1,000 points on the live leaderboard.",
    alt: "Correct answer reveal awarding points for choosing Hainanese Chicken Rice",
    align: "object-center",
  },
]

const hostScreens = [
  {
    image: "05-published-game.png",
    title: "Build prompts & open the lobby",
    description: "Write four-choice rounds, publish for an instant 6-character code and QR, and launch sessions anytime.",
    alt: "Five AI questions with a game code and QR code for players to join",
  },
  {
    image: "11-final-results.png",
    title: "Present live & crown the podium",
    description: "Control timers, answer reveals, and live rankings from presenter mode, then export session analytics.",
    alt: "Final podium with Alex first, Maya second, and Kai third",
  },
]

const sampleOptions = [
  { label: "A", text: "Hainanese Chicken Rice", selected: true },
  { label: "B", text: "Chili Crab", selected: false },
  { label: "C", text: "Laksa", selected: false },
  { label: "D", text: "Char Kway Teow", selected: false },
]

export default function Home() {
  return (
    <div className="flex min-h-[100dvh] flex-col bg-white">
      <header className="sticky top-0 z-20 border-b border-border/60 bg-white/85 backdrop-blur-md">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-4 sm:px-10">
          <Brand />
          <Link href="/login" className={buttonVariants({ variant: "outline", className: "px-4" })}>
            Host a Game <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        </div>
      </header>

      <main className="flex-1">
        <section
          aria-labelledby="hero-title"
          className="bg-[radial-gradient(65%_55%_at_50%_0%,hsl(153_63%_28%/0.08),transparent)]"
        >
          <div className="mx-auto grid w-full max-w-6xl items-center gap-12 px-6 py-14 sm:px-10 sm:py-20 lg:grid-cols-12 lg:gap-12 lg:py-24">
            <div className="lg:col-span-6">
              <h1
                id="hero-title"
                className="text-4xl font-semibold leading-[1.06] tracking-[-0.035em] sm:text-5xl lg:text-[3.5rem]"
              >
                Can you read an AI&apos;s <span className="text-primary">mind?</span>
              </h1>
              <p className="mt-5 max-w-lg text-base leading-relaxed text-muted-foreground sm:text-lg">
                One prompt. Four answers. Guess what the AI actually said and race the room live on your phone.
              </p>
              <div className="mt-8 max-w-md">
                <JoinGameForm />
                <p className="mt-2.5 text-xs text-muted-foreground">
                  No account required to play — just enter the 6-character code from your host.
                </p>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-3xl border border-border/80 bg-muted/50 p-4 sm:p-6">
                <div className="rounded-2xl border border-border bg-white p-5 shadow-sm sm:p-6">
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-2 text-xs font-medium text-muted-foreground">
                      <span className="rounded-md bg-muted px-2 py-0.5 font-semibold text-foreground">ChatGPT</span>
                      Round 1 of 5
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-primary/10 px-2.5 py-0.5 font-mono text-xs font-semibold text-primary">
                      <Clock aria-hidden="true" className="h-3.5 w-3.5" />
                      18s
                    </span>
                  </div>

                  <p className="mt-4 text-lg font-semibold leading-snug tracking-tight sm:text-xl">
                    What is the best Singapore dish?
                  </p>

                  <ul className="mt-5 grid gap-2.5" aria-label="Example answer choices">
                    {sampleOptions.map(({ label, text, selected }) => (
                      <li
                        key={label}
                        className={
                          selected
                            ? "flex items-center justify-between gap-3 rounded-xl border-2 border-primary bg-primary/[0.06] px-3.5 py-3 text-sm font-medium text-foreground"
                            : "flex items-center justify-between gap-3 rounded-xl border border-border px-3.5 py-3 text-sm text-foreground/85"
                        }
                      >
                        <span className="flex items-center gap-3">
                          <span
                            className={
                              selected
                                ? "flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-primary text-xs font-semibold text-primary-foreground"
                                : "flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-muted text-xs font-semibold text-muted-foreground"
                            }
                          >
                            {label}
                          </span>
                          {text}
                        </span>
                        {selected && (
                          <span className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-primary">
                            <CheckCircle2 aria-hidden="true" className="h-4 w-4" />
                            +957 pts
                          </span>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="how-to-play" aria-labelledby="how-to-play-heading" className="border-y border-border/60 bg-muted/40">
          <div className="mx-auto w-full max-w-6xl px-6 py-16 sm:px-10 sm:py-20">
            <div className="max-w-xl">
              <h2 id="how-to-play-heading" className="text-2xl font-semibold tracking-tight sm:text-3xl">
                Three steps from lobby to leaderboard
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground sm:text-base">
                Join from any phone browser with a code or QR — no app install needed.
              </p>
            </div>

            <ol className="mt-10 grid gap-6 md:grid-cols-3">
              {steps.map(({ image, title, description, alt, align }, index) => (
                <li key={image} className="flex min-w-0 flex-col overflow-hidden rounded-2xl border border-border/80 bg-white shadow-sm">
                  <div className="p-6 pb-5">
                    <div className="flex items-center gap-2.5">
                      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10 font-mono text-xs font-semibold text-primary">
                        {index + 1}
                      </span>
                      <h3 className="text-base font-semibold">{title}</h3>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{description}</p>
                  </div>
                  <div className="mt-auto border-t border-border/50 bg-muted/50 px-6 pt-5">
                    <div className="mx-auto h-[260px] max-w-[240px] overflow-hidden rounded-t-[1.5rem] border-[3px] border-b-0 border-foreground/90 bg-white shadow-sm">
                      <Image
                        src={`/screenshots/phone/${image}`}
                        width={390}
                        height={844}
                        alt={alt}
                        sizes="(max-width: 768px) 240px, 240px"
                        className={`h-full w-full object-cover ${align}`}
                      />
                    </div>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="for-hosts" aria-labelledby="for-hosts-heading" className="mx-auto w-full max-w-6xl px-6 py-16 sm:px-10 sm:py-20">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-xl">
              <h2 id="for-hosts-heading" className="text-2xl font-semibold tracking-tight sm:text-3xl">
                Run a live game from one screen
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground sm:text-base">
                Create prompts, publish a shareable code and QR, and drive every reveal in real time.
              </p>
            </div>
            <Link href="/login" className={buttonVariants({ className: "w-fit px-5" })}>
              Host a Game <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </div>

          <ul className="mt-10 grid gap-6 lg:grid-cols-2">
            {hostScreens.map(({ image, title, description, alt }) => (
              <li key={image} className="flex min-w-0 flex-col overflow-hidden rounded-2xl border border-border/80 bg-white shadow-sm transition-shadow hover:shadow-md">
                <a
                  href={`/screenshots/laptop/${image}`}
                  target="_blank"
                  rel="noreferrer"
                  className="block border-b border-border/60 bg-muted/50 p-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-primary"
                >
                  <div className="overflow-hidden rounded-xl border border-border bg-white shadow-sm">
                    <Image
                      src={`/screenshots/laptop/${image}`}
                      width={1440}
                      height={900}
                      alt={alt}
                      sizes="(max-width: 1024px) 92vw, 520px"
                      className="h-auto w-full"
                    />
                  </div>
                  <span className="sr-only">Open full screenshot in a new tab</span>
                </a>
                <div className="p-6">
                  <h3 className="text-base font-semibold">{title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{description}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>
      </main>

      <footer className="border-t border-border/60 bg-muted/20">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-center px-6 py-6 text-xs text-muted-foreground sm:px-10">
          <span className="flex items-center gap-1.5">
            Built for
            <span className="inline-flex items-center gap-1 font-medium text-foreground">
              <svg aria-hidden="true" width="12" height="14" viewBox="0 0 24 28" fill="none">
                <path d="M13.5 1 2 16h10l-1.5 11L22 12H12L13.5 1Z" fill="currentColor" className="text-primary" />
              </svg>
              Supabase Builder Day
            </span>
          </span>
        </div>
      </footer>
    </div>
  )
}
