import { SiteNav, StickyCta } from "@/components/site-nav";
import { Art } from "@/components/art";
import { ButtonLink, Card, Eyebrow, Rails, RankedList } from "@/components/ui";
import { Field } from "@/components/ui/field";
import { Reveal } from "@/components/reveal";
const categories: { title: string; items: [string, number][] }[] = [
  {
    title: "Inputs",
    items: [
      ["Text input", 6],
      ["Select", 4],
      ["Checkbox", 3],
    ],
  },
  {
    title: "Buttons",
    items: [
      ["Button", 8],
      ["Icon button", 4],
      ["Button group", 3],
    ],
  },
  {
    title: "Layout",
    items: [
      ["Stack", 4],
      ["Grid", 3],
      ["Divider", 2],
    ],
  },
  {
    title: "Feedback",
    items: [
      ["Alert", 4],
      ["Toast", 3],
      ["Progress", 3],
    ],
  },
  {
    title: "Navigation",
    items: [
      ["Tabs", 4],
      ["Breadcrumb", 2],
      ["Pagination", 3],
    ],
  },
  {
    title: "Data display",
    items: [
      ["Table", 6],
      ["Avatar", 4],
      ["Badge", 5],
    ],
  },
];
const features = [
  {
    eyebrow: "Design tokens",
    title: "One palette, every component.",
    copy: "A shared language for color, space, and type. Make it yours in one place, and let every detail fall into place.",
    link: "Explore the tokens",
    id: "tokens",
  },
  {
    eyebrow: "Motion",
    title: "Animation that stays out of the way.",
    copy: "A little feedback. A natural transition. Thoughtful motion that makes your interface feel clear, responsive, and quietly alive.",
    link: "Explore motion",
    id: "motion",
  },
  {
    eyebrow: "Accessibility",
    title: "Keyboard and screen-reader ready.",
    copy: "Visible focus, semantic foundations, and room for every way of navigating. Good interfaces begin with everyone.",
    link: "Read the guide",
    id: "accessibility",
  },
];
export default function Home() {
  return (
    <>
      <SiteNav />
      <main id="main">
        <section id="hero" className="hero">
          <Art className="hero-art" />
          <div className="hero-copy">
            <p className="hero-kicker type-nano">
              <span className="live-dot" /> SMALL PARTS. ENDLESS POSSIBILITIES.
            </p>
            <h1 className="type-display">
              Interface parts,
              <br />
              ready to ship.
            </h1>
            <p className="type-intro">
              Accessible, themeable React components
              <br className="desktop-break" /> built for Next.js and Tailwind.
            </p>
            <Field />
          </div>
          <div className="stats">
            <span>
              <b className="type-lead">48</b> components
            </span>
            <i>·</i>
            <span>
              <b className="type-lead">100%</b> TypeScript
            </span>
            <i>·</i>
            <span>
              <b className="type-lead">0</b> runtime dependencies
            </span>
          </div>
          <span className="hero-note type-nano">
            BUILT TO FIT. MADE TO BE YOURS.
          </span>
        </section>
        <Rails>
          <Card id="components" className="catalog">
            <Reveal>
              <div className="section-heading">
                <Eyebrow>Components</Eyebrow>
                <h2 className="type-h2">
                  Everything your
                  <br />
                  product needs.
                </h2>
                <p className="type-intro">
                  Browse by category, copy the code, ship.
                </p>
                <div className="actions">
                  <ButtonLink href="#component-library">
                    Browse all <span aria-hidden="true">↗</span>
                  </ButtonLink>
                  <ButtonLink href="#docs" soft>
                    Read docs
                  </ButtonLink>
                </div>
              </div>
              <div className="ranked-grid">
                {categories.map((category) => (
                  <RankedList key={category.title} {...category} />
                ))}
              </div>
              <a className="text-link catalog-link" href="#component-library">
                View the full component library{" "}
                <span aria-hidden="true">↗</span>
              </a>
            </Reveal>
          </Card>
          {features.map((feature, i) => (
            <section
              id={feature.id}
              className={`feature feature-${i}`}
              key={feature.id}
            >
              <Reveal className="feature-copy">
                <Eyebrow>{feature.eyebrow}</Eyebrow>
                <h2 className="type-h2">{feature.title}</h2>
                <p className="type-body-lg">{feature.copy}</p>
                <ButtonLink href={`#guide-${feature.id}`}>
                  {feature.link} <span aria-hidden="true">↗</span>
                </ButtonLink>
                <span className="feature-number type-nano">
                  0{i + 1} / THE DETAILS MAKE THE DIFFERENCE
                </span>
              </Reveal>
              <div className="feature-media">
                <Art kind={i + 1} />
                <span className="art-caption type-nano">
                  AP UI / {feature.eyebrow.toUpperCase()} STUDY 00{i + 1}
                </span>
                {i === 0 && (
                  <div
                    className="swatches"
                    role="img"
                    aria-label="Palette preview"
                  >
                    {[
                      "#1e1c19",
                      "#3671a0",
                      "#5bafef",
                      "#d6cfbc",
                      "#f9f7f2",
                    ].map((color) => (
                      <span key={color} style={{ background: color }} />
                    ))}
                  </div>
                )}
                {i === 1 && (
                  <div className="motion-chip">
                    Built for a natural rhythm <span aria-hidden="true">↗</span>
                  </div>
                )}
                {i === 2 && (
                  <div className="keyboard">
                    <kbd>tab</kbd>
                    <kbd>⇧</kbd>
                    <kbd>↵</kbd>
                    <span className="type-nano">Everyone has a way in.</span>
                  </div>
                )}
              </div>
            </section>
          ))}
          <section className="paired" id="docs">
            <Reveal>
              <Eyebrow>Your code, your rules</Eyebrow>
              <h2 className="type-h2">
                Own the code.
                <br />
                Copy it into your repo.
              </h2>
              <ButtonLink href="#component-library" soft>
                Explore the components ↗
              </ButtonLink>
              <div className="code-window">
                <div className="window-bar">
                  <span>button.tsx</span>
                  <span>TSX</span>
                </div>
                <pre>
                  <code>
                    <span className="code-muted">
                      {"// A small beginning. All yours.\n\n"}
                    </span>
                    {
                      'export function Button({\n  children,\n  ...props\n}) {\n  return (\n    <button\n      className="button"\n      {...props}\n    >\n      {children}\n    </button>\n  );\n}'
                    }
                  </code>
                </pre>
                <div className="code-preview">
                  <a
                    className="button button-default button-default-size"
                    href="#start"
                  >
                    Your next big thing ↗
                  </a>
                </div>
              </div>
            </Reveal>
            <Reveal delay={100}>
              <Eyebrow>Meet your new shortcut</Eyebrow>
              <h2 className="type-h2">
                Add anything
                <br />
                from your terminal.
              </h2>
              <ButtonLink href="#start" soft>
                Get started ↗
              </ButtonLink>
              <div className="terminal">
                <div className="terminal-top">
                  <span>● ● ●</span>
                  <span>ap-ui — terminal</span>
                </div>
                <pre>
                  <code>
                    <span className="code-muted">
                      {"~/your-next-project\n\n"}
                    </span>
                    {"$ npx ap-ui add button\n\n"}
                    <span className="terminal-green">
                      {
                        "✓ Checking your project\n✓ Resolving design tokens\n✓ Adding button.tsx\n\n"
                      }
                    </span>
                    {"One less thing between\nyou and your next idea.\n\n$ "}
                    <span className="cursor">▍</span>
                  </code>
                </pre>
                <p className="type-nano">JUST THE PARTS YOU NEED.</p>
              </div>
            </Reveal>
          </section>
          <Card className="community" id="community">
            <Reveal className="community-grid">
              <div>
                <Eyebrow>Better, together</Eyebrow>
                <h2 className="type-h2">Community</h2>
                <p className="type-intro">
                  Join the people building with AP UI.
                </p>
                <a
                  className="text-link"
                  href="https://github.com/topics/react-components"
                >
                  Join the discussion ↗
                </a>
              </div>
              <div className="community-art">
                <div className="abstract-tile">
                  <span>
                    ap<span className="asterisk">✳</span>
                  </span>
                  <p className="type-nano">A PLACE FOR YOUR NEXT IDEA.</p>
                </div>
                <div className="abstract-tile tile-grid">
                  <span>↗</span>
                  <p className="type-nano">
                    BUILD
                    <br />
                    TOGETHER.
                  </p>
                </div>
              </div>
            </Reveal>
          </Card>
          <section className="latest" id="latest">
            <h2 className="type-h2">Latest</h2>
            <div>
              <article className="featured-post">
                <a
                  href="#post-1"
                  className="post-art"
                  aria-label="Less setup. More possibility. Read A smaller starting point"
                >
                  <span className="post-bracket">[</span>
                  <span className="post-art-label">
                    Less setup.
                    <br />
                    More possibility.
                  </span>
                  <span className="post-bracket">]</span>
                </a>
                <h3 className="type-h3">
                  <a href="#post-1">A smaller starting point.</a>
                </h3>
                <p className="type-body">
                  Introducing AP UI: familiar parts, thoughtful defaults, and
                  code you can call your own.
                </p>
                <p className="type-body">Nov 13, 2026 · 5 min</p>
              </article>
              {[
                [
                  "post-2",
                  "Designing a shared language",
                  "Nov 06, 2026 · 4 min",
                ],
                [
                  "post-3",
                  "The quiet craft of accessible interfaces",
                  "Oct 28, 2026 · 6 min",
                ],
              ].map(([id, title, date]) => (
                <a className="compact-post" href={`#${id}`} key={id}>
                  <div>
                    <h3 className="type-h3">{title}</h3>
                    <p className="type-body">{date}</p>
                  </div>
                  <span aria-hidden="true">↗</span>
                </a>
              ))}
              <a className="text-link" href="#posts">
                View all ↗
              </a>
            </div>
          </section>
          <Card id="start" className="final-cta">
            <Eyebrow>Make something good.</Eyebrow>
            <h2 className="type-display">Start building with AP UI.</h2>
            <p className="type-intro">
              Your next idea starts with a small part.
            </p>
            <Field command="npx ap-ui init" />
          </Card>
          <section id="component-library" className="reference-library">
            <details>
              <summary className="type-label">
                Component library & documentation <span>+</span>
              </summary>
              <div className="documentation-grid">
                {categories.map((category) => (
                  <div key={category.title}>
                    <h3 className="type-h3">{category.title}</h3>
                    {category.items.map(([name, count]) => (
                      <article
                        id={`component-${name.toLowerCase().replaceAll(" ", "-")}`}
                        key={name}
                      >
                        <h4 className="type-label">
                          {name}{" "}
                          <span className="type-nano">{count} variants</span>
                        </h4>
                        <code>
                          npx ap-ui add{" "}
                          {name.toLowerCase().replaceAll(" ", "-")}
                        </code>
                      </article>
                    ))}
                  </div>
                ))}
              </div>
            </details>
            <details id="templates">
              <summary className="type-label">
                Templates <span>+</span>
              </summary>
              <p className="type-body">
                Start with a Next.js App Router project, add the components you
                need, and compose your own dashboard, settings page, or
                marketing site.
              </p>
              <Field command="npx ap-ui init" />
            </details>
            {features.map((f) => (
              <details key={f.id} id={`guide-${f.id}`}>
                <summary className="type-label">
                  {f.eyebrow} guide <span>+</span>
                </summary>
                <p className="type-body">{f.copy}</p>
                <p className="type-body">
                  {f.id === "tokens"
                    ? "Define colors, spacing, and typography as CSS custom properties. Use semantic tokens for surfaces and text so themes stay consistent."
                    : f.id === "motion"
                      ? "Use short transitions for feedback and longer easing for entrances. Honor prefers-reduced-motion and pause animations outside the viewport."
                      : "Use native elements, meaningful labels, and a visible focus ring. Test each interaction with Tab, Shift+Tab, Enter, and a screen reader."}
                </p>
              </details>
            ))}
            <details id="posts">
              <summary className="type-label">
                From the journal <span>+</span>
              </summary>
              {[
                [
                  "A smaller starting point.",
                  "AP UI is a starting point for interfaces you own. Bring the components into your project, adjust the tokens, and build at your own pace.",
                ],
                [
                  "Designing a shared language",
                  "A palette and a type scale turn individual controls into a coherent interface. Start with a small set of semantic choices and reuse them.",
                ],
                [
                  "The quiet craft of accessible interfaces",
                  "Clear labels and predictable focus make an interface easier to use. Begin with semantic HTML, then test with a keyboard.",
                ],
              ].map(([title, copy], i) => (
                <article id={`post-${i + 1}`} key={title}>
                  <h3 className="type-h3">{title}</h3>
                  <p className="type-body">{copy}</p>
                </article>
              ))}
            </details>
          </section>
        </Rails>
      </main>
      <Footer />
      <StickyCta />
    </>
  );
}
function Footer() {
  const columns = [
    {
      title: "Product",
      links: [
        ["Components", "#components"],
        ["Templates", "#templates"],
        ["Changelog", "#latest"],
      ],
    },
    {
      title: "Resources",
      links: [
        ["Docs", "#docs"],
        ["Guides", "#guide-tokens"],
        ["Accessibility", "#guide-accessibility"],
      ],
    },
    {
      title: "Company",
      links: [
        ["About", "#community"],
        ["Contact", "mailto:hello@ap-ui.dev"],
        ["Privacy", "#privacy"],
      ],
    },
    {
      title: "Contact",
      links: [
        ["GitHub", "https://github.com/topics/react-components"],
        ["X", "https://x.com"],
        ["Email", "mailto:hello@ap-ui.dev"],
      ],
    },
  ];
  return (
    <footer id="footer" className="footer">
      <a className="wordmark footer-mark" href="#" aria-label="AP UI home">
        AP UI<span aria-hidden="true">®</span>
      </a>
      <div className="footer-columns">
        {columns.map((c) => (
          <div key={c.title}>
            <h2 className="type-label">{c.title}</h2>
            {c.links.map(([label, href]) => (
              <a key={label} href={href}>
                {label}
              </a>
            ))}
          </div>
        ))}
      </div>
      <details id="privacy">
        <summary className="type-nano">Privacy</summary>
        <p className="type-body">
          This demo does not collect form submissions. Install commands are
          copied locally to your clipboard when you choose Copy.
        </p>
      </details>
      <div className="footer-bottom type-body">
        <span>© {new Date().getFullYear()} AP UI</span>
        <span>Small parts. Considered details.</span>
        <a href="#">Back to top ↑</a>
      </div>
    </footer>
  );
}
