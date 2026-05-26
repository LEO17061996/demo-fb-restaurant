"use client";

import { useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";

const STATS = [
  { value: 280, suffix: "+", label: "Đánh giá 5 sao" },
  { value: 7, suffix: "", label: "Năm hoạt động" },
  { value: 48, suffix: "", label: "Món trong menu" },
  { value: 12, suffix: "", label: "Nhân viên chuyên nghiệp" },
];

function Counter({ target, inView, suffix }: { target: number; inView: boolean; suffix: string }) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const duration = 1500;
    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const elapsed = now - start;
      const p = Math.min(elapsed / duration, 1);
      // ease out cubic
      const eased = 1 - Math.pow(1 - p, 3);
      setValue(Math.round(target * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, target]);

  return (
    <span>
      {value}
      {suffix}
    </span>
  );
}

export default function StatsSection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <section
      style={{
        background: "var(--bg-secondary)",
        borderTop: "1px solid var(--border)",
        borderBottom: "1px solid var(--border)",
      }}
    >
      <div
        ref={ref}
        className="max-w-7xl mx-auto px-8 py-24 grid grid-cols-2 md:grid-cols-4"
      >
        {STATS.map((s, i) => (
          <div
            key={s.label}
            className="flex flex-col items-center text-center py-4"
            style={{
              borderLeft: i === 0 ? "none" : "1px solid var(--border)",
            }}
          >
            <div
              className="text-[56px] md:text-[72px]"
              style={{
                fontFamily: "var(--font-playfair), Georgia, serif",
                color: "var(--accent-gold)",
                fontWeight: 400,
                lineHeight: 1,
              }}
            >
              <Counter target={s.value} suffix={s.suffix} inView={inView} />
            </div>
            <div
              className="mt-4"
              style={{
                fontFamily: "var(--font-inter), sans-serif",
                fontSize: "13px",
                color: "var(--text-muted)",
                letterSpacing: "0.05em",
              }}
            >
              {s.label}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
