import type { ReactNode } from "react";
import { rng } from "./rng";
import { ComponentIcon } from "./ui/icons";
import { PillForm } from "./pill-form";

/* A static wall of dashboard cards around the closing call to action. Decorative
   and illustrative: the figures are sample data, so the cards are hidden from
   assistive tech and the real content is the heading, copy, and form. */

function Card({
  title,
  meta,
  className = "",
  children,
}: {
  title?: string;
  meta?: string;
  className?: string;
  children?: ReactNode;
}) {
  return (
    <div className={`cw-card ${className}`}>
      {title && (
        <p className="cw-title">
          {title}
          {meta && <span>{meta}</span>}
        </p>
      )}
      {children}
    </div>
  );
}

function StatRow({ label, value }: { label: string; value: string }) {
  return (
    <Card className="cw-row">
      <span>{label}</span>
      <code>{value}</code>
    </Card>
  );
}

function Big({
  title,
  value,
  unit,
  sub,
}: {
  title: string;
  value: string;
  unit?: string;
  sub?: string;
}) {
  return (
    <Card title={title}>
      <p className="cw-big">
        {value}
        {unit && <small>{unit}</small>}
      </p>
      {sub && <p className="cw-sub">{sub}</p>}
    </Card>
  );
}

function Meter({ rows }: { rows: [string, string, number][] }) {
  return (
    <ul className="cw-meter">
      {rows.map(([label, value, pct]) => (
        <li key={label}>
          <span>{label}</span>
          <b>{value}</b>
          <i style={{ width: `${pct}%` }} />
        </li>
      ))}
    </ul>
  );
}

function Ticks({
  seed,
  n = 18,
  hi = [],
  tone = "cream",
}: {
  seed: number;
  n?: number;
  hi?: number[];
  tone?: string;
}) {
  const rand = rng(seed);
  return (
    <div className="cw-ticks" data-tone={tone}>
      {Array.from({ length: n }, (_, i) => (
        <i
          key={i}
          data-hi={hi.includes(i)}
          style={{ height: `${Math.round(14 + rand() * 70)}%` }}
        />
      ))}
    </div>
  );
}

function StepSpark() {
  return (
    <svg
      className="cw-step"
      viewBox="0 0 200 60"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path d="M2 56 H26 V50 H48 V43 H70 V40 H94 V31 H118 V27 H140 V18 H166 V12 H198 V6" />
    </svg>
  );
}

