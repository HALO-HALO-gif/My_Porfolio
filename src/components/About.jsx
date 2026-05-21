import { EXPERIENCE } from "../data/siteData.js";

export default function About() {
  return (
    <section id="about" style={{ padding: "120px 40px", borderTop: "1px solid rgba(255,255,255,0.05)", position: "relative" }}>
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
            About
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
            Hi, I'm John Carlo Bravo!
          </h2>
        </div>

        <div className="about-grid" style={{ display: "grid", gridTemplateColumns: "1fr", gap: "100px" }}>
          <div>
            <p style={{ color: "#BBB", lineHeight: 1.9, marginBottom: "24px", fontSize: "1.05rem" }}>
              I am a passionate Information Technology student at STI College San Jose del Monte, currently residing in San Jose del Monte, Bulacan. As an aspiring software engineer and developer, I love bridging the gap between complex backend logic and intuitive user experiences.
            </p>
            <p style={{ color: "#AAA", lineHeight: 1.9, marginBottom: "48px", fontSize: "1rem" }}>
              I specialize in building functional, cross-platform applications, diving into IoT integrations, and streamlining management workflows. Whether it's coding a desktop application, designing a database, or architecting a mobile platform, I thrive on turning real-world problems into clean, efficient digital solutions.
            </p>

            <h3
              style={{
                fontFamily: "'Syne', sans-serif",
                fontWeight: 700,
                fontSize: "1.1rem",
                marginBottom: "32px",
                color: "#E5E7EB",
                letterSpacing: "0.05em",
                textTransform: "uppercase",
              }}
            >
              Experience
            </h3>
            {EXPERIENCE.map((exp, index) => (
              <div
                key={index}
                className="exp-item"
                style={{
                  display: "flex",
                  gap: "24px",
                  marginBottom: "28px",
                  padding: "24px",
                  borderRadius: "10px",
                  background: "rgba(255,255,255,0.02)",
                  border: "1px solid rgba(255,255,255,0.05)",
                  transition: "all 0.3s",
                  position: "relative",
                  zIndex: 1,
                }}
              >
                <div>
                  <div
                    className="exp-dot"
                    style={{
                      flexShrink: 0,
                      width: "12px",
                      height: "12px",
                      borderRadius: "50%",
                      background: "linear-gradient(135deg, #FF6B35, #FF9F1C)",
                      marginTop: "6px",
                      boxShadow: "0 0 16px rgba(255,107,53,0.6)",
                      animation: "pulse-glow 2s infinite",
                    }}
                  />
                  {index < EXPERIENCE.length - 1 && (
                    <div
                      style={{
                        width: "1px",
                        height: "calc(100% + 24px)",
                        background: "linear-gradient(180deg, rgba(255,107,53,0.4), transparent)",
                        margin: "10px auto 0",
                      }}
                    />
                  )}
                </div>
                <div style={{ width: "100%" }}>
                  <h4 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: "1rem", color: "#fff" }}>
                    {exp.role}
                  </h4>
                  <p style={{ color: "#FF6B35", fontSize: "0.85rem", margin: "6px 0 4px", fontWeight: 500 }}>
                    {exp.project}
                  </p>
                  <p style={{ color: "#666", fontSize: "0.8rem", marginBottom: "10px", letterSpacing: "0.05em" }}>
                    {exp.period}
                  </p>
                  <p style={{ color: "#AAA", fontSize: "0.9rem", lineHeight: 1.7 }}>{exp.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
