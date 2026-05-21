import { useEffect, useState } from "react";

const SECTIONS = ["home", "about", "portfolio", "contact"];

export default function useScrollSpy() {
  const [active, setActive] = useState("Home");

  useEffect(() => {
    const handler = () => {
      for (let id of SECTIONS) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= 80 && rect.bottom > 80) {
          setActive(id.charAt(0).toUpperCase() + id.slice(1));
          break;
        }
      }
    };

    window.addEventListener("scroll", handler, { passive: true });
    handler();

    return () => window.removeEventListener("scroll", handler);
  }, []);

  return active;
}
