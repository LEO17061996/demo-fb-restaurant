"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const features = [
  {
    icon: "🌿",
    title: "Nguyên liệu tươi sạch",
    body: "Rau củ hữu cơ từ Đà Lạt, thịt cá nhập trong ngày từ chợ đầu mối.",
  },
  {
    icon: "👨‍🍳",
    title: "Đầu bếp 10 năm kinh nghiệm",
    body: "Bếp trưởng từng tu nghiệp tại Nhật Bản và làm việc cho các nhà hàng 5 sao.",
  },
  {
    icon: "🏡",
    title: "Phòng VIP cho nhóm 4–10 người",
    body: "Không gian riêng tư, thiết kế tinh tế, lý tưởng cho gặp gỡ kinh doanh hay gia đình.",
  },
];

export default function AboutSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" style={{ background: "var(--bg-primary)" }}>
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 60 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-7xl mx-auto px-8 py-32"
      >
        <div className="grid grid-cols-1 md:grid-cols-5 gap-16 items-start">
          {/* Left col (60%) */}
          <div className="md:col-span-3">
            <div
              style={{
                fontFamily: "var(--font-inter), sans-serif",
                fontSize: "11px",
                color: "var(--accent-gold)",
                letterSpacing: "0.3em",
                textTransform: "uppercase",
              }}
            >
              Câu chuyện của chúng tôi
            </div>
            <h2
              className="mt-6 text-[40px] md:text-[56px]"
              style={{
                fontFamily: "var(--font-playfair), Georgia, serif",
                color: "var(--text-primary)",
                lineHeight: 1.1,
                fontWeight: 400,
              }}
            >
              Một góc Sài Gòn,
              <br />
              <span style={{ color: "var(--accent-gold)", fontStyle: "italic" }}>
                ngàn tâm tình
              </span>
            </h2>
            <div
              className="mt-8 space-y-5 max-w-xl"
              style={{
                fontFamily: "var(--font-inter), sans-serif",
                fontSize: "16px",
                color: "var(--text-muted)",
                lineHeight: 1.8,
              }}
            >
              <p>
                Trà &amp; Bistro ra đời từ tình yêu với ẩm thực Việt và mong muốn
                tạo ra một không gian nơi mỗi tách trà, mỗi món ăn đều mang một
                câu chuyện riêng.
              </p>
              <p>
                Chúng tôi tin rằng bữa ăn ngon không chỉ đến từ nguyên liệu tươi
                ngon mà còn từ sự chăm chút trong từng chi tiết — từ cách bày
                trí, ánh sáng đến từng nốt nhạc.
              </p>
            </div>
            <div
              className="mt-8"
              style={{
                fontFamily: "var(--font-cormorant), Georgia, serif",
                fontStyle: "italic",
                fontSize: "18px",
                color: "var(--text-muted)",
              }}
            >
              — Mở cửa từ 2018
            </div>
          </div>

          {/* Right col (40%) */}
          <div className="md:col-span-2 flex flex-col gap-5">
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, x: 30 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.3 + i * 0.1 }}
                style={{
                  background: "var(--bg-card)",
                  border: "1px solid var(--border)",
                  borderLeft: "2px solid var(--accent-gold)",
                  borderRadius: "8px",
                  padding: "20px 24px",
                }}
              >
                <div className="flex items-start gap-4">
                  <span style={{ fontSize: "22px" }}>{f.icon}</span>
                  <div>
                    <h3
                      style={{
                        fontFamily: "var(--font-inter), sans-serif",
                        fontSize: "14px",
                        fontWeight: 600,
                        color: "var(--text-primary)",
                      }}
                    >
                      {f.title}
                    </h3>
                    <p
                      className="mt-1"
                      style={{
                        fontFamily: "var(--font-inter), sans-serif",
                        fontSize: "13px",
                        color: "var(--text-muted)",
                        lineHeight: 1.6,
                      }}
                    >
                      {f.body}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
