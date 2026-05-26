import Navbar from "@/components/Navbar";
import HeroContent from "@/components/HeroContent";
import AboutSection from "@/components/AboutSection";
import StatsSection from "@/components/StatsSection";
import MenuSection from "@/components/MenuSection";
import BookingSection from "@/components/BookingSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import ChatBot from "@/components/ChatBot";

export default function Home() {
  return (
    <main style={{ background: "var(--bg-primary)", color: "var(--text-primary)" }}>
      <Navbar />

      {/* Hero */}
      <section className="relative hero-bg">
        <HeroContent />
      </section>

      <AboutSection />
      <StatsSection />
      <MenuSection />
      <BookingSection />
      <TestimonialsSection />

      {/* Footer */}
      <footer
        id="contact"
        style={{
          background: "#080604",
          borderTop: "1px solid var(--border)",
        }}
      >
        <div className="max-w-7xl mx-auto px-8 py-16">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
            {/* Brand */}
            <div>
              <div
                style={{
                  fontFamily: "var(--font-cormorant), Georgia, serif",
                  fontSize: "20px",
                  letterSpacing: "0.15em",
                  textTransform: "uppercase",
                  color: "var(--text-primary)",
                }}
              >
                <span style={{ color: "var(--accent-gold)" }}>✦</span> Trà &amp; Bistro
              </div>
              <p
                className="mt-4 max-w-xs"
                style={{
                  fontFamily: "var(--font-cormorant), Georgia, serif",
                  fontStyle: "italic",
                  fontSize: "16px",
                  color: "var(--text-muted)",
                  lineHeight: 1.6,
                }}
              >
                Nơi mỗi tách trà kể một câu chuyện — một góc Sài Gòn lặng lẽ và
                tinh tế.
              </p>
            </div>

            {/* Hours */}
            <div>
              <h4
                style={{
                  fontFamily: "var(--font-inter), sans-serif",
                  fontSize: "11px",
                  color: "var(--accent-gold)",
                  letterSpacing: "0.2em",
                  textTransform: "uppercase",
                  marginBottom: "16px",
                }}
              >
                Giờ mở cửa
              </h4>
              <div
                style={{
                  fontFamily: "var(--font-inter), sans-serif",
                  fontSize: "13px",
                  color: "var(--text-muted)",
                  lineHeight: 2,
                }}
              >
                T2 – T6: 7:00 – 22:00
                <br />
                T7 – CN: 7:00 – 23:00
              </div>
            </div>

            {/* Address */}
            <div>
              <h4
                style={{
                  fontFamily: "var(--font-inter), sans-serif",
                  fontSize: "11px",
                  color: "var(--accent-gold)",
                  letterSpacing: "0.2em",
                  textTransform: "uppercase",
                  marginBottom: "16px",
                }}
              >
                Địa chỉ
              </h4>
              <div
                style={{
                  fontFamily: "var(--font-inter), sans-serif",
                  fontSize: "13px",
                  color: "var(--text-muted)",
                  lineHeight: 2,
                }}
              >
                123 Lê Lợi, Quận 1, TP.HCM
                <br />
                0901 234 567
                <br />
                hello@trabistro.vn
              </div>
            </div>

            {/* Social */}
            <div>
              <h4
                style={{
                  fontFamily: "var(--font-inter), sans-serif",
                  fontSize: "11px",
                  color: "var(--accent-gold)",
                  letterSpacing: "0.2em",
                  textTransform: "uppercase",
                  marginBottom: "16px",
                }}
              >
                Theo dõi
              </h4>
              <div
                className="flex flex-col gap-2"
                style={{
                  fontFamily: "var(--font-inter), sans-serif",
                  fontSize: "13px",
                  color: "var(--text-muted)",
                }}
              >
                <a href="#" className="hover:text-[var(--text-primary)] transition-colors">
                  Facebook
                </a>
                <a href="#" className="hover:text-[var(--text-primary)] transition-colors">
                  Instagram
                </a>
                <a href="#" className="hover:text-[var(--text-primary)] transition-colors">
                  Zalo
                </a>
              </div>
            </div>
          </div>

          <div
            className="mt-12 pt-6 text-center"
            style={{
              borderTop: "1px solid var(--border)",
              fontFamily: "var(--font-inter), sans-serif",
              fontSize: "12px",
              color: "var(--text-muted)",
            }}
          >
            © 2025 Trà &amp; Bistro — Website by Leo Studio
          </div>
        </div>
      </footer>

      <ChatBot />
    </main>
  );
}
