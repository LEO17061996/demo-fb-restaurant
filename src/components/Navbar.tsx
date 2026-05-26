"use client";

import { useState, useEffect } from "react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { label: "Về chúng tôi", href: "#ve-chung-toi" },
    { label: "Menu", href: "#menu" },
    { label: "Đặt bàn", href: "#dat-ban" },
    { label: "Liên hệ", href: "#footer" },
  ];

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-40 transition-all duration-300"
      style={{
        background: scrolled ? "rgba(253, 248, 242, 0.97)" : "transparent",
        backdropFilter: scrolled ? "blur(10px)" : "none",
        boxShadow: scrolled ? "0 1px 20px rgba(44,24,16,0.1)" : "none",
      }}
    >
      <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2 text-xl font-bold" style={{ color: "#2C1810", fontFamily: "var(--font-playfair)" }}>
          ☕ Trà &amp; Bistro
        </a>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium hover:opacity-70 transition-opacity"
              style={{ color: "#2C1810" }}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#dat-ban"
            className="px-5 py-2.5 rounded-full text-sm font-bold text-white transition-all hover:opacity-90"
            style={{ background: "#C8914A" }}
          >
            Đặt bàn ngay
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden p-2 rounded-lg"
          style={{ color: "#2C1810" }}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            {menuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 12h18M3 6h18M3 18h18" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div
          className="md:hidden px-4 pb-4 flex flex-col gap-3"
          style={{ background: "rgba(253,248,242,0.98)" }}
        >
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="py-2 text-sm font-medium border-b"
              style={{ color: "#2C1810", borderColor: "#F5E6D3" }}
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#dat-ban"
            className="mt-1 py-3 rounded-full text-sm font-bold text-white text-center"
            style={{ background: "#C8914A" }}
            onClick={() => setMenuOpen(false)}
          >
            Đặt bàn ngay
          </a>
        </div>
      )}
    </nav>
  );
}
