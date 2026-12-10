import { Fragment } from "react";
import { profile, proofStats, summary, experience, projects, certifications, trainings, education, openSource, publications, provenSkills, upskillingSkills } from "../lib/data";
import Expandable from "./components/Expandable";
import Nav from "./components/Nav";
import CertCard from "./components/CertCard";
import PublicationCard from "./components/PublicationCard";
import GoToTop from "./components/GoToTop";

export default function Home() {
  return (
    <>
      <a href="#main" className="skip-link">Skip to main content</a>
      <header className="topbar">
        <div className="container">
          <div className="logo">Srilakshmi<span>.</span></div>
          <Nav />
        </div>
      </header>

      <main className="container" id="main">
        <section className="hero" id="top">
              <div className="eyebrow">{profile.location}</div>
              <h1>{profile.name}</h1>
              <p className="tag">{profile.tagline}</p>
              <span className="status-chip" role="status">● Looking for AI infrastructure &amp; platform engineering roles — Jan 2027</span>
              <div className="cta">
            <a className="btn primary" href={profile.website} target="_blank" rel="noreferrer">Website</a>
            <a className="btn ghost" href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
            <a className="btn ghost" href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
            <a className="btn ghost" href={profile.blog} target="_blank" rel="noreferrer">Blog</a>
            <a className="btn ghost" href={`mailto:${profile.email}`}>Email</a>
              <a className="btn ghost" href="/resume" download>Resume</a>
              </div>
              <a href="#projects" className="scroll-cue" aria-label="Scroll to projects">↓ Explore projects</a>
        </section>

        <section id="about">
          <h2>Intro</h2>
          <div className="grid grid-2">
            <div>
              <ul className="list-check" style={{ padding: 0, margin: 0 }}>
                {summary.map((s, i) => <li key={i}>{s}</li>)}
              </ul>
            </div>
            <div className="card now">
              <div className="eyebrow" style={{ marginBottom: "0.5rem" }}>Now</div>
              <p style={{ margin: 0, color: "var(--muted)" }}>
                Learning Kubernetes, Ansible and Terraform (CKA in progress) · designing
                HelixScale for GPU-accelerated protein structure prediction · re-entering
                the job market January 2027.
              </p>
            </div>
          </div>
          <div className="proof-strip" aria-label="Shipped work">
            {proofStats.map((s, i) => (
              <div key={i} className="proof-stat">
                <strong>{s.label}</strong>
                <span>{s.caption}</span>
              </div>
            ))}
          </div>
        </section>

        <section id="projects">
          <h2>Featured Projects</h2>
          <div className="grid grid-2">
            {projects.map((p, i) => (
              <article key={i} className={`card project${p.featured ? " featured" : ""}`}>
                {p.featured && <div className="eyebrow" style={{ marginBottom: "0.35rem" }}>Featured project</div>}
                <div className="status">{p.status}</div>
                <span className={`state-badge state-${p.state ?? "design"}`}>{p.state === "shipped" ? "✅ Shipped" : "🔧 Design stage — not deployed"}</span>
                <h3>{p.name}</h3>
                <p>{p.description}</p>
                <div className="stack">{p.stack.map((s, j) => <span key={j} className="badge">{s}</span>)}</div>
                <a href={p.github} target="_blank" rel="noreferrer" style={{ display: "inline-block", marginTop: "0.75rem", fontSize: "0.85rem" }}>View {p.name} on GitHub →</a>
              </article>
            ))}
          </div>
        </section>

        <section id="publications">
          <h2>Publications</h2>
          <div className="exp">
            {publications.map((p, i) => (
              <div key={i} className="card"><PublicationCard p={p} /></div>
            ))}
          </div>
        </section>

        <section id="skills">
          <h2>Skills &amp; Tech Stack</h2>
          <p style={{ color: "var(--muted)", marginTop: 0 }}>Depth in production, and the upskilling I’m building toward right now — grouped so each area reads as a hiring signal.</p>

          <div style={{ fontSize: "0.82rem", textTransform: "uppercase", letterSpacing: "0.12em", color: "var(--accent)", marginBottom: "0.5rem" }}>Proven in production</div>
          <div className="skills-grid">
            {provenSkills.map((g, i) => (
              <div key={i} className="skills-group">
                <div className="skills-group-title">{g.group.replace(/\s*\(production\)/, "")}</div>
                <div className="chips">{g.items.map((it, j) => <span key={j} className="chip">{it}</span>)}</div>
              </div>
            ))}
          </div>

          <div style={{ fontSize: "0.82rem", textTransform: "uppercase", letterSpacing: "0.12em", color: "var(--accent)", margin: "1rem 0 0.5rem" }}>Upskilling — in progress</div>
          <div className="skills-grid">
            {upskillingSkills.map((g, i) => (
              <div key={i} className="skills-group skills-group-up">
                <div className="skills-group-title">{g.group.replace(/\s*\(in progress\)/, "")}</div>
                <div className="chips">{g.items.map((it, j) => <span key={j} className="chip chip-up">{it}</span>)}</div>
                {g.evidence && <div className="skills-evidence">{g.evidence}</div>}
              </div>
            ))}
          </div>
        </section>

        <section id="experience">
          <h2>Experience &amp; Open Source</h2>
          <div className="exp">
            {experience.map((e, i) => (
              <Fragment key={i}>
                <article className="card">
                  <h3>{e.role}</h3>
                  <div className="company">
                    {e.url ? <a href={e.url} target="_blank" rel="noreferrer">{e.company}</a> : e.company}
                  </div>
                  <div className="meta">{e.period} · {e.location}</div>
                  {e.highlights.length > 0 && <Expandable full={e.highlights} limit={2} />}
                  {e.stack && <div className="stack">{e.stack}</div>}
                </article>
                {i === 0 && openSource.length > 0 && openSource.map((o, j) => (
                  <div key={j} className="card">
                    <h3 style={{ margin: "0 0 0.15rem" }}>{o.name}</h3>
                    <div className="company" style={{ fontSize: "0.92rem" }}>Open Source · {o.year}</div>
                    <p style={{ color: "var(--muted)", fontSize: "0.92rem", margin: "0.5rem 0" }}>{o.description}</p>
                    <a href={o.github} target="_blank" rel="noreferrer" style={{ display: "inline-block", marginTop: "0.5rem", fontSize: "0.85rem" }}>View {o.name} on GitHub →</a>
                  </div>
                ))}
              </Fragment>
            ))}
          </div>
        </section>

        <section id="certifications">
          <h2>Certifications</h2>
          <div className="exp">
            {certifications.map((c, i) => (
              <div key={i} className="card"><CertCard c={c} /></div>
            ))}
          </div>
        </section>

        <section id="training">
          <h2>Training &amp; Workshops</h2>
          <div className="exp">
            {trainings.map((c, i) => (
              <div key={i} className="card"><CertCard c={c} /></div>
            ))}
          </div>
        </section>

        <section id="education">
          <h2>Education</h2>
          <div className="grid grid-2">
            {education.map((e, i) => (
              <div key={i} className="card">
                <h3 style={{ margin: "0 0 0.25rem" }}>{e.degree}</h3>
                <div className="company">{e.school}</div>
                {e.period && <div className="meta" style={{ color: "var(--muted)", fontSize: "0.85rem" }}>{e.period}</div>}
                {e.detail && <p style={{ color: "var(--muted)", fontSize: "0.9rem" }}>{e.detail}</p>}
              </div>
            ))}
          </div>
        </section>

        <section id="contact" className="contact-section">
          <h2>Get in touch</h2>
          <div className="card" style={{ textAlign: "center" }}>
            <p style={{ color: "var(--muted)", textAlign: "center", marginTop: 0 }}>Open to Kubernetes / Platform / MLOps / SRE / AI infrastructure and HPC roles in Indianapolis & US-remote.</p>
            <div className="cta" style={{ justifyContent: "center" }}>
              <a className="btn primary" href={profile.website} target="_blank" rel="noreferrer">{profile.website.replace("https://", "")}</a>
              <a className="btn ghost" href={`mailto:${profile.email}`}>{profile.email}</a>
              <a className="btn ghost" href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
              <a className="btn ghost" href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
              <a className="btn ghost" href={profile.blog} target="_blank" rel="noreferrer">Blog</a>
              <a className="btn ghost" href="/resume" download>Download resume</a>
            </div>
          </div>
        </section>
      </main>

      <GoToTop />

      <footer>
        <div className="footer-inner">
          <span>© 2026 {profile.name} · {profile.location}</span>
          <nav className="footer-nav" aria-label="Footer">
            <a href="/sitemap.xml">Sitemap</a>
            <a href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
            <a href={profile.blog} target="_blank" rel="noreferrer">Blog</a>
          </nav>
        </div>
      </footer>
    </>
  );
}
