import { HERO_BADGES } from "../data/siteData.js";
import ProfileImage from "../assets/me.png";
export default function Hero({ onNavigate }) {
  return (
    <section
      id="home"
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        padding: "120px 40px 60px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: "10%",
          right: "-5%",
          width: "600px",
          height: "600px",
          background: "radial-gradient(circle, rgba(255,107,53,0.15) 0%, transparent 70%)",
          borderRadius: "50%",
          pointerEvents: "none",
          filter: "blur(40px)",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: "5%",
          left: "-10%",
          width: "400px",
          height: "400px",
          background: "radial-gradient(circle, rgba(0,194,203,0.12) 0%, transparent 70%)",
          borderRadius: "50%",
          pointerEvents: "none",
          filter: "blur(40px)",
        }}
      />

      <div
        className="hero-grid"
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "80px",
          alignItems: "center",
          width: "100%",
          position: "relative",
          zIndex: 1,
        }}
      >
        <div>
          <div className="hero-animate" style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "24px" }}>
            <span
              className="dot-pulse"
              style={{
                width: "10px",
                height: "10px",
                background: "linear-gradient(135deg, #22C55E, #10B981)",
                borderRadius: "50%",
                display: "inline-block",
                boxShadow: "0 0 12px rgba(34, 197, 94, 0.6)",
              }}
            />
            <span
              style={{
                fontSize: "0.75rem",
                color: "#22C55E",
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                fontWeight: 600,
              }}
            >
              Available for work
            </span>
          </div>

          <h1
            className="hero-animate-2"
            style={{
              fontFamily: "'Syne', sans-serif",
              fontWeight: 800,
              fontSize: "clamp(2.8rem, 6vw, 4.2rem)",
              lineHeight: 1.05,
              letterSpacing: "-0.02em",
              marginBottom: "28px",
              background: "linear-gradient(135deg, #fff 0%, #E5E7EB 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            Building
            <br />
            <span style={{ background: "linear-gradient(135deg, #FF6B35, #FF9F1C)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
              digital
            </span>
            <br />
            experiences.
          </h1>

          <p
            className="hero-animate-3"
            style={{
              color: "#AAA",
              fontSize: "1.05rem",
              lineHeight: 1.8,
              maxWidth: "450px",
              marginBottom: "42px",
              fontWeight: 400,
            }}
          >
            "A passionate IT developer crafting highly functional, accessible, and visually striking digital experiences. Finishing my degree in Information Technology."
          </p>

          <div className="hero-animate-4" style={{ display: "flex", gap: "16px", flexWrap: "wrap" }}>
            <button className="cta-btn" onClick={() => onNavigate("Portfolio")}>
              View Projects
            </button>
            <button className="outline-btn" onClick={() => onNavigate("About")}>
              About Me
            </button>
          </div>
        </div>

        <div style={{ display: "flex", justifyContent: "center", alignItems: "center" }}>
          <div style={{ position: "relative" }}>
            <img
              src={ProfileImage}
              alt="Profile"
              style={{
                width: "300px",
                height: "300px",
                borderRadius: "50%",
                objectFit: "cover",
                border: "2px solid rgba(255,107,53,0.4)",
              }}
            />
            {HERO_BADGES.map((badge) => (
              <div
                key={badge.label}
                style={{
                  position: "absolute",
                  ...badge,
                  background: "rgba(255,255,255,0.06)",
                  backdropFilter: "blur(8px)",
                  border: "1px solid rgba(255,255,255,0.1)",
                  borderRadius: "20px",
                  padding: "6px 14px",
                  fontSize: "0.75rem",
                  fontWeight: 600,
                  color: badge.color,
                  whiteSpace: "nowrap",
                }}
              >
                {badge.label}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
