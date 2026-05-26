"use client";

import { useState } from "react";

type MenuItem = {
  emoji: string;
  name: string;
  desc: string;
  price: string;
};

type MenuCategory = {
  label: string;
  items: MenuItem[];
};

const menuData: MenuCategory[] = [
  {
    label: "Thức Uống",
    items: [
      { emoji: "🍵", name: "Trà Sen Đặc Biệt", desc: "Trà sen hồ Tây ướp hương tự nhiên, thanh mát", price: "65.000đ" },
      { emoji: "☕", name: "Cà Phê Sữa Đá", desc: "Cà phê Đà Lạt rang xay tươi, béo ngậy", price: "45.000đ" },
      { emoji: "🍵", name: "Matcha Latte", desc: "Matcha Nhật Bản hảo hạng pha cùng sữa tươi", price: "75.000đ" },
      { emoji: "🍊", name: "Nước Ép Cam Tươi", desc: "Cam vàng nguyên chất, vắt tươi mỗi ngày", price: "50.000đ" },
      { emoji: "🥭", name: "Sinh Tố Xoài", desc: "Xoài Cát Hòa Lộc chín mịn, kem tươi", price: "60.000đ" },
      { emoji: "🌼", name: "Trà Hoa Cúc", desc: "Hoa cúc sấy khô tự nhiên, nhẹ nhàng dịu êm", price: "55.000đ" },
    ],
  },
  {
    label: "Khai Vị",
    items: [
      { emoji: "🥢", name: "Chả Giò Tôm", desc: "Tôm tươi cuộn bánh tráng giòn, chấm tương ngọt", price: "85.000đ" },
      { emoji: "🥖", name: "Bánh Mì Nướng Tỏi", desc: "Bánh mì lò nướng giòn, bơ tỏi thơm ngậy", price: "65.000đ" },
      { emoji: "🌿", name: "Gỏi Cuốn (4 cuốn)", desc: "Tôm thịt tươi cuốn rau sống, bánh tráng mỏng", price: "75.000đ" },
    ],
  },
  {
    label: "Món Chính",
    items: [
      { emoji: "🍚", name: "Cơm Tấm Sườn", desc: "Sườn heo nướng than hoa, cơm tấm dẻo thơm", price: "120.000đ" },
      { emoji: "🍜", name: "Phở Bò Đặc Biệt", desc: "Nước dùng hầm 12 tiếng, thịt bò Úc mềm tan", price: "95.000đ" },
      { emoji: "🍝", name: "Mì Quảng", desc: "Sợi mì vàng đặc trưng, nước nhân đậm đà xứ Quảng", price: "90.000đ" },
      { emoji: "🍲", name: "Bún Bò Huế", desc: "Nước lèo sả ớt cay nồng, bún bò đúng điệu", price: "95.000đ" },
    ],
  },
  {
    label: "Tráng Miệng",
    items: [
      { emoji: "🍧", name: "Chè Ba Màu", desc: "Đậu xanh, đậu đỏ, thạch dừa mát lạnh", price: "55.000đ" },
      { emoji: "🍮", name: "Bánh Flan", desc: "Flan caramel mềm mịn, béo thơm trứng sữa", price: "45.000đ" },
      { emoji: "🥥", name: "Kem Dừa", desc: "Kem dừa Bến Tre tươi, thơm ngon đặc trưng", price: "50.000đ" },
    ],
  },
];

export default function MenuSection() {
  const [activeTab, setActiveTab] = useState(0);
  const current = menuData[activeTab];

  return (
    <section id="menu" className="py-20 px-4 bg-white">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <h2
            className="text-4xl font-bold mb-3"
            style={{ color: "#2C1810", fontFamily: "var(--font-playfair)" }}
          >
            Menu nổi bật
          </h2>
          <p className="text-gray-500 text-lg">Những món được yêu thích nhất tại Trà &amp; Bistro</p>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap gap-2 justify-center mb-10">
          {menuData.map((cat, idx) => (
            <button
              key={cat.label}
              onClick={() => setActiveTab(idx)}
              className="px-5 py-2 rounded-full font-medium text-sm transition-all duration-200"
              style={{
                background: activeTab === idx ? "#C8914A" : "#F5E6D3",
                color: activeTab === idx ? "#fff" : "#2C1810",
                border: "none",
                cursor: "pointer",
              }}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Menu Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {current.items.map((item) => (
            <div
              key={item.name}
              className="rounded-2xl p-5 flex gap-4 items-start shadow-sm hover:shadow-md transition-shadow"
              style={{ background: "#FDF8F2", border: "1px solid #F5E6D3" }}
            >
              <div
                className="text-3xl w-14 h-14 flex items-center justify-center rounded-xl flex-shrink-0"
                style={{ background: "#F5E6D3" }}
              >
                {item.emoji}
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-bold text-base mb-1" style={{ color: "#2C1810" }}>
                  {item.name}
                </h3>
                <p className="text-sm text-gray-500 mb-2 leading-snug">{item.desc}</p>
                <span className="font-bold text-sm" style={{ color: "#C8914A" }}>
                  {item.price}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
