import { profile, summary, provenSkills, upskillingSkills, experience, projects, certifications, trainings, education, openSource } from "../../lib/data";

export const dynamic = "force-static";

export function GET() {
  const lines: object[] = [
    { type: "hero", name: profile.name, title: profile.title, tagline: profile.tagline, location: profile.location, email: profile.email, github: profile.github, website: profile.website, linkedin: profile.linkedin },
    { type: "intro", summary },
    ...projects.map(p => ({ type: "project", name: p.name, status: p.status, description: p.description, stack: p.stack, github: p.github })),
    { type: "proven-skills", groups: provenSkills.map(g => ({ group: g.group, items: g.items })) },
    { type: "upskilling-skills", groups: upskillingSkills.map(g => ({ group: g.group, items: g.items })) },
    ...experience.map(e => ({ type: "experience", role: e.role, company: e.company, period: e.period, location: e.location, highlights: e.highlights, stack: e.stack })),
    ...openSource.map(o => ({ type: "open-source", name: o.name, year: o.year, description: o.description, github: o.github })),
    ...certifications.map(c => ({ type: "certification", name: c.name, year: c.year, issuedBy: c.issuedBy || null, issuedOn: c.issuedOn || null, expiresOn: c.expiresOn || null, verificationUrl: c.verificationUrl || null, verificationLabel: c.verificationLabel || null, secondaryUrl: c.secondaryUrl || null, secondaryLabel: c.secondaryLabel || null, credentialId: c.credentialId || null, hostedLink: c.hostedLink || null, githubRepo: c.githubRepo || null, githubRepoLabel: c.githubRepoLabel || null, description: c.description || null, skills: c.skills || null })),
    ...trainings.map(c => ({ type: "training", name: c.name, year: c.year, issuedBy: c.issuedBy || null, issuedOn: c.issuedOn || null, expiresOn: c.expiresOn || null, verificationUrl: c.verificationUrl || null, verificationLabel: c.verificationLabel || null, secondaryUrl: c.secondaryUrl || null, secondaryLabel: c.secondaryLabel || null, credentialId: c.credentialId || null, hostedLink: c.hostedLink || null, githubRepo: c.githubRepo || null, githubRepoLabel: c.githubRepoLabel || null, description: c.description || null, skills: c.skills || null })),
    ...education.map(e => ({ type: "education", degree: e.degree, school: e.school, period: e.period, detail: e.detail })),
    { type: "contact", email: profile.email, website: profile.website, github: profile.github, linkedin: profile.linkedin },
  ];
  const body = lines.map(l => JSON.stringify(l)).join("\n") + "\n";
  return new Response(body, {
    headers: {
      "Content-Type": "application/x-ndjson; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
    },
  });
}
