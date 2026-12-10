export default function PublicationCard({ p }: { p: { title: string; venue: string; authors?: string; year?: string; url: string; urlLabel?: string } }) {
  return (
    <div className="cert" style={{ flexDirection: "column", alignItems: "flex-start", gap: "0.25rem" }}>
      <span className="name" style={{ fontWeight: 600 }}>{p.title}</span>
      <span className="detail" style={{ color: "var(--muted)", fontSize: "0.9rem" }}>
        {p.venue}{p.year ? ` · ${p.year}` : ""}
      </span>
      {p.authors && <span className="detail" style={{ color: "var(--muted)", fontSize: "0.85rem" }}>{p.authors}</span>}
      <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", marginTop: "0.15rem" }}>
        <a className="detail" href={p.url} target="_blank" rel="noreferrer" style={{ fontSize: "0.85rem" }}>{p.urlLabel ?? "View ↗"}</a>
      </div>
    </div>
  );
}
