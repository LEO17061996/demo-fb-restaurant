"use client";

import { AnimatePresence, motion, useInView } from "framer-motion";
import { useRef, useState } from "react";

type MenuItem = {
  name: string;
  emoji: string;
  price: string;
  desc: string;
};

const MENU: Record<string, MenuItem[]> = {
  "Thức Uống": [
    { name: "Trà Sen Đặc Biệt", emoji: "☕", price: "65k", desc: "Trà sen Tây Hồ, ướp hoa sen tươi, hương thơm thanh tao." },
    { name: "Cà Phê Sữa Đá", emoji: "☕", price: "45k", desc: "Cà phê robusta Buôn Mê Thuột pha phin, sữa đặc nguyên chất." },
    { name: "Matcha Latte", emoji: "🍵", price: "75k", desc: "Matcha thượng hạng Uji, sữa tươi không đường." },
    { name: "Nước Ép Cam", emoji: "🍊", price: "50k", desc: "Cam Hà Giang ép tươi tại bàn, không đường, không đá." },
    { name: "Sinh Tố Xoài", emoji: "🥭", price: "60k", desc: "Xoài cát Hòa Lộc, sữa chua Hy Lạp, đá xay mịn." },
    { name: "Trà Hoa Cúc", emoji: "🌼", price: "55k", desc: "Hoa cúc khô Hưng Yên, kỷ tử, mật ong rừng." },
  ],
  "Khai Vị": [
    { name: "Chả Giò Tôm", emoji: "🥢", price: "85k", desc: "Tôm sú tươi, rau củ, bánh tráng giòn rụm." },
    { name: "Bánh Mì Nướng Tỏi", emoji: "🍞", price: "65k", desc: "Bánh mì baguette nướng bơ tỏi và rau thơm." },
    { name: "Gỏi Cuốn", emoji: "🫛", price: "75k", desc: "Tôm thịt, bún tươi, rau thơm — kèm tương đậu phộng." },
  ],
  "Món Chính": [
    { name: "Cơm Tấm Sườn", emoji: "🍚", price: "120k", desc: "Sườn nướng than hoa, bì, chả trứng, nước mắm chua ngọt." },
    { name: "Phở Bò Đặc Biệt", emoji: "🍜", price: "95k", desc: "Nước dùng ninh 12 tiếng, bò tái nạm gầu." },
    { name: "Mì Quảng", emoji: "🍝", price: "90k", desc: "Mì gạo Quảng Nam, tôm thịt, đậu phộng rang." },
    { name: "Bún Bò Huế", emoji: "🍲", price: "95k", desc: "Bún bò chuẩn vị Huế, giò heo, chả cua." },
  ],
  "Tráng Miệng": [
    { name: "Chè Ba Màu", emoji: "🍮", price: "55k", desc: "Đậu đỏ, đậu xanh, thạch dừa, nước cốt dừa béo." },
    { name: "Bánh Flan", emoji: "🍮", price: "45k", desc: "Flan trứng caramen mềm mịn, đậm vị truyền thống." },
    { name: "Kem Dừa", emoji: "🥥", price: "50k", desc: "Kem dừa xiêm trong vỏ dừa tươi, rắc đậu phộng." },
  ],
};

const CATEGORIES = Object.keys(MENU);

export default function MenuSection() {
  const [active, setActive] = useState(CATEGORIES[0]);
  const headerRef = useRef<HTMLDivElement>(null);
  const headerInView = useInView(headerRef, { once: true, margin: "-100px" });

  return (
    <section id="menu" style={{ background: "var(--bg-primary)" }}>
      <div className="max-w-7xl mx-auto px-8 py-32">
        {/* Header */}
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 40 }}
          animate={headerInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="text-center"
        >
          <div
            style={{
              fontFamily: "var(--font-inter), sans-serif",
              fontSize: "11px",
              color: "var(--accent-gold)",
              letterSpacing: "0.3em",
              textTransform: "uppercase",
            }}
          >
            Thực Đơn
          </div>
          <h2
            className="mt-6 text-[40px] md:text-[52px]"
            style={{
              fontFamily: "var(--font-playfair), Georgia, serif",
              color: "var(--text-primary)",
              fontWeight: 400,
              lineHeight: 1.1,
            }}
          >
            Menu nổi bật
          </h2>
          <p
            className="mt-4"
            style={{
              fontFamily: "var(--font-cormorant), Georgia, serif",
              fontStyle: "italic",
              fontSize: "20px",
              color: "var(--text-muted)",
            }}
          >
            Những món được yêu thích nhất tại Trà &amp; Bistro
          </p>
        </motion.div>

        {/* Category tabs */}
        <div
          className="mt-16 flex flex-wrap items-center justify-center gap-8 md:gap-12"
          style={{ borderBottom: "1px solid var(--border)" }}
        >
          {CATEGORIES.map((cat) => {
            const isActive = active === cat;
            return (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                className="relative pb-3 transition-colors duration-200"
                style={{
                  fontFamily: "var(--font-inter), sans-serif",
                  fontSize: "12px",
                  color: isActive ? "var(--text-primary)" : "var(--text-muted)",
                  letterSpacing: "0.15em",
                  textTransform: "uppercase",
                  background: "transparent",
                  border: "none",
                  cursor: "pointer",
                }}
              >
                {cat}
                {isActive && (
                  <motion.span
                    layoutId="active-tab"
                    className="absolute left-0 right-0 -bottom-px"
                    style={{ height: "2px", background: "var(--accent-gold)" }}
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Items grid */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="wait">
            {MENU[active].map((item, i) => (
              <motion.div
                key={`${active}-${item.name}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.4, delay: i * 0.05, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -4 }}
                style={{
                  background: "var(--bg-card)",
                  border: "1px solid var(--border)",
                  borderRadius: "12px",
                  padding: "24px",
                  transition: "border-color 0.3s",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.borderColor = "var(--border-hover)")}
                onMouseLeave={(e) => (e.currentTarget.style.borderColor = "var(--border)")}
              >
                <div className="flex items-start gap-4">
                  <span style={{ fontSize: "36px", lineHeight: 1 }}>{item.emoji}</span>
                  <div className="flex-1 flex items-start justify-between gap-3">
                    <h3
                      style={{
                        fontFamily: "var(--font-inter), sans-serif",
                        fontSize: "15px",
                        fontWeight: 600,
                        color: "var(--text-primary)",
                        lineHeight: 1.3,
                      }}
                    >
                      {item.name}
                    </h3>
                    <span
                      style={{
                        fontFamily: "var(--font-cormorant), Georgia, serif",
                        fontSize: "18px",
                        color: "var(--accent-gold)",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {item.price}
                    </span>
                  </div>
                </div>
                <p
                  className="mt-3"
                  style={{
                    fontFamily: "var(--font-inter), sans-serif",
                    fontSize: "13px",
                    color: "var(--text-muted)",
                    lineHeight: 1.6,
                  }}
                >
                  {item.desc}
                </p>
                <div
                  className="mt-4"
                  style={{
                    width: "32px",
                    height: "1px",
                    background: "var(--accent-gold)",
                    opacity: 0.3,
                  }}
                />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
