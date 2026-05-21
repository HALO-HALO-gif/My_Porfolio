import { CONTACT_DETAILS } from "../data/siteData.js";

export default function Contact({ formData, onChange, onSubmit, sent }) {
  return (
    <section id="contact" style={{ padding: "120px 40px 140px", borderTop: "1px solid rgba(255,255,255,0.05)", position: "relative" }}>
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
            Contact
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
            Let's Work Together
          </h2>
        </div>

        <div className="contact-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "100px" }}>
          <div>
            <p style={{ color: "#AAA", lineHeight: 1.9, marginBottom: "48px", fontSize: "1.05rem" }}>
              I'm currently open to freelance opportunities, internships, and full-time roles. Whether you have a project in mind or just want to say hello, feel free to reach out!
            </p>
            {CONTACT_DETAILS.map((item, idx) => (
              <div
                key={item.label}
                style={{
                  display: "flex",
                  gap: "18px",
                  alignItems: "flex-start",
                  marginBottom: "28px",
                  animation: `fadeUpSoft 0.6s ease ${0.1 * idx}s both`,
                }}
              >
                <div
                  style={{
                    width: "48px",
                    height: "48px",
                    background: "linear-gradient(135deg, rgba(255,107,53,0.15), rgba(255,107,53,0.05))",
                    border: "2px solid rgba(255,107,53,0.2)",
                    borderRadius: "10px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "1.3rem",
                    flexShrink: 0,
                    transition: "all 0.3s",
                  }}
                  onMouseOver={(e) => {
                    e.currentTarget.style.background = "linear-gradient(135deg, rgba(255,107,53,0.25), rgba(255,107,53,0.1))";
                    e.currentTarget.style.borderColor = "rgba(255,107,53,0.4)";
                  }}
                  onMouseOut={(e) => {
                    e.currentTarget.style.background = "linear-gradient(135deg, rgba(255,107,53,0.15), rgba(255,107,53,0.05))";
                    e.currentTarget.style.borderColor = "rgba(255,107,53,0.2)";
                  }}
                >
                  {item.icon}
                </div>
                <div>
                  <div style={{ fontSize: "0.75rem", color: "#666", textTransform: "uppercase", letterSpacing: "0.1em", fontWeight: 600, marginBottom: "6px" }}>
                    {item.label}
                  </div>
                  <div style={{ fontSize: "1rem", color: "#E5E7EB", fontWeight: 500 }}>
                    {item.value}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div>
            <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              <input
                className="input-field"
                placeholder="Your Name"
                value={formData.name}
                onChange={(event) => onChange({ ...formData, name: event.target.value })}
                style={{
                  animation: "fadeUpSoft 0.6s ease 0.1s both",
                }}
              />
              <input
                className="input-field"
                type="email"
                placeholder="Email Address"
                value={formData.email}
                onChange={(event) => onChange({ ...formData, email: event.target.value })}
                style={{
                  animation: "fadeUpSoft 0.6s ease 0.2s both",
                }}
              />
              <textarea
                className="input-field"
                placeholder="Your message..."
                rows={5}
                style={{
                  resize: "vertical",
                  fontFamily: "'DM Sans', sans-serif",
                  animation: "fadeUpSoft 0.6s ease 0.3s both",
                }}
                value={formData.message}
                onChange={(event) => onChange({ ...formData, message: event.target.value })}
              />
              <button
                className="cta-btn"
                onClick={onSubmit}
                style={{
                  alignSelf: "flex-start",
                  marginTop: "8px",
                  animation: "fadeUpSoft 0.6s ease 0.4s both",
                  background: sent ? "linear-gradient(135deg, #10B981, #059669)" : "linear-gradient(135deg, #FF6B35, #FF9F1C)",
                  transition: "all 0.3s",
                }}
              >
                {sent ? "✓ Message Sent!" : "Send Message →"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
