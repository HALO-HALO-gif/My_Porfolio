import { NAV_LINKS, SITE_NAME } from "../data/siteData.js";

export default function Navbar({ active, onNavigate }) {
  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        background: "linear-gradient(135deg, rgba(10,10,15,0.9), rgba(26,10,31,0.9))",
        backdropFilter: "blur(20px)",
        borderBottom: "1px solid rgba(255,107,53,0.1)",
        padding: "0 40px",
        height: "70px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        boxShadow: "0 10px 40px rgba(0,0,0,0.3)",
      }}
    >
      <div
        style={{
          fontFamily: "'Syne', sans-serif",
          fontWeight: 800,
          fontSize: "1.3rem",
          letterSpacing: "-0.02em",
          background: "linear-gradient(135deg, #FF6B35, #FF9F1C)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          backgroundClip: "text",
          cursor: "pointer",
          transition: "transform 0.3s",
        }}
        onMouseOver={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
        onMouseOut={(e) => (e.currentTarget.style.transform = "scale(1)")}
      >
        {"<"}{SITE_NAME}{"/>"}
      </div>

      <div style={{ display: "flex", gap: "42px" }}>
        {NAV_LINKS.map((link) => (
          <button
            key={link}
            className={`nav-link ${active === link ? "active" : ""}`}
            onClick={() => onNavigate(link)}
          >
            {link}
          </button>
        ))}
      </div>

      <button
        className="cta-btn"
        style={{
          padding: "10px 24px",
          fontSize: "0.85rem",
          fontWeight: 600,
          letterSpacing: "0.05em",
        }}
        onClick={() => onNavigate("Contact")}
      >
        Hire Me
      </button>
    </nav>
  );
}
