import { useState } from "react";
import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import About from "./components/About.jsx";
import PortfolioSection from "./components/PortfolioSection.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";
import useScrollSpy from "./hooks/useScrollSpy.js";

export default function App() {
  const active = useScrollSpy();
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const scrollTo = (id) => {
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: "smooth" });
  };

  const handleSend = () => {
    if (!formData.name || !formData.email || !formData.message) return;
    setSent(true);
    setTimeout(() => setSent(false), 3000);
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <div style={{ background: "linear-gradient(135deg, #0A0A0F 0%, #1A0A1F 50%, #0F1A2E 100%)", color: "#fff", fontFamily: "'DM Sans', sans-serif", overflowX: "hidden" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;700;800&family=DM+Sans:wght@300;400;500;600&display=swap');

        * { box-sizing: border-box; margin: 0; padding: 0; }
        
        ::-webkit-scrollbar { width: 8px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: linear-gradient(180deg, #FF6B35, #00C2CB); border-radius: 4px; }
        ::-webkit-scrollbar-thumb:hover { background: linear-gradient(180deg, #FF9F1C, #00E5D5); }

        html { scroll-behavior: smooth; }

        body { background: linear-gradient(135deg, #0A0A0F 0%, #1A0A1F 50%, #0F1A2E 100%); }

        section { position: relative; }
        section::before {
          content: ''; position: absolute; top: 0; left: 0; right: 0; bottom: 0;
          background: radial-gradient(circle at 20% 50%, rgba(255,107,53,0.05) 0%, transparent 50%),
                      radial-gradient(circle at 80% 80%, rgba(0,194,203,0.05) 0%, transparent 50%);
          pointer-events: none;
        }

        .nav-link {
          background: none; border: none; color: #AAA; cursor: pointer;
          font-family: 'DM Sans', sans-serif; font-size: 0.85rem; letter-spacing: 0.1em;
          text-transform: uppercase; padding: 8px 0; transition: all 0.3s;
          position: relative; font-weight: 500;
        }
        .nav-link::after {
          content: ''; position: absolute; bottom: -4px; left: 0;
          width: 0; height: 2px; background: linear-gradient(90deg, #FF6B35, #00C2CB); 
          transition: width 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
          border-radius: 1px;
        }
        .nav-link:hover, .nav-link.active { color: #fff; }
        .nav-link:hover::after, .nav-link.active::after { width: 100%; }

        .cta-btn {
          background: linear-gradient(135deg, #FF6B35, #FF9F1C); color: #fff; border: none; cursor: pointer;
          padding: 14px 32px; font-family: 'DM Sans', sans-serif; font-size: 0.9rem;
          font-weight: 600; letter-spacing: 0.06em; border-radius: 6px;
          transition: all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1); display: inline-block;
          box-shadow: 0 4px 16px rgba(255,107,53,0.3);
          position: relative; overflow: hidden;
        }
        .cta-btn::before {
          content: ''; position: absolute; top: 50%; left: 50%;
          width: 0; height: 0; border-radius: 50%;
          background: rgba(255,255,255,0.3);
          transform: translate(-50%, -50%);
          transition: width 0.6s, height 0.6s;
        }
        .cta-btn:hover {
          transform: translateY(-3px);
          box-shadow: 0 12px 32px rgba(255,107,53,0.5);
        }
        .cta-btn:hover::before {
          width: 300px;
          height: 300px;
        }
        .cta-btn:active { transform: translateY(-1px); }

        .outline-btn {
          background: rgba(255,255,255,0.05); color: #fff; border: 2px solid rgba(255,107,53,0.5);
          cursor: pointer; padding: 12px 32px; font-family: 'DM Sans', sans-serif;
          font-size: 0.9rem; font-weight: 500; letter-spacing: 0.06em; border-radius: 6px;
          transition: all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
          position: relative; overflow: hidden;
        }
        .outline-btn::before {
          content: ''; position: absolute; top: 0; left: -100%; width: 100%; height: 100%;
          background: linear-gradient(90deg, transparent, rgba(255,107,53,0.2), transparent);
          transition: left 0.5s;
        }
        .outline-btn:hover {
          border-color: #FF6B35;
          color: #FF6B35;
          background: rgba(255,107,53,0.1);
          box-shadow: 0 0 24px rgba(255,107,53,0.3);
          transform: translateY(-2px);
        }
        .outline-btn:hover::before { left: 100%; }

        .project-card {
          background: rgba(255,255,255,0.02); border: 1px solid rgba(255,255,255,0.08);
          border-radius: 12px; padding: 32px; transition: all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1); 
          cursor: pointer; position: relative; overflow: hidden;
          backdrop-filter: blur(10px);
        }
        .project-card::before {
          content: ''; position: absolute; top: -50%; right: -50%; width: 200px; height: 200px;
          background: radial-gradient(circle, var(--card-color) 0%, transparent 70%);
          opacity: 0; transition: opacity 0.4s, top 0.4s, right 0.4s;
          border-radius: 50%;
        }
        .project-card::after {
          content: ''; position: absolute; top: 0; left: 0; right: 0; height: 1px;
          background: linear-gradient(90deg, transparent, var(--card-color), transparent); 
          opacity: 0; transition: opacity 0.3s;
        }
        .project-card:hover {
          background: rgba(255,255,255,0.05);
          transform: translateY(-6px);
          border-color: rgba(255,255,255,0.15);
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
        }
        .project-card:hover::before { opacity: 0.1; top: -25%; right: -25%; }
        .project-card:hover::after { opacity: 1; }

        .input-field {
          width: 100%; background: rgba(255,255,255,0.03); border: 2px solid rgba(255,255,255,0.1);
          border-radius: 8px; color: #fff; font-family: 'DM Sans', sans-serif; font-size: 0.9rem;
          padding: 14px 16px; outline: none; transition: all 0.3s;
          backdrop-filter: blur(10px);
        }
        .input-field:focus {
          border-color: #FF6B35;
          background: rgba(255,255,255,0.06);
          box-shadow: 0 0 24px rgba(255,107,53,0.2);
        }
        .input-field::placeholder { color: #666; }

        .exp-item {
          display: flex; gap: 24px; margin-bottom: 32px;
          padding: 20px; border-radius: 8px;
          background: rgba(255,255,255,0.02);
          border: 1px solid rgba(255,255,255,0.05);
          transition: all 0.3s;
        }
        .exp-item:hover {
          background: rgba(255,107,53,0.05);
          border-color: rgba(255,107,53,0.15);
          transform: translateX(8px);
        }

        .exp-dot {
          flex-shrink: 0; width: 12px; height: 12px; border-radius: 50%;
          background: linear-gradient(135deg, #FF6B35, #FF9F1C);
          margin-top: 6px; box-shadow: 0 0 16px rgba(255,107,53,0.6);
          animation: pulse-glow 2s infinite;
        }

        .skill-bar {
          margin-bottom: 24px; opacity: 0;
          animation: fadeUpSoft 0.8s ease forwards;
        }

        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(40px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeUpSoft {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.4; }
        }
        @keyframes pulse-glow {
          0%, 100% { box-shadow: 0 0 16px rgba(255,107,53,0.6); }
          50% { box-shadow: 0 0 24px rgba(255,107,53,0.9); }
        }
        @keyframes slideIn {
          from { opacity: 0; transform: translateX(-30px); }
          to { opacity: 1; transform: translateX(0); }
        }

        .hero-animate { animation: fadeUp 0.9s ease forwards; }
        .hero-animate-2 { animation: fadeUp 0.9s 0.15s ease both; }
        .hero-animate-3 { animation: fadeUp 0.9s 0.3s ease both; }
        .hero-animate-4 { animation: fadeUp 0.9s 0.45s ease both; }
        .dot-pulse { animation: pulse 2s infinite; }

        @media (max-width: 768px) {
          .hero-grid { grid-template-columns: 1fr !important; }
          .about-grid { grid-template-columns: 1fr !important; }
          .projects-grid { grid-template-columns: 1fr !important; }
          .contact-grid { grid-template-columns: 1fr !important; }
          .hide-mobile { display: none !important; }
          .cta-btn, .outline-btn { padding: 12px 24px; font-size: 0.85rem; }
        }
      `}</style>

      <Navbar active={active} onNavigate={scrollTo} />
      <Hero onNavigate={scrollTo} />
      <About />
      <PortfolioSection />
      <Contact formData={formData} onChange={setFormData} onSubmit={handleSend} sent={sent} />
      <Footer />
    </div>
  );
}
