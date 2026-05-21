import { PROJECTS } from "../data/siteData.js";

const PROJECT_ICONS = ["🛒", "✅", "🌤", "📁"];

export default function PortfolioSection() {
  return (
    <section id="portfolio" style={{ padding: "120px 40px", borderTop: "1px solid rgba(255,255,255,0.05)", position: "relative" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto", position: "relative", zIndex: 1 }}>
        <div style={{ marginBottom: "70px" }}>
          <p
            style={{
              background: "linear-gradient(135deg, #FF6B35, #00C2CB)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
              fontSize: "0.8rem",
              letterSpacing: "0.15em",
              textTransform: "uppercase",
              marginBottom: "16px",
              fontWeight: 600,
            }}
          >
            Work
          </p>
          <h2
            style={{
              fontFamily: "'Syne', sans-serif",
              fontWeight: 800,
              fontSize: "clamp(2rem, 4vw, 3rem)",
              letterSpacing: "-0.02em",
              background: "linear-gradient(135deg, #fff 0%, #E5E7EB 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            Selected Projects
          </h2>
        </div>

        <div className="projects-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "28px" }}>
          {PROJECTS.map((project, index) => (
            <div
              key={index}
              className="project-card"
              style={{
                "--card-color": project.color,
                background: "rgba(255,255,255,0.02)",
                border: "1px solid rgba(255,255,255,0.08)",
                borderRadius: "12px",
                padding: "36px",
                transition: "all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)",
                cursor: "pointer",
                position: "relative",
                overflow: "hidden",
                backdropFilter: "blur(10px)",
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "20px", position: "relative", zIndex: 2 }}>
                <div
                  style={{
                    width: "48px",
                    height: "48px",
                    borderRadius: "10px",
                    background: `linear-gradient(135deg, ${project.color}30, ${project.color}10)`,
                    border: `2px solid ${project.color}40`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "1.3rem",
                    transition: "all 0.3s",
                  }}
                >
                  {PROJECT_ICONS[index]}
                </div>
                <span style={{ fontSize: "0.75rem", color: "#666", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase" }}>
                  {project.year}
                </span>
              </div>

              <h3
                style={{
                  fontFamily: "'Syne', sans-serif",
                  fontWeight: 700,
                  fontSize: "1.3rem",
                  marginBottom: "12px",
                  lineHeight: 1.2,
                  position: "relative",
                  zIndex: 2,
                }}
              >
                {project.title}
              </h3>
              <p style={{ color: "#AAA", fontSize: "0.95rem", lineHeight: 1.7, marginBottom: "24px", position: "relative", zIndex: 2 }}>
                {project.desc}
              </p>

              <div style={{ display: "flex", gap: "10px", flexWrap: "wrap", marginBottom: "28px", position: "relative", zIndex: 2 }}>
                {project.tech.map((tech) => (
                  <span
                    key={tech}
                    style={{
                      background: `${project.color}15`,
                      border: `1px solid ${project.color}35`,
                      color: project.color,
                      fontSize: "0.75rem",
                      padding: "6px 12px",
                      borderRadius: "24px",
                      fontWeight: 500,
                      transition: "all 0.2s",
                    }}
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div style={{ marginTop: "24px", display: "flex", gap: "20px", position: "relative", zIndex: 2 }}>
                {[
                  { label: "GitHub", href: "#" },
                  { label: "Live Demo", href: "#" },
                ].map((action) => (
                  <a
                    key={action.label}
                    href={action.href}
                    style={{
                      color: "#AAA",
                      fontSize: "0.9rem",
                      textDecoration: "none",
                      display: "flex",
                      alignItems: "center",
                      gap: "6px",
                      transition: "all 0.3s",
                      fontWeight: 500,
                      padding: "6px 0",
                      borderBottom: "1px solid transparent",
                    }}
                    onMouseOver={(event) => {
                      event.target.style.color = project.color;
                      event.target.style.borderBottomColor = project.color;
                    }}
                    onMouseOut={(event) => {
                      event.target.style.color = "#AAA";
                      event.target.style.borderBottomColor = "transparent";
                    }}
                  >
                    {action.label} ↗
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
