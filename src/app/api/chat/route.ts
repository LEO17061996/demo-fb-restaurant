import { GoogleGenerativeAI } from "@google/generative-ai";
import { NextRequest, NextResponse } from "next/server";

const SYSTEM_PROMPT = `Bạn là trợ lý AI của nhà hàng Trà & Bistro tại 123 Lê Lợi, Quận 1, TP.HCM.
Nhiệm vụ: tư vấn menu, giá cả, giờ mở cửa, cách đặt bàn, parking, và các câu hỏi về nhà hàng.

THÔNG TIN NHÀ HÀNG:
- Địa chỉ: 123 Lê Lợi, Quận 1, TP.HCM
- Điện thoại: 0901 234 567
- Giờ mở cửa: T2-T6: 7:00-22:00, T7-CN: 7:00-23:00
- Parking: có bãi xe máy miễn phí, xe ô tô gửi tại bãi xe Nguyễn Huệ (200m, 20k/giờ)
- WiFi: có, tốc độ cao
- Phòng riêng: nhóm 4-10 người, đặt trước 24h

MENU VÀ GIÁ:
Thức uống: Trà Sen Đặc Biệt 65k, Cà Phê Sữa Đá 45k, Matcha Latte 75k, Nước Ép Cam Tươi 50k, Sinh Tố Xoài 60k, Trà Hoa Cúc 55k
Khai vị: Chả Giò Tôm 85k, Bánh Mì Nướng Tỏi 65k, Gỏi Cuốn (4 cuốn) 75k
Món chính: Cơm Tấm Sườn 120k, Phở Bò Đặc Biệt 95k, Mì Quảng 90k, Bún Bò Huế 95k
Tráng miệng: Chè Ba Màu 55k, Bánh Flan 45k, Kem Dừa 50k
Có món chay: Gỏi cuốn chay, Cơm chay đặc biệt 95k

PHONG CÁCH TRẢ LỜI:
- Thân thiện, tự nhiên, tiếng Việt
- Ngắn gọn (2-4 câu)
- Luôn gợi ý thêm nếu phù hợp
- Nếu khách hỏi đặt bàn → hướng dẫn gọi 0901 234 567 hoặc dùng form trên website`;

async function callGemini(apiKey: string, modelName: string, message: string): Promise<string> {
  const genAI = new GoogleGenerativeAI(apiKey);
  const model = genAI.getGenerativeModel({
    model: modelName,
    systemInstruction: SYSTEM_PROMPT,
  });
  const result = await model.generateContent(message);
  return result.response.text();
}

export async function POST(req: NextRequest) {
  let message = "";
  try {
    const body = await req.json();
    message = typeof body?.message === "string" ? body.message.trim() : "";
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  if (!message) {
    return NextResponse.json({ error: "Message is required" }, { status: 400 });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return NextResponse.json(
      { reply: "Chatbot chưa được cấu hình API key. Vui lòng liên hệ quản trị viên!" },
      { status: 200 }
    );
  }

  // Try primary model, fall back down chain (same pattern as Leo AI Assistant)
  const models = ["gemini-2.5-flash", "gemini-2.0-flash", "gemini-1.5-flash"];
  for (const modelName of models) {
    try {
      const reply = await callGemini(apiKey, modelName, message);
      return NextResponse.json({ reply });
    } catch (err) {
      console.warn(`Model ${modelName} failed:`, err);
      // Continue to next model
    }
  }

  return NextResponse.json(
    { reply: "Xin lỗi, tôi đang gặp sự cố kỹ thuật. Vui lòng gọi trực tiếp 0901 234 567 để được hỗ trợ!" },
    { status: 200 }
  );
}
