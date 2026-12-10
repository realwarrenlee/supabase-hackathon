# Mindread

**One prompt. Four answers. Guess what the AI actually said.**

Mindread is a browser-based party game built for Supabase Builder Day. A host prepares prompts and possible AI responses, brings everyone into a live session, and reveals the correct answers as players compete for points.

Players join with a six-character game code or QR code, choose a nickname and emoji avatar, and play on their own devices without creating an account.

## Screenshots

### Host dashboard

Manage games, filter drafts and published games, and return to recent games from the sidebar.

![Mindread host dashboard showing a published game, status filters, and editing actions](public/screenshots/laptop/12-dashboard.png)

### Winners’ podium

Celebrate the top three players with their avatars, final scores, medals, and confetti.

![Final results with Alex in first place, Maya in second, and Kai in third on the winners’ podium](public/screenshots/laptop/11-final-results.png)

### Player gameplay

| Read the prompt | Make your guess | See the reveal |
| --- | --- | --- |
| <img src="public/screenshots/phone/03-question-1.png" alt="A timed question asking for ChatGPT's favourite Singapore dish, with four answer choices" width="240"> | <img src="public/screenshots/phone/04-answer-submitted.png" alt="Answer submitted confirmation while waiting for results" width="240"> | <img src="public/screenshots/phone/05-results-1-alex.png" alt="Correct answer result awarding 957 points" width="240"> |

<details>
<summary>Host walkthrough: authoring, publishing, live play, and analytics</summary>

#### Create questions

Write a prompt, enter four answer options, select the correct response, and set a timer.

![Question editor with a prompt, answer choices, correct-answer selection, and timer settings](public/screenshots/laptop/01-question-editor.png)

#### Publish and share

Publish the game to share its join code, link, and QR code, then start a session.

![Published game with five questions, join code, QR code, shareable link, and session controls](public/screenshots/laptop/05-published-game.png)

#### Welcome players

Watch players arrive in the lobby before starting the game.

![Host lobby showing the join code, QR code, and three connected participants](public/screenshots/laptop/06-lobby.png)

#### Present the question

Display the prompt and answer choices while the timer runs and players respond.

![Live presenter screen displaying a timed question and four possible answers](public/screenshots/laptop/08-question-1.png)

#### Reveal the answer

Show the correct response and how players voted.

![Question results showing the correct answer and the response distribution](public/screenshots/laptop/09-results-1.png)

#### Follow the rankings

Show the standings between rounds before revealing the final podium.

![Host leaderboard ranking Alex, Maya, and Kai by their scores](public/screenshots/laptop/10-leaderboard-5.png)

#### Review session analytics

Review answer distributions and response times, then export the results.

![Session analytics showing question-by-question response distributions and CSV export controls](public/screenshots/laptop/13-session-analytics.png)

</details>

<details>
<summary>Player walkthrough: joining, rankings, and final results</summary>

#### Join from a phone

Enter the host’s game code, then choose a nickname and emoji avatar.

| Enter the code | Choose a nickname and avatar |
| --- | --- |
| <img src="public/screenshots/phone/00-enter-game-code.png" alt="Mobile game-code entry form" width="240"> | <img src="public/screenshots/phone/01-choose-nickname.png" alt="Player joining as Alex with a lion avatar" width="240"> |

#### See the standings

The leaderboard highlights the player’s own position. After the session ends, a personal results screen shows their final rank and total score.

| Live leaderboard | Game finished |
| --- | --- |
| <img src="public/screenshots/phone/06-leaderboard-5.png" alt="Mobile leaderboard highlighting Alex’s first-place position" width="240"> | <img src="public/screenshots/phone/08-game-finished.png" alt="Alex’s game-finished screen with first-place rank, 4,791 points, and a Play Again button" width="240"> |

#### Finalists’ results

Each finalist sees their own row highlighted in the final leaderboard.

| First place: Alex | Second place: Maya | Third place: Kai |
| --- | --- | --- |
| <img src="public/screenshots/phone/07-final-alex.png" alt="Final leaderboard highlighting Alex in first place with 4,791 points" width="240"> | <img src="public/screenshots/phone/07-final-maya.png" alt="Final leaderboard highlighting Maya in second place with 2,882 points" width="240"> | <img src="public/screenshots/phone/07-final-kai.png" alt="Final leaderboard highlighting Kai in third place with 1,930 points" width="240"> |

</details>

## Quick preview

With Node.js 20.9+ and npm installed, run:

```bash
npm ci
npm run dev
```

