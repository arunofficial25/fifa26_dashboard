"use client";
import { usePathname } from "next/navigation";

const LINKS = [
  { href: "/", label: "Dashboard" },
  { href: "/about", label: "Overview" },
  { href: "/model", label: "Model" },
  { href: "/history", label: "Track Record" },
  { href: "/eda", label: "Data & EDA" },
];

export default function Nav() {
  const pathname = usePathname();

  return (
    <nav style={{ borderBottom: "1px solid var(--border)", background: "var(--bg)" }}>
      <div
        className="container"
        style={{
          display: "flex",
          alignItems: "center",
          gap: "24px",
          padding: "16px 20px",
          overflowX: "auto",
        }}
      >
        <span className="display" style={{ fontSize: "16px", whiteSpace: "nowrap" }}>
          🏆 WC2026
        </span>
        <div style={{ display: "flex", gap: "20px" }}>
          {LINKS.map((link) => {
            const isActive = pathname === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                className="mono"
                style={{
                  fontSize: "13px",
                  whiteSpace: "nowrap",
                  color: isActive ? "var(--accent-live)" : "var(--text-muted)",
                  borderBottom: isActive ? "2px solid var(--accent-live)" : "2px solid transparent",
                  paddingBottom: "4px",
                }}
              >
                {link.label}
              </a>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
