import type { CertificationLike } from "../../lib/data";

export default function CertCard({ c }: { c: CertificationLike }) {
  return (
    <div className="cert" style={{ flexDirection: "column", alignItems: "flex-start", gap: "0.35rem" }}>
      <div className="cert-head">
        <span className="name">{c.name}</span>
        {c.year && <span className="year" style={{ whiteSpace: "nowrap" }}>{c.year}</span>}
      </div>
      {c.issuedBy && (
        <span className="detail" style={{ color: "var(--muted)", fontSize: "0.85rem" }}>
          Issued by {c.issuedBy}
          {c.issuedOn ? ` · ${c.issuedOn}` : ""}
          {c.expiresOn ? ` · ${c.expiresOn === "Does not expire" ? c.expiresOn : `expires ${c.expiresOn}`}` : ""}
          {c.credentialId ? ` · Credential ID: ${c.credentialId}` : ""}
        </span>
      )}
      <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
        {c.verificationUrl && <a className="detail" href={c.verificationUrl} target="_blank" rel="noreferrer" style={{ fontSize: "0.85rem" }}>{c.verificationLabel ?? "View Certificate ↗"}</a>}
        {c.secondaryUrl && <a className="detail" href={c.secondaryUrl} target="_blank" rel="noreferrer" style={{ fontSize: "0.85rem" }}>{c.secondaryLabel ?? "View Credential ↗"}</a>}
        {c.hostedLink && <a className="detail" href={c.hostedLink} target="_blank" rel="noreferrer" style={{ fontSize: "0.85rem" }}>Hosted Certificate ↗</a>}
        {c.githubRepo && <a className="detail" href={c.githubRepo} target="_blank" rel="noreferrer" style={{ fontSize: "0.85rem" }}>{c.githubRepoLabel ?? "Course Repo & Challenges ↗"}</a>}
      </div>
      {c.description && <span className="detail" style={{ color: "var(--muted)", fontSize: "0.9rem", lineHeight: 1.6 }}>{c.description}</span>}
      {c.skills && <span className="detail" style={{ color: "var(--muted)", fontSize: "0.9rem", lineHeight: 1.6 }}><strong>Skills:</strong> {Array.isArray(c.skills) ? c.skills.join("; ") : c.skills}</span>}
    </div>
  );
}
