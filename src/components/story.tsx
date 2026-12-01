"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import {
  BarcodeBoard,
  CostBars,
  RaceChart,
  StackStrip,
  StepChart,
  TaskRows,
} from "./story-visuals";

const STEPS = [
  {
    id: "problem",
    title: "The Problem",
    sub: "Generic kits don’t fit your product",
  },
  {
    id: "diagnosis",
    title: "The Diagnosis",
    sub: "What your screens actually use",
  },
  { id: "audit", title: "The Audit", sub: "Built from screens you shipped" },
  { id: "tuning", title: "The Tuning", sub: "Tokens fitted to your brand" },
];

function Panel({
  step,
  children,
  wide = false,
}: {
  step: number;
  children: ReactNode;
  wide?: boolean;
}) {
  return (
    <div className="st-panel" data-step={step} data-wide={wide}>
      {children}
    </div>
  );
}

function Copy({ title, children }: { title?: string; children: ReactNode }) {
  return (
    <div className="st-copy">
      {title && <h2>{title}</h2>}
      {children}
    </div>
  );
}

export function Story() {
  const [active, setActive] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const panels = root.querySelectorAll<HTMLElement>(".st-panel");
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting)
            setActive(Number((e.target as HTMLElement).dataset.step));
        }
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    panels.forEach((p) => io.observe(p));
    return () => io.disconnect();
  }, []);

  function go(step: number) {
    const target = rootRef.current?.querySelector<HTMLElement>(
      `.st-panel[data-step="${step}"]`,
    );
    target?.scrollIntoView({ behavior: "smooth", block: "center" });
  }

  return (
    <div ref={rootRef} className="st">
      <div className="st-main">
        <Panel step={0} wide>
          <BarcodeBoard />
        </Panel>

        <Panel step={0}>
          <Copy title="Go deeper than a generic kit.">
            <p className="lead">
              As teams race to ship, one of the highest-mileage things you can
              do as a leader is make sure your product&rsquo;s UI is built on
              parts that actually fit.{" "}
              <span className="dim">
                Small changes in component choice, tokens, and focus handling
                make an enormous difference in how fast your team moves and how
                many regressions you ship.
              </span>
            </p>
            <p className="lead">
              But how do you know if a change made things better or worse?
            </p>
            <p className="dim">
              Public galleries give you a rough ranking of components, but what
              looks right in a demo rarely translates 1:1 to your product. As
              kits chase the same demos, the differences get harder to trust.
            </p>
            <p className="lead">
              That&rsquo;s why product teams build their own private audits. Why
              shouldn&rsquo;t you do the same?
            </p>
            <p className="small">
              Start with our <a href="#developers">open component scorecard</a>,
              or let us audit yours with you.
            </p>
          </Copy>
        </Panel>

        <Panel step={1} wide>
          <CostBars />
        </Panel>

        <Panel step={2} wide>
          <RaceChart />
        </Panel>

        <Panel step={2}>
          <Copy title="An audit derived from your screens">
            <p className="lead">
              You&rsquo;ll get an audit you can rerun every time a new component
              ships or your team changes its design tokens.
            </p>
            <p className="dim">
              The checks come from screens your engineers already shipped. We
              use their code and design snapshots to recreate the starting
              point, down to a synthetic version of the data a screen depends
              on. We grade the result against your tests or a rubric we write
              with you.
            </p>
          </Copy>
        </Panel>

        <Panel step={3} wide>
          <TaskRows />
        </Panel>

        <Panel step={3} wide>
          <StepChart />
          <StackStrip />
        </Panel>

        <Panel step={3}>
          <Copy title="Who we are.">
            <p className="lead">
              Our team has built and shipped interfaces used by millions of
              people, and obsessed over every focus ring along the way.{" "}
              <span className="dim">
                We&rsquo;re a small group of interface engineers.
              </span>
            </p>
            <p className="dim">
              We care deeply about bringing engineering rigor to how teams build
              UI so they can measure what works and make those gains stick.
            </p>
            <hr />
            <h3>Give us a ring.</h3>
            <p className="dim">
              Reach out at <a href="mailto:hello@ap-ui.dev">hello@ap-ui.dev</a>,
              and tell us a bit about your needs. We&rsquo;d be happy to hop on
              a call and tell you more.
            </p>
          </Copy>
        </Panel>
      </div>

      <nav className="st-rail" aria-label="Story steps">
        <ol>
          {STEPS.map((s, i) => (
            <li key={s.id} data-active={i === active}>
              <button
                type="button"
                onClick={() => go(i)}
                aria-current={i === active ? "step" : undefined}
              >
                <b>{s.title}</b>
                <span>{s.sub}</span>
              </button>
            </li>
          ))}
        </ol>
        <a className="st-apply" href="#start">
          Apply now
          <ArrowRight size={15} aria-hidden="true" />
        </a>
      </nav>
    </div>
  );
}
