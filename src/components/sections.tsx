import { Reveal } from "./reveal";

const marqueeItems = [
  "Crawlability",
  "Structured data",
  "Machine-readable docs",
  "Clear pricing",
  "Stable APIs",
  "Agent-friendly forms",
  "Fast responses",
];

export function Marquee() {
  const row = [...marqueeItems, ...marqueeItems];
  return (
    <div className="overflow-hidden border-y border-border bg-card py-5" aria-hidden>
      <div className="flex w-max animate-scroll-left gap-12 whitespace-nowrap font-mono text-sm text-ink-500">
        {row.map((item, i) => (
          <span key={`${item}-${i}`} className="flex items-center gap-12">
            {item}
            <span className="h-1.5 w-1.5 rounded-full bg-paper-400" />
          </span>
        ))}
      </div>
    </div>
  );
}

export function Journey() {
  return (
    <section className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-24 md:grid-cols-2">
      <Reveal>
        <p className="font-mono text-xs uppercase tracking-wider text-ink-400">Journeys</p>
        <h2 className="mt-3 font-display text-4xl font-semibold leading-tight text-ink-900 md:text-5xl">
          Watch an agent try your site
        </h2>
        <p className="mt-5 text-lg leading-relaxed text-ink-500">
          Pick a goal like “find pricing” and follow each step the agent takes, including the dead ends.
        </p>
        <a
          href="#scan"
          className="mt-8 inline-flex items-center gap-2 font-medium text-ink-900 underline-offset-4 hover:underline"
        >
          Run a journey <span aria-hidden>→</span>
        </a>
      </Reveal>

      <Reveal delay={150}>
        <div className="rounded-[16px] border border-border bg-rail-bg p-6 text-rail-fg shadow-pop">
          <div className="mb-5 flex items-center justify-between font-mono text-xs text-rail-fg/60">
            <span>intent: find pricing</span>
            <span className="flex items-center gap-2">
              <span className="h-2 w-2 animate-pulse-node rounded-full bg-green-base" />
              running
            </span>
          </div>
          <ul className="space-y-3 font-mono text-sm">
            <LogLine path="/" status="200" tone="ok" delay={0} />
            <LogLine path="/pricing" status="200" tone="ok" delay={200} />
            <LogLine path="/docs/limits" status="401" tone="bad" delay={400} />
            <LogLine path="/llms.txt" status="404" tone="bad" delay={600} />
          </ul>
          <div className="mt-6 h-1 overflow-hidden rounded-full bg-rail-fg/10">
            <div className="h-full w-1/3 animate-shimmer rounded-full bg-[linear-gradient(90deg,transparent,#f7f5ef,transparent)] bg-[length:200%_100%]" />
          </div>
        </div>
      </Reveal>
    </section>
  );
}

function LogLine({
  path,
  status,
  tone,
  delay,
}: {
  path: string;
  status: string;
  tone: "ok" | "bad";
  delay: number;
}) {
  return (
    <li
      className="animate-fade-in-up flex items-center justify-between rounded-[10px] bg-rail-fg/5 px-3 py-2"
      style={{ animationDelay: `${delay}ms` }}
    >
      <span>{path}</span>
      <span className={tone === "ok" ? "text-green-base" : "text-orange-600"}>{status}</span>
    </li>
  );
}

export function Cta() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-24">
      <Reveal>
        <div className="rounded-[16px] border border-border bg-card px-8 py-16 text-center shadow-card md:px-16">
          <h2 className="font-display text-4xl font-semibold text-ink-900 md:text-5xl">
            Not where you want to be?
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-lg text-ink-500">
            Agents are already choosing who to work with. Start with a free scan and fix the gaps it finds.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <a
              href="#scan"
              className="rounded-[14px] bg-primary px-6 py-3 font-medium text-primary-foreground transition-all hover:-translate-y-0.5 hover:shadow-floating"
            >
              Scan my site
            </a>
            <a
              href="#api"
              className="rounded-[14px] border border-border px-6 py-3 font-medium text-ink-900 transition-colors hover:bg-paper-200"
            >
              How scoring works
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

export function ApiBlock() {
  return (
    <section id="api" className="mx-auto grid max-w-6xl gap-10 px-6 py-24 md:grid-cols-2 md:items-center">
      <Reveal>
        <p className="font-mono text-xs uppercase tracking-wider text-ink-400">API</p>
        <h2 className="mt-3 font-display text-4xl font-semibold text-ink-900 md:text-5xl">
          The same scan, from your terminal
        </h2>
        <p className="mt-5 text-lg text-ink-500">Run it in CI or any script and track the score over time.</p>
      </Reveal>
      <Reveal delay={150}>
        <div className="group flex items-center justify-between rounded-[14px] border border-border bg-card px-5 py-4 font-mono text-sm shadow-input">
          <span className="text-ink-900">
            <span className="text-ink-400">$ </span>npx audit yourdomain.com
          </span>
          <span className="animate-blink text-ink-900" aria-hidden>
            ▌
          </span>
        </div>
      </Reveal>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-10 text-sm text-ink-500 md:flex-row">
        <p className="font-display text-base font-semibold text-ink-900">Agent Readiness</p>
        <p>© {new Date().getFullYear()} All rights reserved.</p>
      </div>
    </footer>
  );
}
