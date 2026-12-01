import { GitBranch, Mail, MessageCircle } from "lucide-react";
import { BrandMark } from "./site-nav";

const columns = [
  {
    title: "Product",
    links: [
      ["Components", "#audit"],
      ["Design tokens", "#developers"],
      ["CLI", "#developers"],
      ["Templates", "#developers"],
      ["Pricing", "#start"],
    ],
  },
  {
    title: "Frameworks",
    links: [
      ["Next.js", "#developers"],
      ["React", "#developers"],
      ["Vite", "#developers"],
      ["Astro", "#developers"],
    ],
  },
  {
    title: "Resources",
    links: [
      ["Docs", "#developers"],
      ["Guides", "#audit"],
      ["Changelog", "#footer"],
      ["Accessibility", "#audit"],
      ["Support", "mailto:hello@ap-ui.dev"],
    ],
  },
  {
    title: "Company",
    links: [
      ["About", "#audit"],
      ["Community", "#footer"],
      ["Privacy", "#footer"],
      ["Contact sales", "mailto:hello@ap-ui.dev"],
      ["Sign in", "#start"],
    ],
  },
] as const;

export function SiteFooter() {
  return (
    <footer id="footer" className="ft">
      <div className="ft-frame">
        <div className="ft-top">
          <div className="ft-brand">
            <a href="#" aria-label="AP UI home">
              <BrandMark id="ft-orb" />
              <span>AP UI</span>
            </a>
            <p>Interface parts, ready to ship.</p>
          </div>
          <div className="ft-cols">
            {columns.map((c) => (
              <nav key={c.title} aria-label={c.title}>
                <h2>{c.title}</h2>
                <ul>
                  {c.links.map(([label, href]) => (
                    <li key={label}>
                      <a href={href}>{label}</a>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>
        <div className="ft-bottom">
          <p>&copy; {new Date().getFullYear()} AP UI</p>
          <div className="ft-legal">
            <a href="#footer">Privacy Policy</a>
            <a href="#footer">Terms</a>
            <span className="ft-social">
              <a
                href="https://github.com/topics/react-components"
                aria-label="Source on GitHub"
              >
                <GitBranch size={20} aria-hidden="true" />
              </a>
              <a href="mailto:hello@ap-ui.dev" aria-label="Email us">
                <Mail size={20} aria-hidden="true" />
              </a>
              <a href="#footer" aria-label="Community chat">
                <MessageCircle size={20} aria-hidden="true" />
              </a>
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
