"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const TESTIMONIALS = [
  {
    initial: "M",
    name: "Mai Anh",
    date: "Tháng 3, 2025",
    quote:
      "Không gian cực kỳ lãng mạn, ánh sáng vừa đủ. Trà sen thơm nhẹ, phở bò đậm vị. Sẽ quay lại với người thương.",
  },
  {
    initial: "T",
    name: "Tuấn Phạm",
    date: "Tháng 2, 2025",
    quote:
      "Tổ chức sinh nhật ở phòng VIP — phục vụ chu đáo, đầu bếp ra chào bàn. Đáng đồng tiền.",
  },
  {
    initial: "L",
    name: "Linh Đặng",
    date: "Tháng 1, 2025",
    quote:
      "Một trong những bistro tinh tế nhất Quận 1. Menu chỉn chu, từng món đều có dấu ấn riêng.",
  },
];

export default function TestimonialsSection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section style={{ background: "var(--bg-primary)" }}>
      <div className="max-w-7xl mx-auto px-8 py-32">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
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
            Đánh giá
          </div>
          <h2
            className="mt-6 text-[36px] md:text-[48px]"
            style={{
              fontFamily: "var(--font-playfair), Georgia, serif",
              color: "var(--text-primary)",
              fontWeight: 400,
              lineHeight: 1.1,
            }}
          >
            Khách hàng nói gì
          </h2>
        </motion.div>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 + i * 0.15, ease: [0.16, 1, 0.3, 1] }}
              style={{
                background: "var(--bg-card)",
                border: "1px solid var(--border)",
                borderRadius: "12px",
                padding: "32px",
                position: "relative",
              }}
            >
              <span
                aria-hidden
                style={{
                  fontFamily: "var(--font-playfair), Georgia, serif",
                  fontSize: "80px",
                  color: "var(--accent-gold)",
                  opacity: 0.2,
                  lineHeight: 0,
                  position: "absolute",
                  top: "44px",
                  left: "28px",
                }}
              >
                &ldquo;
              </span>
              <p
                className="mt-6"
                style={{
                  fontFamily: "var(--font-cormorant), Georgia, serif",
                  fontStyle: "italic",
                  fontSize: "18px",
                  color: "var(--text-primary)",
                  lineHeight: 1.7,
                  position: "relative",
                }}
              >
                {t.quote}
              </p>
              <div className="mt-6" style={{ color: "var(--accent-gold)", fontSize: "13px" }}>
                ★ ★ ★ ★ ★
              </div>
              <div className="mt-5 flex items-center gap-3">
                <div
                  style={{
                    width: "40px",
                    height: "40px",
                    borderRadius: "50%",
                    background: "var(--accent-gold)",
                    color: "#0D0B09",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontFamily: "var(--font-playfair), Georgia, serif",
                    fontWeight: 500,
                    fontSize: "16px",
                  }}
                >
                  {t.initial}
                </div>
                <div>
                  <div
                    style={{
                      fontFamily: "var(--font-inter), sans-serif",
                      fontSize: "14px",
                      fontWeight: 600,
                      color: "var(--text-primary)",
                    }}
                  >
                    {t.name}
                  </div>
                  <div
                    style={{
                      fontFamily: "var(--font-inter), sans-serif",
                      fontSize: "12px",
                      color: "var(--text-muted)",
                    }}
                  >
                    {t.date}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
