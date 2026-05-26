import Navbar from "@/components/Navbar";
import MenuSection from "@/components/MenuSection";
import BookingForm from "@/components/BookingForm";
import ChatBot from "@/components/ChatBot";

// ─── Hero Section ───────────────────────────────────────────────────────────
function Hero() {
  return (
    <section
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{
        background: "linear-gradient(135deg, #2C1810 0%, #4A3728 40%, #4A7C59 100%)",
      }}
    >
      {/* Decorative dot pattern */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: "radial-gradient(circle, #C8914A 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      <div className="relative z-10 text-center px-4 max-w-3xl mx-auto">
        {/* Badge */}
        <div
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium mb-8"
          style={{
            background: "rgba(200,145,74,0.2)",
            color: "#C8914A",
            border: "1px solid rgba(200,145,74,0.4)",
          }}
        >
          ✨ Không gian cà phê &amp; ẩm thực thuần Việt
        </div>

        <h1
          className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight"
          style={{ fontFamily: "var(--font-playfair)" }}
        >
          Nơi mỗi tách trà
          <span className="block" style={{ color: "#C8914A" }}>
            kể một câu chuyện
          </span>
        </h1>

        <p className="text-lg md:text-xl mb-10 leading-relaxed max-w-xl mx-auto" style={{ color: "rgba(255,255,255,0.75)" }}>
          Không gian thư giãn giữa lòng thành phố — món ăn tươi, thức uống tinh tế
        </p>

        <div className="flex flex-wrap gap-4 justify-center mb-14">
          <a
            href="#menu"
            className="px-8 py-4 rounded-full font-bold text-base border-2 text-white transition-all hover:bg-white hover:text-[#2C1810]"
            style={{ borderColor: "white" }}
          >
            Xem Menu →
          </a>
          <a
            href="#dat-ban"
            className="px-8 py-4 rounded-full font-bold text-base text-white transition-all hover:opacity-90"
            style={{ background: "#C8914A" }}
          >
            Đặt bàn ngay
          </a>
        </div>

        {/* Stat chips */}
        <div className="flex flex-wrap gap-3 justify-center">
          {[
            "⭐ 4.9/5 (280 đánh giá)",
            "📍 Quận 1, TP.HCM",
            "🕐 Mở cửa 7:00 - 22:00",
          ].map((stat) => (
            <div
              key={stat}
              className="px-4 py-2 rounded-full text-sm font-medium"
              style={{ background: "rgba(255,255,255,0.12)", color: "rgba(255,255,255,0.9)" }}
            >
              {stat}
            </div>
          ))}
        </div>
      </div>

      {/* Bottom fade */}
      <div
        className="absolute bottom-0 left-0 right-0 h-24"
        style={{ background: "linear-gradient(to bottom, transparent, #FDF8F2)" }}
      />
    </section>
  );
}

