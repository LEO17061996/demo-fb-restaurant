"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

type Msg = { role: "bot" | "user"; text: string };

const QUICK_CHIPS = [
  "Giờ mở cửa?",
  "Menu nổi bật?",
  "Cách đặt bàn?",
];

const INITIAL_MSG: Msg = {
  role: "bot",
  text: "Xin chào! Tôi là trợ lý của Trà & Bistro. Bạn cần hỗ trợ gì ạ?",
};

export default function ChatBot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([INITIAL_MSG]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, loading]);

  async function send(text: string) {
    const trimmed = text.trim();
    if (!trimmed || loading) return;
    setMessages((prev) => [...prev, { role: "user", text: trimmed }]);
    setInput("");
    setLoading(true);
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: trimmed }),
      });
      const data = await res.json();
      setMessages((prev) => [...prev, { role: "bot", text: data.reply ?? "Xin lỗi, có lỗi xảy ra." }]);
    } catch {
      setMessages((prev) => [
        ...prev,
        { role: "bot", text: "Mất kết nối. Vui lòng gọi 0901 234 567 để được hỗ trợ." },
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      {/* FAB */}
      <button
        onClick={() => setOpen((v) => !v)}
        aria-label="Mở chat"
        className="fixed bottom-6 right-6 z-50"
        style={{
          width: "56px",
          height: "56px",
          borderRadius: "50%",
          background: "var(--bg-card)",
          border: "1px solid var(--border-hover)",
          color: "var(--accent-gold)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          cursor: "pointer",
          position: "fixed",
          boxShadow: "0 10px 30px rgba(0,0,0,0.4)",
        }}
      >
        <span
          className="pulse-ring"
          style={{
            position: "absolute",
            inset: 0,
            borderRadius: "50%",
            pointerEvents: "none",
          }}
        />
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
          <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
        </svg>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            key="chat-window"
            initial={{ opacity: 0, y: 30, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.96 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="fixed bottom-24 right-6 z-50 flex flex-col"
            style={{
              width: "400px",
              maxWidth: "calc(100vw - 24px)",
              height: "560px",
              maxHeight: "calc(100vh - 120px)",
              background: "var(--bg-primary)",
              border: "1px solid var(--border)",
              borderRadius: "16px",
              overflow: "hidden",
              boxShadow: "0 20px 60px rgba(0,0,0,0.6)",
            }}
          >
            {/* Header */}
            <div
              className="flex items-center gap-3"
              style={{
                background: "var(--bg-card)",
                borderBottom: "1px solid var(--border)",
                padding: "20px 24px",
              }}
            >
              <div
                style={{
                  width: "36px",
                  height: "36px",
                  borderRadius: "50%",
                  background: "var(--accent-gold)",
                  color: "#0D0B09",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "16px",
                }}
              >
                ✦
              </div>
              <div className="flex-1">
                <div
                  style={{
                    fontFamily: "var(--font-inter), sans-serif",
                    fontSize: "14px",
                    fontWeight: 600,
                    color: "var(--text-primary)",
                  }}
                >
                  Trợ Lý Trà &amp; Bistro
                </div>
                <div
                  style={{
                    fontFamily: "var(--font-inter), sans-serif",
                    fontSize: "11px",
                    color: "#7BC47F",
                  }}
                >
                  ● Trực tuyến
                </div>
              </div>
              <button
                onClick={() => setOpen(false)}
                aria-label="Đóng"
                style={{
                  background: "transparent",
                  border: "none",
                  color: "var(--text-muted)",
                  cursor: "pointer",
                  fontSize: "22px",
                  lineHeight: 1,
                  padding: "4px 8px",
                }}
              >
                ×
              </button>
            </div>

            {/* Messages */}
            <div
              ref={scrollRef}
              className="flex-1 overflow-y-auto flex flex-col gap-3"
              style={{
                background: "var(--bg-primary)",
                padding: "20px",
              }}
            >
              {messages.map((m, i) => (
                <div
                  key={i}
                  className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    style={{
                      maxWidth: "78%",
                      padding: "12px 16px",
                      fontFamily: "var(--font-inter), sans-serif",
                      fontSize: "14px",
                      lineHeight: 1.5,
                      background: m.role === "user" ? "var(--accent-gold)" : "var(--bg-card)",
                      color: m.role === "user" ? "#0D0B09" : "var(--text-primary)",
                      border: m.role === "user" ? "none" : "1px solid var(--border)",
                      borderRadius:
                        m.role === "user" ? "16px 4px 16px 16px" : "4px 16px 16px 16px",
                    }}
                  >
                    {m.text}
                  </div>
                </div>
              ))}
              {loading && (
                <div className="flex justify-start">
                  <div
                    style={{
                      padding: "12px 16px",
                      background: "var(--bg-card)",
                      border: "1px solid var(--border)",
                      borderRadius: "4px 16px 16px 16px",
                      display: "flex",
                      gap: "4px",
                    }}
                  >
                    {[0, 0.15, 0.3].map((d) => (
                      <motion.span
                        key={d}
                        animate={{ y: [0, -4, 0] }}
                        transition={{ duration: 0.9, repeat: Infinity, delay: d }}
                        style={{
                          width: "6px",
                          height: "6px",
                          borderRadius: "50%",
                          background: "var(--accent-gold)",
                          display: "inline-block",
                        }}
                      />
                    ))}
                  </div>
                </div>
              )}

              {messages.length <= 1 && !loading && (
                <div className="mt-2 flex flex-wrap gap-2">
                  {QUICK_CHIPS.map((c) => (
                    <button
                      key={c}
                      onClick={() => send(c)}
                      style={{
                        border: "1px solid var(--border)",
                        borderRadius: "20px",
                        padding: "8px 14px",
                        fontFamily: "var(--font-inter), sans-serif",
                        fontSize: "12px",
                        color: "var(--text-muted)",
                        background: "transparent",
                        cursor: "pointer",
                        transition: "border-color 0.3s, color 0.3s",
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.borderColor = "var(--border-hover)";
                        e.currentTarget.style.color = "var(--text-primary)";
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.borderColor = "var(--border)";
                        e.currentTarget.style.color = "var(--text-muted)";
                      }}
                    >
                      {c}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Input */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                send(input);
              }}
              className="flex items-center gap-2"
              style={{
                background: "var(--bg-card)",
                borderTop: "1px solid var(--border)",
                padding: "14px 16px",
              }}
            >
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Nhập câu hỏi..."
                style={{
                  flex: 1,
                  background: "transparent",
                  border: "none",
                  outline: "none",
                  color: "var(--text-primary)",
                  fontFamily: "var(--font-inter), sans-serif",
                  fontSize: "14px",
                }}
              />
              <button
                type="submit"
                disabled={loading || !input.trim()}
                style={{
                  background: "transparent",
                  border: "none",
                  color: "var(--accent-gold)",
                  cursor: loading || !input.trim() ? "not-allowed" : "pointer",
                  opacity: loading || !input.trim() ? 0.4 : 1,
                  padding: "6px 8px",
                }}
                aria-label="Gửi"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d="M22 2L11 13" />
                  <path d="M22 2l-7 20-4-9-9-4 20-7z" />
                </svg>
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
