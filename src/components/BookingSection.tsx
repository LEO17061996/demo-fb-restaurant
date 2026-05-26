"use client";

import { AnimatePresence, motion, useInView } from "framer-motion";
import { useRef, useState } from "react";

const inputStyle: React.CSSProperties = {
  background: "transparent",
  border: "none",
  borderBottom: "1px solid var(--border)",
  borderRadius: 0,
  padding: "12px 2px",
  color: "var(--text-primary)",
  fontFamily: "var(--font-inter), sans-serif",
  fontSize: "14px",
  outline: "none",
  width: "100%",
  transition: "border-color 0.3s",
};

const labelStyle: React.CSSProperties = {
  fontFamily: "var(--font-inter), sans-serif",
  fontSize: "11px",
  color: "var(--text-muted)",
  letterSpacing: "0.2em",
  textTransform: "uppercase",
  display: "block",
  marginBottom: "4px",
};

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label style={labelStyle}>{label}</label>
      {children}
    </div>
  );
}

export default function BookingSection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [submitted, setSubmitted] = useState(false);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const onFocus = (e: React.FocusEvent<HTMLElement>) => {
    (e.currentTarget as HTMLElement).style.borderBottom = "1px solid var(--accent-gold)";
  };
  const onBlur = (e: React.FocusEvent<HTMLElement>) => {
    (e.currentTarget as HTMLElement).style.borderBottom = "1px solid var(--border)";
  };

  return (
    <section
      id="booking"
      style={{
        background: "var(--bg-secondary)",
        borderTop: "1px solid var(--border)",
      }}
    >
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 60 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-7xl mx-auto px-8 py-32 grid grid-cols-1 md:grid-cols-5 gap-16 items-start"
      >
        {/* Left content */}
        <div className="md:col-span-2">
          <div
            style={{
              fontFamily: "var(--font-inter), sans-serif",
              fontSize: "11px",
              color: "var(--accent-gold)",
              letterSpacing: "0.3em",
              textTransform: "uppercase",
            }}
          >
            Đặt chỗ trước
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
            Đặt bàn
          </h2>
          <p
            className="mt-6"
            style={{
              fontFamily: "var(--font-inter), sans-serif",
              fontSize: "15px",
              color: "var(--text-muted)",
              lineHeight: 1.8,
            }}
          >
            Để có một trải nghiệm hoàn hảo, chúng tôi khuyến khích đặt bàn
            trước. Đội ngũ sẽ liên hệ xác nhận trong vòng 30 phút.
          </p>
          <div
            className="mt-8 flex items-center gap-3"
            style={{
              fontFamily: "var(--font-cormorant), Georgia, serif",
              fontSize: "22px",
              color: "var(--accent-gold)",
            }}
          >
            <span>📞</span>
            <span>0901 234 567</span>
          </div>
        </div>

        {/* Right form */}
        <div className="md:col-span-3">
          <div
            style={{
              background: "rgba(255,255,255,0.03)",
              border: "1px solid var(--border)",
              backdropFilter: "blur(10px)",
              WebkitBackdropFilter: "blur(10px)",
              borderRadius: "16px",
              padding: "40px",
            }}
          >
            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5 }}
                  className="text-center py-16"
                >
                  <div style={{ fontSize: "48px", color: "var(--accent-gold)" }}>✓</div>
                  <p
                    className="mt-4"
                    style={{
                      fontFamily: "var(--font-cormorant), Georgia, serif",
                      fontSize: "22px",
                      color: "var(--text-primary)",
                    }}
                  >
                    Đặt bàn thành công
                  </p>
                  <p
                    className="mt-2"
                    style={{
                      fontFamily: "var(--font-inter), sans-serif",
                      fontSize: "14px",
                      color: "var(--text-muted)",
                    }}
                  >
                    Chúng tôi sẽ gọi xác nhận trong 30 phút.
                  </p>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={onSubmit}
                  className="grid grid-cols-1 md:grid-cols-2 gap-6"
                >
                  <Field label="Họ tên">
                    <input
                      required
                      type="text"
                      placeholder="Nguyễn Văn A"
                      style={inputStyle}
                      onFocus={onFocus}
                      onBlur={onBlur}
                    />
                  </Field>
                  <Field label="Số điện thoại">
                    <input
                      required
                      type="tel"
                      placeholder="0901 234 567"
                      style={inputStyle}
                      onFocus={onFocus}
                      onBlur={onBlur}
                    />
                  </Field>
                  <div className="md:col-span-2">
                    <Field label="Email">
                      <input
                        type="email"
                        placeholder="ban@email.com"
                        style={inputStyle}
                        onFocus={onFocus}
                        onBlur={onBlur}
                      />
                    </Field>
                  </div>
                  <Field label="Ngày đến">
                    <input
                      required
                      type="date"
                      style={inputStyle}
                      onFocus={onFocus}
                      onBlur={onBlur}
                    />
                  </Field>
                  <Field label="Giờ">
                    <select
                      required
                      style={inputStyle}
                      onFocus={onFocus}
                      onBlur={onBlur}
                    >
                      {["18:00", "18:30", "19:00", "19:30", "20:00", "20:30", "21:00"].map((t) => (
                        <option key={t} value={t} style={{ background: "#1C1610" }}>
                          {t}
                        </option>
                      ))}
                    </select>
                  </Field>
                  <div className="md:col-span-2">
                    <Field label="Số người">
                      <select
                        style={inputStyle}
                        onFocus={onFocus}
                        onBlur={onBlur}
                      >
                        {[2, 3, 4, 5, 6, 8, 10].map((n) => (
                          <option key={n} value={n} style={{ background: "#1C1610" }}>
                            {n} người
                          </option>
                        ))}
                      </select>
                    </Field>
                  </div>
                  <div className="md:col-span-2">
                    <Field label="Ghi chú">
                      <textarea
                        rows={3}
                        placeholder="Ví dụ: kỷ niệm sinh nhật, dị ứng..."
                        style={{ ...inputStyle, resize: "none" }}
                        onFocus={onFocus}
                        onBlur={onBlur}
                      />
                    </Field>
                  </div>
                  <div className="md:col-span-2 mt-4">
                    <motion.button
                      type="submit"
                      whileHover={{ backgroundColor: "#E8C07A" }}
                      whileTap={{ scale: 0.99 }}
                      style={{
                        width: "100%",
                        background: "var(--accent-gold)",
                        color: "#0D0B09",
                        padding: "16px 0",
                        borderRadius: "4px",
                        border: "none",
                        fontFamily: "var(--font-inter), sans-serif",
                        fontSize: "12px",
                        fontWeight: 600,
                        textTransform: "uppercase",
                        letterSpacing: "0.15em",
                        cursor: "pointer",
                      }}
                    >
                      Xác nhận đặt bàn
                    </motion.button>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
