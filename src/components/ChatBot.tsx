"use client";

import { useState, useRef, useEffect } from "react";

type Message = {
  role: "user" | "bot";
  text: string;
};

const quickReplies = [
  "Menu hôm nay?",
  "Đặt bàn thế nào?",
  "Có chỗ để xe không?",
];

export default function ChatBot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { role: "bot", text: "Xin chào! Tôi là trợ lý AI của Trà & Bistro 🍵 Tôi có thể giúp bạn về menu, đặt bàn, hoặc thông tin nhà hàng!" },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open) {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, open]);

  const sendMessage = async (text: string) => {
    if (!text.trim() || loading) return;

    const userMsg: Message = { role: "user", text: text.trim() };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: text.trim() }),
      });
      const data = await res.json();
      setMessages((prev) => [...prev, { role: "bot", text: data.reply || "Xin lỗi, có lỗi xảy ra. Vui lòng thử lại!" }]);
    } catch {
      setMessages((prev) => [...prev, { role: "bot", text: "Xin lỗi, không kết nối được. Vui lòng thử lại sau!" }]);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  const showQuickReplies = messages.length === 1;

  return (
    <>
      {/* Chat Window */}
      {open && (
        <div
          className="fixed bottom-24 right-4 z-50 rounded-3xl shadow-2xl flex flex-col overflow-hidden"
          style={{
            width: "380px",
            height: "500px",
            background: "#FDF8F2",
            border: "1px solid #F5E6D3",
            maxWidth: "calc(100vw - 2rem)",
          }}
        >
          {/* Header */}
          <div
            className="px-5 py-4 flex items-center justify-between"
            style={{ background: "#2C1810" }}
          >
            <div className="flex items-center gap-3">
              <div
                className="w-9 h-9 rounded-full flex items-center justify-center text-lg"
                style={{ background: "#C8914A" }}
              >
                🤖
              </div>
              <div>
                <div className="text-white font-bold text-sm">Trợ Lý Trà &amp; Bistro</div>
                <div className="text-xs" style={{ color: "#C8914A" }}>● Online</div>
              </div>
            </div>
            <button
              onClick={() => setOpen(false)}
              className="text-white opacity-70 hover:opacity-100 transition-opacity"
              aria-label="Đóng chat"
            >
              <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3">
            {messages.map((msg, i) => (
              <div key={i} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
                <div
                  className="max-w-[80%] px-4 py-2.5 rounded-2xl text-sm leading-relaxed"
                  style={{
                    background: msg.role === "user" ? "#C8914A" : "white",
                    color: msg.role === "user" ? "white" : "#2C1810",
                    borderRadius: msg.role === "user" ? "18px 18px 4px 18px" : "18px 18px 18px 4px",
                    boxShadow: "0 1px 4px rgba(0,0,0,0.08)",
                  }}
                >
                  {msg.text}
                </div>
              </div>
            ))}

            {/* Loading dots */}
            {loading && (
              <div className="flex justify-start">
                <div
                  className="px-4 py-3 rounded-2xl flex gap-1.5 items-center"
                  style={{ background: "white", borderRadius: "18px 18px 18px 4px", boxShadow: "0 1px 4px rgba(0,0,0,0.08)" }}
                >
                  <span className="w-2 h-2 rounded-full inline-block dot-1" style={{ background: "#C8914A" }} />
                  <span className="w-2 h-2 rounded-full inline-block dot-2" style={{ background: "#C8914A" }} />
                  <span className="w-2 h-2 rounded-full inline-block dot-3" style={{ background: "#C8914A" }} />
                </div>
              </div>
            )}

            {/* Quick replies */}
            {showQuickReplies && !loading && (
              <div className="flex flex-wrap gap-2 mt-2">
                {quickReplies.map((qr) => (
                  <button
                    key={qr}
                    onClick={() => sendMessage(qr)}
                    className="px-3 py-1.5 rounded-full text-xs font-medium border transition-all hover:opacity-80"
                    style={{ borderColor: "#C8914A", color: "#C8914A", background: "white" }}
                  >
                    {qr}
                  </button>
                ))}
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <form
            onSubmit={handleSubmit}
            className="px-4 py-3 flex gap-2 items-center border-t"
            style={{ borderColor: "#F5E6D3", background: "white" }}
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Nhập câu hỏi..."
              className="flex-1 px-4 py-2.5 rounded-full text-sm outline-none"
              style={{ background: "#FDF8F2", color: "#2C1810", border: "1px solid #F5E6D3" }}
              disabled={loading}
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="w-10 h-10 rounded-full flex items-center justify-center text-white transition-all hover:opacity-90 disabled:opacity-40"
              style={{ background: "#C8914A" }}
              aria-label="Gửi"
            >
              <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" />
              </svg>
            </button>
          </form>
        </div>
      )}

      {/* FAB Button */}
      <div className="fixed bottom-4 right-4 z-50 flex flex-col items-center gap-1">
        <span
          className="text-xs font-bold px-2.5 py-1 rounded-full text-white"
          style={{ background: "#2C1810" }}
        >
          AI Tư Vấn
        </span>
        <div className="relative">
          <div className="pulse-ring" />
          <button
            onClick={() => setOpen(!open)}
            className="relative w-14 h-14 rounded-full flex items-center justify-center text-2xl text-white shadow-lg transition-all hover:scale-105 active:scale-95"
            style={{ background: "#C8914A" }}
            aria-label="Mở chat AI"
          >
            {open ? "✕" : "💬"}
          </button>
        </div>
      </div>
    </>
  );
}
