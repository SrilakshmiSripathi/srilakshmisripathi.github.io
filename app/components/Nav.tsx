"use client";

import { useEffect, useState } from "react";

const links = [
  { href: "#about", label: "Intro" },
  { href: "#projects", label: "Projects" },
  { href: "#publications", label: "Publications" },
  { href: "#skills", label: "Skills" },
  { href: "#experience", label: "Experience" },
  { href: "#certifications", label: "Certifications" },
  { href: "#training", label: "Training" },
  { href: "#education", label: "Education" },
  { href: "#contact", label: "Contact" },
];

export default function Nav() {
  const [active, setActive] = useState("");

  useEffect(() => {
    const sections = links
      .map(l => document.querySelector(l.href))
      .filter((s): s is Element => s !== null);
    const observer = new IntersectionObserver(
      entries => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActive(`#${entry.target.id}`);
          }
        }
      },
      { rootMargin: "-30% 0px -60% 0px" }
    );
    sections.forEach(s => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="nav-wrap">
      <nav className="main">
        {links.map(l => (
          <a
            key={l.href}
            href={l.href}
            className={active === l.href ? "active" : undefined}
            aria-current={active === l.href ? "true" : undefined}
          >
            {l.label}
          </a>
        ))}
      </nav>
      <div className="nav-fade" aria-hidden="true" />
    </div>
  );
}
