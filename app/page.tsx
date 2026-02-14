const links = [
  { label: "Email", href: "mailto:ryan@example.com" },
  { label: "LinkedIn", href: "https://www.linkedin.com" },
  { label: "X", href: "https://x.com" },
  { label: "GitHub", href: "https://github.com" },
];

export default function Home() {
  return (
    <main className="home">
      <section className="content">
        <h1 className="greeting">Hi,</h1>

        <p className="intro">
          I like to <span className="pill">read</span>, <span className="pill">write</span>, and{" "}
          <span className="pill">build</span>.
        </p>

        <p className="bio">
          I&apos;m Ryan. I build products, test growth ideas, and share what I learn while
          working with startups and teams I care about.
        </p>

        <div className="signature-block">
          <p className="signature">MSHF,</p>
          <p className="signature name">Ryan Bailey</p>
        </div>

        <nav aria-label="social links" className="links">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target={link.href.startsWith("http") ? "_blank" : undefined}
              rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
            >
              {link.label}
            </a>
          ))}
        </nav>
      </section>
    </main>
  );
}