export function CardWall() {
  return (
    <section id="start" className="cw">
      <div className="cw-block cw-top" aria-hidden="true">
        <div className="cw-col" style={{ width: 300, marginTop: 34 }}>
          <Card title="Rebuilds that burn time">
            <p className="cw-big">
              18%<small>of build time</small>
            </p>
            <Meter
              rows={[
                ["Same failing test, run again", "31%", 82],
                ["Design pasted in twice", "24%", 55],
              ]}
            />
          </Card>
          <Card className="cw-ghost" />
        </div>

        <div className="cw-col" style={{ width: 400 }}>
          <StatRow label="Scored by your own tests" value="452 checks" />
          <StatRow label="Scored by a written rubric" value="48 checks" />
          <StatRow label="Runs in all" value="27,000" />
          <Card
            title="One screen, up close"
            meta="PR #1842"
            className="cw-chart"
          >
            <Ticks
              seed={3}
              n={20}
              hi={[2, 3, 4, 6, 7, 8, 10, 11, 12, 14, 15, 16, 17]}
              tone="gold"
            />
          </Card>
        </div>

        <div className="cw-col" style={{ width: 250 }}>
          <Big title="Left out" value="37" sub="screens, with reasons" />
          <Big title="Passed first try" value="62%" sub="of merged PRs" />
        </div>

        <div className="cw-col" style={{ width: 250 }}>
          <StatRow label="Engineers read" value="34" />
          <Card title="Rule changes">
            <p className="cw-big">
              9 of 14<small>kept</small>
            </p>
            <StepSpark />
          </Card>
        </div>

        <div className="cw-col" style={{ width: 316 }}>
          <Card title="Screens by kind" meta="500 screens">
            <Meter
              rows={[
                ["Form fixes", "124", 70],
                ["Overlay issues", "96", 54],
                ["Table work", "83", 46],
                ["Layout refactors", "71", 40],
              ]}
            />
          </Card>
        </div>

        <div className="cw-col" style={{ width: 300, marginTop: 70 }}>
          <Card title="One part, every screen">
            <p className="cw-part">
              <ComponentIcon name="Dialog" /> Dialog
            </p>
            <div className="cw-rainbow" />
          </Card>
          <StatRow label="Pilot cohort" value="12 teams" />
          <Card title="Parts worth keeping">
            <p className="cw-big">6 of 18</p>
            <ul className="cw-pairs">
              {[
                ["Combobox", "76.4%"],
                ["Select", "70.4%"],
                ["Menu", "52.4%"],
              ].map(([n, v]) => (
                <li key={n}>
                  <span>
                    <ComponentIcon name={n} /> {n}
                  </span>
                  <code>{v}</code>
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </div>

      <div className="cw-center">
        <h2>See what your screens say.</h2>
        <p>
          Estimate your baseline with the{" "}
          <a href="#developers">bundle weight calculator</a>.
        </p>
        <PillForm label="Apply for a free audit" />
      </div>

      <div className="cw-block cw-bottom" aria-hidden="true">
        <div className="cw-col" style={{ width: 232, marginTop: 24 }}>
          <StatRow label="Screens read" value="1,284" />
          <Card className="cw-chart cw-tall">
            <Ticks seed={11} n={28} hi={[5, 12, 19, 25]} tone="red" />
            <p className="cw-foot">
              <span>failing test, run again</span>
              <code>4 times</code>
            </p>
          </Card>
        </div>

        <div className="cw-col" style={{ width: 232, marginTop: 0 }}>
          <Big title="Solved it" value="11 of 18" sub="parts" />
          <Card className="cw-ghost cw-short" />
        </div>

        <div className="cw-col" style={{ width: 316 }}>
          <Card title="Weight by kind">
            <p className="cw-big">
              41%<small>on form fixes</small>
            </p>
            <Meter
              rows={[
                ["Form fixes", "41%", 82],
                ["Review and lint", "24%", 50],
                ["Config and migration", "19%", 38],
              ]}
            />
          </Card>
          <Card className="cw-ghost cw-short" />
        </div>

        <div className="cw-col" style={{ width: 400 }}>
          <Card title="Token map">
            <div className="cw-rainbow cw-rainbow-lg" />
            <ul className="cw-legend">
              {[
                ["Dialog", "250 screens"],
                ["Popover", "45 screens"],
                ["Table", "37 screens"],
                ["Tabs", "32 screens"],
              ].map(([n, v]) => (
                <li key={n}>
                  <span>{n}</span>
                  <code>{v}</code>
                </li>
              ))}
            </ul>
          </Card>
          <Card
            title="A token rule"
            meta="fitted to your product"
            className="cw-code"
          >
            <dl>
              <div>
                <dt>when</dt>
                <dd>surface is overlay</dd>
              </div>
              <div>
                <dt>and</dt>
                <dd>radius {"≤"} 12</dd>
              </div>
              <div>
                <dt>use</dt>
                <dd className="on">Dialog</dd>
              </div>
              <div>
                <dt>else</dt>
                <dd>Popover</dd>
              </div>
            </dl>
          </Card>
        </div>

        <div className="cw-col" style={{ width: 316 }}>
          <StatRow label="Held back from tuning" value="60 screens" />
          <Card title="Pilot">
            <ul className="cw-pairs">
              <li>
                <span>Weight per screen, before</span>
                <code>184 KB</code>
              </li>
              <li>
                <span>Pilot cohort</span>
                <code className="ok">121 KB</code>
              </li>
            </ul>
          </Card>
          <StatRow label="Screens that restyle from scratch" value="31%" />
          <Card
            title="The hardest screen solved"
            meta="PR #1905"
            className="cw-chart"
          >
            <Ticks seed={21} n={16} hi={[9, 11]} tone="gold" />
          </Card>
        </div>

        <div className="cw-col" style={{ width: 300, marginTop: 8 }}>
          <Card title="Weight per screen, by engineer">
            <p className="cw-big">
              3.1{"×"}
              <small>lowest to highest</small>
            </p>
            <Ticks seed={31} n={12} hi={[0]} />
          </Card>
          <Card title="Where reviews stall" meta="per review">
            <Meter
              rows={[
                ["Waiting on CI", "9 min", 90],
                ["Hunting for the right part", "6 min", 62],
                ["Waiting on design", "3 min", 34],
              ]}
            />
          </Card>
        </div>
      </div>
    </section>
  );
}
