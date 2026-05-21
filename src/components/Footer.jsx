import { FOOTER_LINKS, SITE_NAME } from "../data/siteData.js";

export default function Footer() {
  return (
    <footer
      style={{
        borderTop: "1px solid rgba(255,255,255,0.08)",
        padding: "48px 40px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        flexWrap: "wrap",
        gap: "24px",
        background: "linear-gradient(135deg, rgba(10,10,15,0.5), rgba(15,26,46,0.3))",
        backdropFilter: "blur(10px)",
      }}
    >
      <div
        style={{
          fontFamily: "'Syne', sans-serif",
          fontWeight: 800,
          fontSize: "1.1rem",
          background: "linear-gradient(135deg, #FF6B35, #FF9F1C)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          backgroundClip: "text",
        }}
      >
        {"<"}{SITE_NAME}{"/>"}
      </div>
      <p style={{ color: "#666", fontSize: "0.85rem", fontWeight: 500 }}>
        Built with <span style={{ color: "#FF6B35" }}>React.js</span> · Hosted on Vercel · © {new Date().getFullYear()}
      </p>
      <div style={{ display: "flex", gap: "28px" }}>
        {FOOTER_LINKS.map((link) => (
          <a
            key={link}
            href="#"
            style={{
              color: "#666",
              fontSize: "0.85rem",
              textDecoration: "none",
              transition: "all 0.3s",
              fontWeight: 500,
              position: "relative",
            }}
            onMouseOver={(event) => {
              event.target.style.color = "#FF6B35";
              event.target.style.transform = "translateY(-2px)";
            }}
            onMouseOut={(event) => {
              event.target.style.color = "#666";
              event.target.style.transform = "translateY(0)";
            }}
          >
            {link}
          </a>
        ))}
      </div>
    </footer>
  );
}
