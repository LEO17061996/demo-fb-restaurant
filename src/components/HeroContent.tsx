"use client";

import { motion } from "framer-motion";

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15, delayChildren: 0.3 } },
};

const item = {
  hidden: { y: 40, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] },
  },
};

const fade = (delay: number) => ({
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] },
  },
});

export default function HeroContent() {
  return (
    <motion.div
      initial="hidden"
      animate="visible"
      className="relative flex flex-col items-center text-center max-w-5xl mx-auto px-8 min-h-screen justify-center pt-20"
    >
      {/* Top label */}
      <motion.div
        variants={fade(0.2)}
        style={{
          fontFamily: "var(--font-inter), sans-serif",
          fontSize: "11px",
          color: "var(--text-muted)",
          letterSpacing: "0.3em",
          textTransform: "uppercase",
        }}
      >
        — Quận 1, TP.Hồ Chí Minh —
      </motion.div>

      {/* Headline */}
      <motion.h1
        variants={container}
        className="mt-8"
        style={{
          fontFamily: "var(--font-playfair), Georgia, serif",
          fontWeight: 400,
          lineHeight: 1.05,
        }}
      >
        <motion.span
          variants={item}
          className="block text-[52px] md:text-[88px]"
          style={{ color: "var(--text-primary)" }}
        >
          Nơi mỗi tách trà
        </motion.span>
        <motion.span
          variants={item}
          className="block text-[52px] md:text-[88px] italic"
          style={{ color: "var(--accent-gold)" }}
        >
          kể một câu chuyện
        </motion.span>
      </motion.h1>

      {/* Divider */}
      <motion.div
        variants={fade(0.8)}
        className="mt-10"
        style={{
          width: "80px",
          height: "1px",
          background: "var(--accent-gold)",
          opacity: 0.4,
        }}
      />

      {/* Subtext */}
      <motion.p
        variants={fade(0.9)}
        className="mt-6"
        style={{
          fontFamily: "var(--font-cormorant), Georgia, serif",
          fontStyle: "italic",
          fontSize: "20px",
          color: "var(--text-muted)",
        }}
      >
        Không gian thư giãn giữa lòng thành phố
      </motion.p>

      {/* CTAs */}
      <motion.div
        variants={fade(1.1)}
        className="mt-10 flex flex-wrap items-center justify-center gap-6"
      >
        <motion.a
          href="#menu"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          style={{
            background: "var(--accent-gold)",
            color: "#0D0B09",
            padding: "14px 36px",
            borderRadius: "3px",
            fontFamily: "var(--font-inter), sans-serif",
            fontSize: "12px",
            textTransform: "uppercase",
            letterSpacing: "0.12em",
            fontWeight: 500,
            display: "inline-block",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.background = "var(--accent-gold-light)")}
          onMouseLeave={(e) => (e.currentTarget.style.background = "var(--accent-gold)")}
        >
          Khám phá menu
        </motion.a>
        <a
          href="#booking"
          className="transition-colors duration-300"
          style={{
            color: "var(--text-muted)",
            fontFamily: "var(--font-inter), sans-serif",
            fontSize: "13px",
            textDecoration: "underline",
            textUnderlineOffset: "6px",
            textDecorationColor: "rgba(200,145,74,0.4)",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.color = "var(--text-primary)")}
          onMouseLeave={(e) => (e.currentTarget.style.color = "var(--text-muted)")}
        >
          Đặt bàn →
        </a>
      </motion.div>

      {/* Stats row */}
      <motion.div
        variants={fade(1.3)}
        className="mt-14 flex flex-wrap items-center justify-center gap-x-8 gap-y-3"
        style={{
          fontFamily: "var(--font-inter), sans-serif",
          fontSize: "12px",
          color: "var(--text-muted)",
        }}
      >
        <span>⭐ 4.9 / 280 đánh giá</span>
        <span style={{ color: "rgba(200,145,74,0.3)" }}>|</span>
        <span>📍 Quận 1, TP.HCM</span>
        <span style={{ color: "rgba(200,145,74,0.3)" }}>|</span>
        <span>🕐 07:00 – 22:00</span>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 8, 0] }}
        transition={{
          opacity: { delay: 2, duration: 0.6 },
          y: { delay: 2, duration: 2, repeat: Infinity, ease: "easeInOut" },
        }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        style={{
          color: "var(--text-muted)",
          fontFamily: "var(--font-inter), sans-serif",
          fontSize: "11px",
          letterSpacing: "0.2em",
          textTransform: "uppercase",
        }}
      >
        <span>Cuộn để khám phá</span>
        <span>↓</span>
      </motion.div>
    </motion.div>
  );
}
