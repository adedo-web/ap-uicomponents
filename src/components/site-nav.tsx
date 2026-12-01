import Link from "next/link";

const links = [
  { href: "#scan", label: "Scan a site" },
  { href: "#leaderboard", label: "Leaderboard" },
  { href: "#api", label: "API" },
  { href: "#blog", label: "Blog" },
];

export function SiteNav() {
  return (
    <header className="sticky top-0 z-20 border-b border-border bg-paper-100/80 backdrop-blur-md">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <Link href="/" className="font-display text-lg font-semibold text-ink-900">
          Agent Readiness
        </Link>
        <ul className="hidden items-center gap-7 text-sm text-ink-500 md:flex">
          {links.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="transition-colors hover:text-ink-900">
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <a
          href="#scan"
          className="rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground shadow-raised transition-transform hover:-translate-y-0.5"
        >
          Sign in
        </a>
      </nav>
    </header>
  );
}
