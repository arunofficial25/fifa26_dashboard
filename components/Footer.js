export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer
      style={{
        borderTop: "1px solid var(--border)",
        marginTop: "40px",
        padding: "28px 0",
      }}
    >
      <div
        className="container"
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "12px",
        }}
      >
        <div style={{ display: "flex", gap: "18px", flexWrap: "wrap" }}>
          <a
            href="https://arunofficial25.vercel.app"
            target="_blank"
            rel="noopener noreferrer"
            style={{ fontSize: "13px", color: "var(--text-muted)" }}
          >
            Portfolio
          </a>
          <a
            href="https://github.com/arunofficial25"
            target="_blank"
            rel="noopener noreferrer"
            style={{ fontSize: "13px", color: "var(--text-muted)" }}
          >
            GitHub
          </a>
          <a
            href="https://linkedin.com/in/arunofficial25"
            target="_blank"
            rel="noopener noreferrer"
            style={{ fontSize: "13px", color: "var(--text-muted)" }}
          >
            LinkedIn
          </a>
        </div>
        <span className="mono" style={{ fontSize: "12px", color: "var(--text-muted)" }}>
          © {year} Arun ❤️ Built with a Random Forest model & Next.js.
        </span>
      </div>
    </footer>
  );
}