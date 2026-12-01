import { Reveal } from "./reveal";

export function Hero() {
  return (
    <section id="scan" className="relative overflow-hidden">
      {/* Slow rotating ring behind the headline, like the reference's ambient motion. */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-16 -z-0 h-[560px] w-[560px] -translate-x-1/2 animate-ring-spin rounded-full border border-paper-300 opacity-70"
        style={{
          background:
            "conic-gradient(from 0deg, transparent 0deg, #ede9dd 90deg, transparent 180deg, #e3dfcf 270deg, transparent 360deg)",
          maskImage: "radial-gradient(circle, transparent 58%, black 60%, black 62%, transparent 64%)",
          WebkitMaskImage: "radial-gradient(circle, transparent 58%, black 60%, black 62%, transparent 64%)",
        }}
      />

      <div className="relative mx-auto max-w-4xl px-6 pb-20 pt-24 text-center md:pt-32">
        <p className="animate-fade-in mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 font-mono text-xs text-ink-500 shadow-input">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-base opacity-60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-green-base" />
          </span>
          Live scans running
        </p>

        <h1 className="animate-hero-in font-display text-5xl font-semibold leading-[1.02] text-ink-900 md:text-7xl">
          Is your site ready for AI agents?
        </h1>

        <p className="animate-fade-in-up mx-auto mt-6 max-w-xl text-lg leading-relaxed text-ink-500 [animation-delay:150ms] md:text-xl">
          See how agents find, read and use your site, then get a score and the fixes that move it.
        </p>

        <form
          action="#"
          className="animate-fade-in-up mx-auto mt-10 flex max-w-xl flex-col gap-3 rounded-[21px] border border-border bg-card p-2 shadow-card [animation-delay:250ms] sm:flex-row"
        >
          <label htmlFor="site-url" className="sr-only">
            Website URL
          </label>
          <input
            id="site-url"
            type="text"
            placeholder="yourdomain.com"
            className="h-12 flex-1 rounded-[14px] bg-transparent px-4 text-base text-ink-900 placeholder:text-ink-400 focus:outline-none focus:ring-2 focus:ring-ring/20"
          />
          <button
            type="submit"
            className="h-12 rounded-[14px] bg-primary px-6 font-medium text-primary-foreground transition-all hover:-translate-y-0.5 hover:shadow-floating active:translate-y-0"
          >
            Scan site
          </button>
        </form>

        <Reveal delay={100} className="mt-12">
          <dl className="grid grid-cols-3 gap-6 border-t border-border pt-8 text-center">
            <Stat label="Sites scanned" value="163,929" />
            <Stat label="Average score" value="36" />
            <Stat label="Agent-ready" value="0.2%" />
          </dl>
        </Reveal>
      </div>
    </section>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="font-mono text-xs uppercase tracking-wider text-ink-400">{label}</dt>
      <dd className="mt-2 font-display text-2xl font-semibold text-ink-900 md:text-3xl">{value}</dd>
    </div>
  );
}
