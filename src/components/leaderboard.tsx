import { Reveal } from "./reveal";

type Entry = { name: string; score: number; grade: string };
type Category = { title: string; entries: Entry[] };

// Placeholder data for layout only.
const categories: Category[] = [
  {
    title: "Retail",
    entries: [
      { name: "Example Store A", score: 58, grade: "C" },
      { name: "Example Store B", score: 56, grade: "C" },
      { name: "Example Store C", score: 54, grade: "C" },
    ],
  },
  {
    title: "Software",
    entries: [
      { name: "Example Tool A", score: 81, grade: "B" },
      { name: "Example Tool B", score: 79, grade: "B" },
      { name: "Example Tool C", score: 70, grade: "B" },
    ],
  },
  {
    title: "Media",
    entries: [
      { name: "Example Feed A", score: 76, grade: "B" },
      { name: "Example Feed B", score: 62, grade: "C" },
      { name: "Example Feed C", score: 59, grade: "C" },
    ],
  },
];

const gradeColor: Record<string, string> = {
  A: "text-blue-800",
  B: "text-blue-900",
  C: "text-ink-500",
  D: "text-orange-800",
  F: "text-orange-800",
};

export function Leaderboard() {
  return (
    <section id="leaderboard" className="mx-auto max-w-6xl px-6 py-24">
      <Reveal>
        <p className="font-mono text-xs uppercase tracking-wider text-ink-400">Leaderboard</p>
        <h2 className="mt-3 font-display text-4xl font-semibold text-ink-900 md:text-5xl">
          How the field ranks
        </h2>
      </Reveal>

      <div className="mt-12 grid gap-5 md:grid-cols-3">
        {categories.map((category, i) => (
          <Reveal key={category.title} delay={i * 100}>
            <article className="h-full rounded-[16px] border border-border bg-card p-6 shadow-card transition-transform duration-300 hover:-translate-y-1">
              <h3 className="font-display text-lg font-semibold text-ink-900">{category.title}</h3>
              <ol className="mt-5 divide-y divide-border">
                {category.entries.map((entry, index) => (
                  <li key={entry.name} className="flex items-center justify-between py-3">
                    <span className="flex items-center gap-3 text-sm text-ink-900">
                      <span className="w-4 font-mono text-xs text-ink-400">{index + 1}</span>
                      {entry.name}
                    </span>
                    <span className="flex items-baseline gap-2 font-mono text-sm">
                      <span className="text-ink-900">{entry.score}</span>
                      <span className={`font-semibold ${gradeColor[entry.grade] ?? "text-ink-500"}`}>
                        {entry.grade}
                      </span>
                    </span>
                  </li>
                ))}
              </ol>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
