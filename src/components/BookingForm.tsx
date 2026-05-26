"use client";

import { useState, FormEvent } from "react";

export default function BookingForm() {
  const [submitted, setSubmitted] = useState(false);
  const [showToast, setShowToast] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 5000);
  };

  return (
    <section
      id="dat-ban"
      className="py-20 px-4 relative"
      style={{ background: "rgba(74, 124, 89, 0.08)" }}
    >
      {/* Toast */}
      {showToast && (
        <div
          className="fixed top-6 left-1/2 -translate-x-1/2 z-50 px-6 py-4 rounded-2xl shadow-xl text-white font-medium text-sm max-w-sm w-full mx-4"
          style={{ background: "#4A7C59" }}
        >
          ✅ Đặt bàn thành công! Chúng tôi sẽ gọi xác nhận trong 30 phút.
        </div>
      )}

      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-12">
          <h2
            className="text-4xl font-bold mb-3"
            style={{ color: "#2C1810", fontFamily: "var(--font-playfair)" }}
          >
            Đặt Bàn Ngay
          </h2>
          <p className="text-gray-500 text-lg">Chúng tôi sẽ xác nhận trong vòng 30 phút</p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="rounded-3xl p-8 shadow-sm space-y-5"
          style={{ background: "white" }}
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-medium mb-1.5" style={{ color: "#2C1810" }}>
                Họ và tên <span style={{ color: "#C8914A" }}>*</span>
              </label>
              <input
                type="text"
                required
                placeholder="Nguyễn Văn A"
                className="w-full px-4 py-3 rounded-xl border text-sm outline-none focus:ring-2 transition-all"
                style={{
                  borderColor: "#F5E6D3",
                  background: "#FDF8F2",
                  color: "#2C1810",
                }}
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1.5" style={{ color: "#2C1810" }}>
                Số điện thoại <span style={{ color: "#C8914A" }}>*</span>
              </label>
              <input
                type="tel"
                required
                placeholder="0901 234 567"
                className="w-full px-4 py-3 rounded-xl border text-sm outline-none focus:ring-2 transition-all"
                style={{
                  borderColor: "#F5E6D3",
                  background: "#FDF8F2",
                  color: "#2C1810",
                }}
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-1.5" style={{ color: "#2C1810" }}>
              Email
            </label>
            <input
              type="email"
              placeholder="email@example.com"
              className="w-full px-4 py-3 rounded-xl border text-sm outline-none focus:ring-2 transition-all"
              style={{
                borderColor: "#F5E6D3",
                background: "#FDF8F2",
                color: "#2C1810",
              }}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-medium mb-1.5" style={{ color: "#2C1810" }}>
                Ngày đến <span style={{ color: "#C8914A" }}>*</span>
              </label>
              <input
                type="date"
                required
                className="w-full px-4 py-3 rounded-xl border text-sm outline-none focus:ring-2 transition-all"
                style={{
                  borderColor: "#F5E6D3",
                  background: "#FDF8F2",
                  color: "#2C1810",
                }}
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1.5" style={{ color: "#2C1810" }}>
                Giờ đến <span style={{ color: "#C8914A" }}>*</span>
              </label>
              <select
                required
                className="w-full px-4 py-3 rounded-xl border text-sm outline-none focus:ring-2 transition-all"
                style={{
                  borderColor: "#F5E6D3",
                  background: "#FDF8F2",
                  color: "#2C1810",
                }}
              >
                <option value="">Chọn giờ</option>
                {["11:00", "12:00", "13:00", "14:00", "17:00", "18:00", "19:00", "20:00", "21:00"].map(
                  (t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  )
                )}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-1.5" style={{ color: "#2C1810" }}>
              Số người <span style={{ color: "#C8914A" }}>*</span>
            </label>
            <select
              required
              className="w-full px-4 py-3 rounded-xl border text-sm outline-none focus:ring-2 transition-all"
              style={{
                borderColor: "#F5E6D3",
                background: "#FDF8F2",
                color: "#2C1810",
              }}
            >
              <option value="">Chọn số người</option>
              <option value="1-2">1 - 2 người</option>
              <option value="3-4">3 - 4 người</option>
              <option value="5-6">5 - 6 người</option>
              <option value="7-10">7 - 10 người</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium mb-1.5" style={{ color: "#2C1810" }}>
              Ghi chú
            </label>
            <textarea
              rows={3}
              placeholder="Yêu cầu đặc biệt, dị ứng thực phẩm, dịp đặc biệt..."
              className="w-full px-4 py-3 rounded-xl border text-sm outline-none focus:ring-2 transition-all resize-none"
              style={{
                borderColor: "#F5E6D3",
                background: "#FDF8F2",
                color: "#2C1810",
              }}
            />
          </div>

          <button
            type="submit"
            className="w-full py-4 rounded-xl font-bold text-base text-white transition-all hover:opacity-90 active:scale-95"
            style={{ background: "#C8914A" }}
          >
            {submitted ? "✅ Đã đặt bàn thành công!" : "Xác nhận đặt bàn"}
          </button>
        </form>
      </div>
    </section>
  );
}
