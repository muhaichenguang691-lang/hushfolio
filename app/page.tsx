import Link from "next/link"
import {
  ArrowRight,
  Eye,
  Lock,
  ShieldCheck,
  Smartphone,
  Wallet,
  KeyRound,
  Server,
} from "lucide-react"

function GithubIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.27-.01-1.17-.02-2.12-3.2.7-3.88-1.36-3.88-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.03 1.76 2.69 1.25 3.35.96.1-.75.4-1.25.72-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.18-3.09-.12-.29-.51-1.46.11-3.04 0 0 .96-.31 3.15 1.18a10.9 10.9 0 0 1 2.87-.39c.97 0 1.95.13 2.87.39 2.19-1.49 3.15-1.18 3.15-1.18.62 1.58.23 2.75.11 3.04.73.81 1.18 1.83 1.18 3.09 0 4.41-2.69 5.38-5.25 5.67.41.35.77 1.05.77 2.12 0 1.53-.01 2.76-.01 3.14 0 .31.2.68.8.56A10.52 10.52 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  )
}

const WAITLIST_MAILTO =
  "mailto:hi@hushfolio.com?subject=Notify%20me%20about%20the%20Hushfolio%20mobile%20app&body=Hi%2C%20I'd%20like%20to%20know%20when%20the%20Hushfolio%20mobile%20app%20launches."

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* ---------- Nav ---------- */}
      <header className="sticky top-0 z-50 border-b border-border/60 bg-background/80 backdrop-blur">
        <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
          <span className="font-mono text-base font-bold tracking-tight">HUSHFOLIO</span>
          <div className="flex items-center gap-3">
            <a
              href="#how"
              className="hidden font-mono text-xs tracking-wide text-muted-foreground transition-colors hover:text-foreground sm:block"
            >
              HOW IT WORKS
            </a>
            <Link
              href="/app"
              className="rounded-md bg-primary px-4 py-2 font-mono text-xs font-medium text-primary-foreground transition-opacity hover:opacity-90"
            >
              OPEN — FREE
            </Link>
          </div>
        </nav>
      </header>

      {/* ---------- Hero · 8-second elevator pitch ---------- */}
      <section className="relative overflow-hidden">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 py-16 sm:py-24 lg:grid-cols-2 lg:items-center">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/5 px-3 py-1 font-mono text-xs tracking-wide text-primary">
              <ShieldCheck className="size-3.5" /> PRIVACY-FIRST PORTFOLIO TRACKER
            </span>
            <h1 className="mt-5 text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl">
              Your whole crypto portfolio,
              <br />
              in one <span className="text-primary">private</span> dashboard.
            </h1>
            <p className="mt-5 max-w-md text-pretty text-base leading-relaxed text-muted-foreground">
              Connect Binance and your Ethereum wallet with{" "}
              <span className="text-foreground">read-only</span> keys. See your total net worth in
              seconds — your keys are never stored on a server, and there&apos;s no account to create.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/app"
                className="inline-flex items-center justify-center gap-2 rounded-md bg-primary px-5 py-3 font-mono text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
              >
                Open it free in your browser <ArrowRight className="size-4" />
              </Link>
              <a
                href={WAITLIST_MAILTO}
                className="inline-flex items-center justify-center gap-2 rounded-md border border-border px-5 py-3 font-mono text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                <Smartphone className="size-4" /> Mobile app — coming soon
              </a>
            </div>

            <p className="mt-4 font-mono text-xs text-muted-foreground">
              Read-only keys · No sign-up · Free to use
            </p>
          </div>

          {/* Hero visual — stylized dashboard mock */}
          <div className="relative">
            <div className="rounded-xl border border-border bg-card p-5 shadow-2xl shadow-black/40">
              <div className="mb-1 flex items-center gap-2 font-mono text-[10px] tracking-widest text-muted-foreground">
                <span className="inline-block size-1.5 rounded-full bg-primary" /> TOTAL NET WORTH
              </div>
              <div className="font-mono text-4xl font-bold tracking-tight tabular-nums">
                $128,450.32
              </div>
              <div className="mt-5 space-y-px overflow-hidden rounded-lg border border-border">
                {[
                  { sym: "BTC", name: "Bitcoin", val: "$72,180.10", pct: 56, color: "bg-orange-400" },
                  { sym: "ETH", name: "Ethereum", val: "$38,940.55", pct: 30, color: "bg-blue-400" },
                  { sym: "SOL", name: "Solana", val: "$11,209.80", pct: 9, color: "bg-purple-400" },
                  { sym: "USDT", name: "Tether", val: "$6,119.87", pct: 5, color: "bg-emerald-400" },
                ].map((a) => (
                  <div
                    key={a.sym}
                    className="grid grid-cols-[auto_1fr_auto] items-center gap-3 bg-background px-4 py-3"
                  >
                    <div className="flex size-8 items-center justify-center rounded-md border border-border bg-secondary font-mono text-[10px] font-bold">
                      {a.sym}
                    </div>
                    <div>
                      <div className="text-sm font-medium leading-none">{a.name}</div>
                      <div className="mt-1 h-1 w-20 overflow-hidden rounded-full bg-secondary">
                        <div className={`h-full rounded-full ${a.color}`} style={{ width: `${a.pct}%` }} />
                      </div>
                    </div>
                    <div className="text-right font-mono text-sm tabular-nums">{a.val}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="pointer-events-none absolute -inset-x-8 -bottom-8 -z-10 h-40 bg-primary/10 blur-3xl" />
          </div>
        </div>
      </section>

      {/* ---------- Trust strip ---------- */}
      <section className="border-y border-border bg-card/40">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-6 px-5 py-8 sm:grid-cols-4">
          {[
            { icon: KeyRound, label: "Read-only keys", sub: "Can't trade or withdraw" },
            { icon: Lock, label: "Stays on your device", sub: "Stored in your browser only" },
            { icon: Server, label: "No data on our servers", sub: "We never store your keys" },
            { icon: Eye, label: "Nothing tracked", sub: "No account, no analytics on you" },
          ].map((t) => (
            <div key={t.label} className="flex flex-col items-start gap-2">
              <t.icon className="size-5 text-primary" />
              <div>
                <div className="text-sm font-medium">{t.label}</div>
                <div className="font-mono text-xs text-muted-foreground">{t.sub}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ---------- Features ---------- */}
      <section className="mx-auto max-w-6xl px-5 py-20">
        <h2 className="text-center text-2xl font-bold tracking-tight sm:text-3xl">
          Stop adding up your balances by hand
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-center text-muted-foreground">
          Hushfolio pulls everything into one number you can trust — without handing your funds to anyone.
        </p>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {[
            {
              icon: Wallet,
              title: "One number, every source",
              body: "Binance balances and your on-chain Ethereum holdings, merged and priced live into a single net worth.",
            },
            {
              icon: ShieldCheck,
              title: "Read-only by design",
              body: "Use a Binance key with trading and withdrawals disabled. Even if it leaked, no one could move a cent.",
            },
            {
              icon: Lock,
              title: "Private by default",
              body: "Your keys live in your browser's local storage. No login, no database, nothing tying the data to you.",
            },
          ].map((f) => (
            <div key={f.title} className="rounded-xl border border-border bg-card p-6">
              <f.icon className="size-6 text-primary" />
              <h3 className="mt-4 text-lg font-semibold">{f.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{f.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ---------- How it works ---------- */}
      <section id="how" className="border-y border-border bg-card/40">
        <div className="mx-auto max-w-4xl px-5 py-20">
          <h2 className="text-center text-2xl font-bold tracking-tight sm:text-3xl">
            Up and running in two minutes
          </h2>
          <div className="mt-12 space-y-8">
            {[
              {
                n: "1",
                title: "Create a read-only Binance API key",
                body: "In Binance → API Management, create a key with trading and withdrawals turned off.",
              },
              {
                n: "2",
                title: "Paste it into Hushfolio",
                body: "Drop in the key and secret. Optionally add your Ethereum wallet address — no key needed for that.",
              },
              {
                n: "3",
                title: "See your net worth, instantly",
                body: "Your total, every asset, and allocation — recalculated live, stored only on your device.",
              },
            ].map((s) => (
              <div key={s.n} className="flex items-start gap-5">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-full border border-primary/40 bg-primary/10 font-mono text-sm font-bold text-primary">
                  {s.n}
                </div>
                <div>
                  <h3 className="text-lg font-semibold">{s.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{s.body}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-12 text-center">
            <Link
              href="/app"
              className="inline-flex items-center justify-center gap-2 rounded-md bg-primary px-5 py-3 font-mono text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
            >
              Try it now — free <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ---------- Why you can trust it ---------- */}
      <section className="mx-auto max-w-4xl px-5 py-20">
        <div className="rounded-2xl border border-primary/20 bg-primary/5 p-8 sm:p-10">
          <ShieldCheck className="size-7 text-primary" />
          <h2 className="mt-4 text-2xl font-bold tracking-tight">Why you can trust it</h2>
          <div className="mt-6 space-y-4 text-sm leading-relaxed text-muted-foreground">
            <p>
              <span className="font-medium text-foreground">Read-only keys can&apos;t move your money.</span>{" "}
              With trading and withdrawals disabled, the worst a leak could ever expose is what you
              hold — never the ability to touch it.
            </p>
            <p>
              <span className="font-medium text-foreground">Your data never leaves your device.</span>{" "}
              Keys and balances live in your browser&apos;s local storage. There is no account and no
              database — nothing for us to lose.
            </p>
            <p>
              <span className="font-medium text-foreground">The web version proxies one call, stores nothing.</span>{" "}
              Binance blocks browsers directly, so the request passes once through a serverless
              function that signs it and forwards it — never logged, never saved. Want zero proxy at
              all? That&apos;s exactly what the native app is for.
            </p>
            <p>
              <span className="font-medium text-foreground">Don&apos;t take our word for it — read it.</span>{" "}
              Hushfolio is source-available: the exact code that touches your keys is public, so you
              can verify every claim on this page line by line.{" "}
              <a
                href="https://github.com/muhaichenguang691-lang/hushfolio"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-medium text-primary hover:underline"
              >
                <GithubIcon className="size-3.5" /> View the source →
              </a>
            </p>
          </div>
        </div>
      </section>

      {/* ---------- Web free / mobile coming ---------- */}
      <section className="border-y border-border bg-card/40">
        <div className="mx-auto max-w-5xl px-5 py-20">
          <h2 className="text-center text-2xl font-bold tracking-tight sm:text-3xl">
            Free on the web. Native app coming.
          </h2>
          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {/* Web — free */}
            <div className="flex flex-col rounded-2xl border border-primary/40 bg-card p-8">
              <div className="font-mono text-xs tracking-widest text-primary">WEB VERSION</div>
              <div className="mt-2 text-3xl font-bold">Free</div>
              <p className="mt-1 text-sm text-muted-foreground">Use it right now, in your browser.</p>
              <ul className="mt-6 flex-1 space-y-3 text-sm">
                {[
                  "Binance + Ethereum in one dashboard",
                  "Read-only, no account needed",
                  "Data stored only on your device",
                  "Install to your home screen (PWA)",
                ].map((i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="mt-1 size-1.5 shrink-0 rounded-full bg-primary" />
                    <span className="text-muted-foreground">{i}</span>
                  </li>
                ))}
              </ul>
              <Link
                href="/app"
                className="mt-8 inline-flex items-center justify-center gap-2 rounded-md bg-primary px-5 py-3 font-mono text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
              >
                Open in your browser <ArrowRight className="size-4" />
              </Link>
            </div>

            {/* Mobile — coming */}
            <div className="flex flex-col rounded-2xl border border-border bg-card p-8">
              <div className="font-mono text-xs tracking-widest text-muted-foreground">MOBILE APP</div>
              <div className="mt-2 text-3xl font-bold text-muted-foreground">Coming soon</div>
              <p className="mt-1 text-sm text-muted-foreground">
                Maximum privacy, in your pocket.
              </p>
              <ul className="mt-6 flex-1 space-y-3 text-sm">
                {[
                  "Fully native — connects to Binance directly",
                  "Your keys never touch any server",
                  "Works offline",
                  "Everything from the web app, on the go",
                ].map((i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="mt-1 size-1.5 shrink-0 rounded-full bg-muted-foreground" />
                    <span className="text-muted-foreground">{i}</span>
                  </li>
                ))}
              </ul>
              <a
                href={WAITLIST_MAILTO}
                className="mt-8 inline-flex items-center justify-center gap-2 rounded-md border border-border px-5 py-3 font-mono text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                <Smartphone className="size-4" /> Join the waitlist
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- FAQ ---------- */}
      <section className="mx-auto max-w-3xl px-5 py-20">
        <h2 className="text-center text-2xl font-bold tracking-tight sm:text-3xl">
          Questions, answered
        </h2>
        <div className="mt-10 divide-y divide-border border-y border-border">
          {[
            {
              q: "Is it safe to enter my Binance API key?",
              a: "Use a read-only key with trading and withdrawals disabled. It can only see balances — it can never move funds, even if it were exposed.",
            },
            {
              q: "Where is my data stored?",
              a: "Only in your own browser's local storage. There's no account and no server-side database. Clear your browser and it's gone.",
            },
            {
              q: "Do I need to create an account?",
              a: "No. Hushfolio has no sign-up. You paste your read-only key and you're in.",
            },
            {
              q: "Which exchanges and wallets are supported?",
              a: "Binance and Ethereum wallet addresses today. More exchanges and chains are on the way.",
            },
          ].map((f) => (
            <div key={f.q} className="py-5">
              <h3 className="font-medium">{f.q}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{f.a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ---------- Final CTA ---------- */}
      <section className="mx-auto max-w-3xl px-5 pb-24 text-center">
        <h2 className="text-3xl font-bold tracking-tight">Know exactly what you hold.</h2>
        <p className="mx-auto mt-3 max-w-md text-muted-foreground">
          One private dashboard for everything you hold. Free, no account, two minutes to set up.
        </p>
        <Link
          href="/app"
          className="mt-8 inline-flex items-center justify-center gap-2 rounded-md bg-primary px-6 py-3 font-mono text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
        >
          Open Hushfolio — free <ArrowRight className="size-4" />
        </Link>
      </section>

      {/* ---------- Footer ---------- */}
      <footer className="border-t border-border">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 py-8 sm:flex-row">
          <span className="font-mono text-sm font-bold tracking-tight">HUSHFOLIO</span>
          <div className="flex items-center gap-6 font-mono text-xs text-muted-foreground">
            <Link href="/privacy" className="transition-colors hover:text-foreground">
              Privacy
            </Link>
            <Link href="/terms" className="transition-colors hover:text-foreground">
              Terms
            </Link>
            <a
              href="https://github.com/muhaichenguang691-lang/hushfolio"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-foreground"
            >
              <GithubIcon className="size-3.5" /> Source
            </a>
            <a href="mailto:hi@hushfolio.com" className="transition-colors hover:text-foreground">
              hi@hushfolio.com
            </a>
          </div>
          <span className="font-mono text-xs text-muted-foreground">© 2026 Hushfolio</span>
        </div>
      </footer>
    </div>
  )
}