// ─── About Section ───────────────────────────────────────────────────────────
function About() {
  const features = [
    {
      emoji: "🌿",
      title: "Nguyên liệu tươi sạch",
      desc: "Nhập trực tiếp từ trang trại đối tác tại Đà Lạt và đồng bằng sông Cửu Long.",
    },
    {
      emoji: "👨‍🍳",
      title: "Đầu bếp 10 năm kinh nghiệm",
      desc: "Công thức độc quyền kết hợp hương vị truyền thống và phong cách hiện đại.",
    },
    {
      emoji: "🏡",
      title: "Không gian riêng tư",
      desc: "Phòng VIP dành cho nhóm 4-10 người, đặt trước 24h để có trải nghiệm tốt nhất.",
    },
  ];

  return (
    <section id="ve-chung-toi" className="py-20 px-4" style={{ background: "#FDF8F2" }}>
      <div className="max-w-5xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Left: Story */}
          <div>
            <div
              className="text-sm font-medium uppercase tracking-widest mb-3"
              style={{ color: "#C8914A" }}
            >
              Câu chuyện của chúng tôi
            </div>
            <h2
              className="text-4xl font-bold mb-6 leading-snug"
              style={{ color: "#2C1810", fontFamily: "var(--font-playfair)" }}
            >
              Một góc Sài Gòn,
              <br />
              ngàn tâm tình
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-6">
              Trà &amp; Bistro ra đời từ tình yêu với văn hóa ẩm thực Việt Nam — nơi những tách trà
              thơm, tô phở nghi ngút khói và không gian xanh mát tạo nên hành trình trải nghiệm
              đáng nhớ giữa lòng Sài Gòn hối hả.
            </p>
            <p className="text-gray-500 leading-relaxed">
              Chúng tôi tin rằng mỗi bữa ăn là một khoảnh khắc kết nối — với gia đình, bạn bè, hay
              đơn giản là với chính bản thân sau một ngày dài làm việc.
            </p>
            <div className="mt-8 flex items-center gap-3">
              <div className="w-12 h-0.5" style={{ background: "#C8914A" }} />
              <span className="text-sm italic" style={{ color: "#C8914A" }}>
                Mở cửa từ 2018
              </span>
            </div>
          </div>

          {/* Right: Feature cards */}
          <div className="space-y-4">
            {features.map((feat) => (
              <div
                key={feat.title}
                className="flex gap-4 p-5 rounded-2xl items-start"
                style={{ background: "white", border: "1px solid #F5E6D3" }}
              >
                <div
                  className="text-2xl w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ background: "#F5E6D3" }}
                >
                  {feat.emoji}
                </div>
                <div>
                  <h3 className="font-bold mb-1" style={{ color: "#2C1810" }}>
                    {feat.title}
                  </h3>
                  <p className="text-sm text-gray-500 leading-relaxed">{feat.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Testimonials ─────────────────────────────────────────────────────────────
function Testimonials() {
  const reviews = [
    {
      name: "Nguyễn Thị Mai",
      date: "Tháng 5, 2025",
      stars: 5,
      text: "Trà sen ở đây là ngon nhất tôi từng uống! Không gian yên tĩnh, nhân viên thân thiện. Sẽ quay lại nhiều lần nữa.",
    },
    {
      name: "Trần Văn Hùng",
      date: "Tháng 4, 2025",
      stars: 5,
      text: "Đặt tiệc sinh nhật cho nhóm 8 người, được phục vụ rất chu đáo. Món phở bò đặc biệt xuất sắc!",
    },
    {
      name: "Lê Thị Hương",
      date: "Tháng 3, 2025",
      stars: 5,
      text: "Làm việc remote ở đây cả buổi sáng, wifi ổn định, nước uống ngon, ổ cắm điện đầy đủ. Perfect!",
    },
  ];

  return (
    <section className="py-20 px-4" style={{ background: "white" }}>
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <h2
            className="text-4xl font-bold mb-3"
            style={{ color: "#2C1810", fontFamily: "var(--font-playfair)" }}
          >
            Khách hàng nói gì về chúng tôi
          </h2>
          <p className="text-gray-500 text-lg">Hơn 280 đánh giá 5 sao trên Google Maps</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviews.map((r) => (
            <div
              key={r.name}
              className="p-6 rounded-2xl flex flex-col gap-4"
              style={{ background: "#FDF8F2", border: "1px solid #F5E6D3" }}
            >
              <div className="flex gap-0.5">
                {Array.from({ length: r.stars }).map((_, i) => (
                  <span key={i} style={{ color: "#C8914A" }}>
                    ★
                  </span>
                ))}
              </div>
              <p className="text-gray-600 leading-relaxed text-sm flex-1">
                &ldquo;{r.text}&rdquo;
              </p>
              <div
                className="flex items-center gap-3 pt-2 border-t"
                style={{ borderColor: "#F5E6D3" }}
              >
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-sm flex-shrink-0"
                  style={{ background: "#2C1810" }}
                >
                  {r.name[0]}
                </div>
                <div>
                  <div className="font-semibold text-sm" style={{ color: "#2C1810" }}>
                    {r.name}
                  </div>
                  <div className="text-xs text-gray-400">{r.date}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Footer ──────────────────────────────────────────────────────────────────
function Footer() {
  return (
    <footer id="footer" style={{ background: "#2C1810" }}>
      <div className="max-w-5xl mx-auto px-4 py-14">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-10">
          {/* Brand */}
          <div className="md:col-span-1">
            <div
              className="text-2xl font-bold text-white mb-3"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              ☕ Trà &amp; Bistro
            </div>
            <p className="text-sm leading-relaxed" style={{ color: "rgba(245,230,211,0.7)" }}>
              Không gian thư giãn giữa lòng thành phố — ẩm thực Việt tinh tế.
            </p>
          </div>

          {/* Hours */}
          <div>
            <h4
              className="font-bold text-sm uppercase tracking-wider mb-4"
              style={{ color: "#C8914A" }}
            >
              Giờ mở cửa
            </h4>
            <div className="space-y-2 text-sm" style={{ color: "rgba(245,230,211,0.8)" }}>
              <div className="flex justify-between gap-4">
                <span>Thứ 2 - Thứ 6</span>
                <span>7:00 - 22:00</span>
              </div>
              <div className="flex justify-between gap-4">
                <span>Thứ 7 - CN</span>
                <span>7:00 - 23:00</span>
              </div>
            </div>
          </div>

          {/* Address */}
          <div>
            <h4
              className="font-bold text-sm uppercase tracking-wider mb-4"
              style={{ color: "#C8914A" }}
            >
              Địa chỉ
            </h4>
            <div className="space-y-1.5 text-sm" style={{ color: "rgba(245,230,211,0.8)" }}>
              <p>123 Lê Lợi, Quận 1</p>
              <p>TP. Hồ Chí Minh</p>
              <p className="mt-3">📞 0901 234 567</p>
              <p>✉️ hello@trabistro.vn</p>
            </div>
          </div>

          {/* Social */}
          <div>
            <h4
              className="font-bold text-sm uppercase tracking-wider mb-4"
              style={{ color: "#C8914A" }}
            >
              Theo dõi chúng tôi
            </h4>
            <div className="space-y-3">
              {[
                { label: "Facebook", icon: "📘" },
                { label: "Instagram", icon: "📸" },
                { label: "Zalo", icon: "💬" },
              ].map((s) => (
                <a
                  key={s.label}
                  href="#"
                  className="flex items-center gap-2 text-sm transition-opacity hover:opacity-70"
                  style={{ color: "rgba(245,230,211,0.8)" }}
                >
                  <span>{s.icon}</span>
                  <span>{s.label}</span>
                </a>
              ))}
            </div>
          </div>
        </div>

        <div
          className="border-t pt-6 text-center text-xs"
          style={{
            borderColor: "rgba(245,230,211,0.15)",
            color: "rgba(245,230,211,0.4)",
          }}
        >
          © 2025 Trà &amp; Bistro. All rights reserved. &nbsp;|&nbsp; Website by{" "}
          <a
            href="https://leo-studio.pages.dev"
            className="hover:opacity-70 underline"
            target="_blank"
            rel="noreferrer"
          >
            Leo Studio
          </a>
        </div>
      </div>
    </footer>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────
export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <MenuSection />
        <BookingForm />
        <Testimonials />
      </main>
      <Footer />
      <ChatBot />
    </>
  );
}