Open [the landing page](http://localhost:3000) to explore the game and its three-step gameplay preview, or [the sample host dashboard](http://localhost:3000/preview/dashboard) to preview the dashboard with sample data. These previews do not require a Supabase backend. Follow the setup below to host a playable game.

## Features

- **Mindread landing and join flow** — branded home page with a three-step gameplay preview, game-code validation, session lookup, and nickname/avatar selection.
- **Host dashboard** — a games table with All games, Drafts, and Published filters; recent games in the sidebar; and create, edit, and delete actions.
- **Question authoring** — single-select or multi-select questions, exactly four answer options, correct-answer selection, and configurable 5–120 second timers.
- **Game publishing** — a shareable join code, link, and QR code, plus controls to start, resume, or end a session.
- **Live presentation** — a participant lobby, countdowns, timed questions, answer counts, result reveals, leaderboards, and a final podium with confetti.
- **Live play on personal devices** — synchronized updates through Supabase Realtime, with polling fallback and reconnection handling.
- **Session analytics** — past-session history, response distributions, response times, and CSV export.
- **Game appearance** — preset themes, a custom primary colour, and gradient choices in the event editor.
- **Dashboard preview** — a development-only sample dashboard at `/preview/dashboard`, with editing actions disabled.

## Current scope

Hosts currently enter prompts, answer options, and correct answers manually. The app presents these as an AI-response guessing game; it has no model API integration or automatic AI-response generation. No AI provider key is required.

The current question editor supports **single-select and multi-select questions with four options**. The database, API, and some session views retain older question types, but open-text, rating-scale, and image-choice questions are not exposed in the authoring UI.

Some editor labels, database tables, and routes still use “event” for a game. The internal package name, participant storage keys, and test environment flags also retain the original `hoot` name.

## Stack

| Area | Technology |
| --- | --- |
| Application | Next.js 16.5.1 App Router, Server Components, Route Handlers, Turbopack |
| UI runtime | React 19.3, TypeScript 5 |
| Styling | Tailwind CSS 3, shadcn/ui, Radix UI, CSS theme variables |
| UI utilities | Lucide icons, Sonner notifications, canvas-confetti |
| Database | Supabase PostgreSQL with Row Level Security |
| Host authentication | Supabase Auth with cookie-based SSR clients |
| Live communication | Supabase Realtime Broadcast and Presence, with HTTP polling fallback |
| Uploaded assets | Supabase Storage |
| QR codes and exports | qrcode, Papa Parse |
| Testing | Vitest 2, React Testing Library, jsdom, fast-check, Playwright |
| Code quality | ESLint 9 with Next.js Core Web Vitals configuration |
| Runtime | Node.js 20.9+ and npm |

## Run locally

Use Node.js 20.9+ and npm. A local Supabase stack also requires Docker to be installed and running; a hosted Supabase project can be used instead. See the [Supabase local development guide](https://supabase.com/docs/guides/local-development/database-migrations) for the migration workflow.

### 1. Install dependencies

From the repository root:

```bash
npm ci
```

### 2. Set up Supabase

For a local stack, install Docker and run:

```bash
npx supabase start
```

The CLI starts the local services and applies the migrations in [`supabase/migrations/`](supabase/migrations/). Use the URL and keys it prints when configuring the app.

For a hosted Supabase project, link the checkout and apply its migrations:

```bash
npx supabase login
npx supabase link --project-ref YOUR_PROJECT_REF
npx supabase db push
```

The migrations define profiles, games (`events`), questions, answer options, sessions, participants, answers, analytics snapshots, RLS policies, storage buckets, and the score-update function. They also include a `pg_cron` job for session data older than 90 days; review the retention migration for your environment.

[`supabase/setup.sql`](supabase/setup.sql) is also available as a bundled bootstrap script. The ordered migrations are the source of truth for subsequent schema fixes and additions.

### 3. Configure the environment

Copy [`.env.local.example`](.env.local.example) to `.env.local`. On PowerShell:

```powershell
Copy-Item .env.local.example .env.local
```

Set the values for your Supabase instance:

```env
NEXT_PUBLIC_SUPABASE_URL=http://127.0.0.1:54321
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

The service role key is used only on the server. Keep it out of client code and version control. Set `NEXT_PUBLIC_APP_URL` to an externally reachable URL when hosting for other devices; it supplies the base URL for server-side join links.

The example file includes local development credentials. Replace them when connecting to a hosted project. `.gitignore` excludes `.env*` files while keeping `.env*.example` templates available to commit. Restart the development server after changing environment values.

### 4. Start the app

```bash
npm run dev
```

Open [localhost:3000](http://localhost:3000). The landing page and development dashboard preview can be viewed without a configured backend; authentication, game management, and live play require Supabase.

## Play a game

### Host

1. Register at `/register`, then sign in at `/login`.
2. Choose **Create game** from the dashboard.
3. Enter a title and description, then add prompts and four answer options for each question. For the core Mindread format, use single-select and mark the actual AI response as correct.
4. Publish the game and start a session to open its lobby.
5. Share the code, join link, or QR code with players.
6. Start the game from the presenter screen, advance through questions, and reveal results and rankings.
7. Review session analytics or export results after the session ends.

### Player

1. Enter the host’s code on `/` or `/join`, or follow the shared link/QR code.
2. Choose a nickname and emoji avatar, then wait in the lobby.
3. Read each prompt and choose your answer before the timer expires.
4. Watch the reveal and leaderboard to see how you did.

Correct answers earn time-weighted points, calculated on the server:

```text
score = max(1, floor(1000 × remaining_time / time_limit))
```

Incorrect answers earn zero. Multi-select questions require an exact match of all correct options to score.

## Main routes

| Route | Purpose |
| --- | --- |
| `/` | Mindread landing page and game-code entry |
| `/join` | Dedicated game-code entry |
| `/join/[joinCode]` | Session lookup, nickname, and avatar selection |
| `/play/[sessionId]` | Participant lobby and live game |
| `/login`, `/register`, `/reset-password` | Host account flows |
| `/dashboard` | Host’s games and status filters |
| `/events/new` | Create a game |
| `/events/[eventId]` | Questions, publishing, session controls, and session history |
| `/events/[eventId]/edit` | Game details and appearance |
| `/sessions/[sessionId]/present` | Host presentation screen |
| `/events/[eventId]/analytics/[sessionId]` | Session results and exports |
| `/preview/dashboard` | Development-only dashboard with sample games |
| `/api/v1/*` | Authentication, game, question, session, answer, analytics, and upload endpoints |

## Development commands

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the development server with Turbopack |
| `npm run build` | Create a production build |
| `npm run start` | Serve the production build |
| `npm run lint` | Run ESLint separately from the build |
| `npm test` | Run unit and component tests once |
| `npm run test:watch` | Run tests in watch mode |
| `npm run test:coverage` | Run tests with coverage |
| `npm run test:e2e` | Run Playwright tests across desktop and mobile browser projects |

The default Vitest configuration runs `tests/unit/` and excludes `tests/integration/`. Integration tests require a separate test configuration and a real Supabase test project. Existing flags retain their original names: `HOOT_INTEGRATION_ENABLED`, `HOOT_TEST_USER1_EMAIL` / `HOOT_TEST_USER1_PASSWORD`, and `HOOT_TEST_USER2_EMAIL` / `HOOT_TEST_USER2_PASSWORD`.

Playwright’s participant tests are gated by `HOOT_E2E_ENABLED`; the full game flow also needs `HOOT_E2E_JOIN_CODE` for a prepared session. Supply test credentials through the test process environment and install browser binaries with `npx playwright install` before running browser tests.

The existing browser journey verifies joining and reaching the lobby; it does not automate host advancement through questions, results, and the final leaderboard. A successful run with the environment flags unset can consist entirely of skipped tests.

Generated browser logs, snapshots, screenshots, reports, and test results under `.playwright-cli/`, `output/playwright/`, `playwright-report/`, and `test-results/` are ignored by Git. Keep screenshots used by the application in `public/` so they are included in deployments.

## Architecture and project layout

Next.js serves the interface and API. Hosts authenticate with Supabase Auth, and RLS limits access to their own games. Players receive an opaque participant token stored in `sessionStorage`; server routes validate answer submissions and calculate scores.

Session state is persisted in PostgreSQL. Supabase Realtime broadcasts state changes and tracks participant presence, while polling recovers missed updates. [`proxy.ts`](proxy.ts) refreshes host authentication sessions using the shared Supabase helper.

```text
app/
  (auth)/             Host account pages
  (dashboard)/        Games, question editors, presentation, analytics
  api/v1/             Server API routes
  join/               Game-code and nickname/avatar flow
  play/               Participant game screen
  preview/dashboard/  Development-only sample dashboard
components/           Branding, game table, sidebar, editors, session controls
  ui/                 Shared shadcn/ui primitives
hooks/                Shared React hooks
lib/                  Scoring, analytics, validation, themes, Supabase clients
public/               Mindread logo and static assets
supabase/             Migrations, bootstrap SQL, local config
tests/                Unit, component, integration, and browser tests
proxy.ts              Host session refresh and protected-route redirects
```

## Deployment

Run on a Node.js 20.9+ host or a platform that supports Next.js:

```bash
npm ci
npm run lint
npm test
npm run build
npm run start
```

Set production `NEXT_PUBLIC_*` values before building; they are embedded in the client bundle. Supply `SUPABASE_SERVICE_ROLE_KEY` as a server environment variable. Configure Supabase Auth’s Site URL and redirect allow-list for your public domain.

For self-hosting, put the Node server behind an HTTPS reverse proxy and ensure players can reach the Supabase API and Realtime service. If storage uses a domain other than `*.supabase.co`, add it to the image allow-list in [`next.config.mjs`](next.config.mjs).

The sample dashboard returns a 404 outside development mode. A production container configuration is not included in this repository.
