"use client";

import { useEffect, useState } from "react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        background: scrolled ? "rgba(13,11,9,0.85)" : "transparent",
        backdropFilter: scrolled ? "blur(20px)" : "none",
        WebkitBackdropFilter: scrolled ? "blur(20px)" : "none",
        borderBottom: scrolled ? "1px solid var(--border)" : "1px solid transparent",
      }}
    >
      <div className="max-w-7xl mx-auto px-8 h-20 flex items-center justify-between">
        {/* Logo */}
        <a
          href="#"
          className="flex items-center gap-2"
          style={{
            fontFamily: "var(--font-cormorant), Georgia, serif",
            fontSize: "20px",
            letterSpacing: "0.15em",
            textTransform: "uppercase",
            color: "var(--text-primary)",
          }}
        >
          <span style={{ color: "var(--accent-gold)" }}>✦</span>
          <span>Trà &amp; Bistro</span>
        </a>

        {/* Nav links */}
        <div className="hidden md:flex items-center gap-10">
          {[
            { label: "Về chúng tôi", href: "#about" },
            { label: "Menu", href: "#menu" },
            { label: "Đặt bàn", href: "#booking" },
            { label: "Liên hệ", href: "#contact" },
          ].map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="transition-colors duration-300"
              style={{
                fontFamily: "var(--font-inter), sans-serif",
                fontSize: "13px",
                color: "var(--text-muted)",
                letterSpacing: "0.1em",
                textTransform: "uppercase",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "var(--text-primary)")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "var(--text-muted)")}
            >
              {l.label}
            </a>
          ))}
        </div>

        {/* CTA */}
        <a
          href="#booking"
          className="transition-all duration-300"
          style={{
            border: "1px solid var(--accent-gold)",
            color: "var(--accent-gold)",
            padding: "10px 24px",
            borderRadius: "4px",
            fontFamily: "var(--font-inter), sans-serif",
            fontSize: "13px",
            textTransform: "uppercase",
            letterSpacing: "0.1em",
            background: "transparent",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = "var(--accent-gold)";
            e.currentTarget.style.color = "#0D0B09";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = "transparent";
            e.currentTarget.style.color = "var(--accent-gold)";
          }}
        >
          Đặt bàn ngay
        </a>
      </div>
    </nav>
  );
}
