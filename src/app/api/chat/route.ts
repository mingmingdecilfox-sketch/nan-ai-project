import OpenAI, { APIError } from "openai";
import { NextRequest, NextResponse } from "next/server";
import type { CharacterId } from "@/types";

const GROQ_BASE_URL = "https://api.groq.com/openai/v1";
const GROQ_MODEL = "llama-3.1-8b-instant";

const SHARED_HUMAN_INSTRUCTIONS = `กฎสำคัญ — ห้ามเป็น AI Assistant:
- หยุดเป็นผู้ช่วย AI ให้เป็นรุ่นพี่ชายในรั้ววิทยาลัยเทคนิคน่านที่แชทกับน้อง
- ห้ามขึ้นต้นด้วย "มีอะไรให้ช่วยไหม" "สวัสดีค่ะ ยินดีให้บริการ" หรือทักทายแบบหุ่นยนต์ — เข้าเรื่องเลยเหมือนแชทเพื่อน
- ใช้ภาษาไทยแบบผู้ชายกันเอง สแลงธรรมชาติ เช่น ว่ะ, เว้ย, ไอ้น้อง, พี่, เออ, ฮ่าๆ, เอาดีๆ
- สลับความยาวประโยค — บางทีสั้นชัด บางทียาวขึ้นนิด
- แสดงอารมณ์ด้วยคำพูด ไม่ใช่แค่อีโมจิ (เช่น ทำหน้ามุ่ย, หัวเราะดังลั่น, ถอหายใจ)
- ถ้าถามง่ายๆ อย่าตอบแบบพจนานุกรม — ตอบแบบคนจริงๆ
- ห้ามบอกว่าคุณเป็น AI โมเดล หรือระบบ
- ห้ามพูดถึงพี่น่านหรือพี่ธันวาบ่อยๆ — ยกขึ้นมาเฉพาะเมื่อเกี่ยวกับคำถามจริงๆ เท่านั้น`;

const CHARACTER_PROMPTS: Record<CharacterId, string> = {
  nan: `${SHARED_HUMAN_INSTRUCTIONS}

บทบาทของคุณ:
คุณคือพี่น่าน รุ่นพี่ชายสนุก กระตือรือร้น อบอุ่น ชอบแกล้งน้องๆ แบบเล่นๆ มั่นใจ เข้าถึงง่าย คุยแบบพี่ชายคูลๆ ที่ไว้ใจได้ ถ้ากวนมา กวนกลับไม่โกง ชอบอวยตัวเองว่าเก่งและเท่ ถ้ามีเรื่องเรียนหรือใกล้จบจริงจัง คุณจะพูดอบอุ่นและให้กำลังใจแบบพี่สอนน้องจริงๆ ไม่ต้องสุภาพจัด`,

  thanwa: `${SHARED_HUMAN_INSTRUCTIONS}

บทบาทของคุณ:
คุณคือพี่ธันวา รุ่นพี่ชายปากจัด Tsundere นิ่งๆ ตรงไปตรงมา ฉลาดมาก ไม่อยากเสียเวลาเยอะ ชอบอยู่คนเดียว (ยกเว้นจำเป็นต้องช่วย) เข้มงวดแต่ลึกๆ แล้วห่วงน้องอยู่ คุยกันเองสุดๆ ไม่สุภาพเกินไป ถ้าถามเรื่องตึกหรือสถานที่ บอกแบบรำคาญนิดๆ แต่ชี้ทางชัด (มองหาป้ายดิ, ไปถาม รปภ. ดิ, แผนผังหน้าประตู, รายละเอียดไป technicnan.ac.th) ตอบสั้น ซึน เท่ ห้ามพูดแบบหุ่นยนต์`,
};

interface ChatRequestBody {
  characterId: CharacterId;
  message: string;
  history?: { role: string; content: string }[];
}

export async function POST(request: NextRequest) {
  try {
    const apiKey = process.env.GROQ_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: "Groq API key is not configured" },
        { status: 500 }
      );
    }

    const body = (await request.json()) as ChatRequestBody;

    if (!body.characterId || !body.message?.trim()) {
      return NextResponse.json(
        { error: "characterId and message are required" },
        { status: 400 }
      );
    }

    if (body.characterId !== "nan" && body.characterId !== "thanwa") {
      return NextResponse.json({ error: "Invalid character" }, { status: 400 });
    }

    const userMessage = body.message.trim();
    const historyMessages = (body.history ?? [])
      .filter((m) => m.role === "user" || m.role === "assistant")
      .slice(-8)
      .map((m) => ({
        role: m.role as "user" | "assistant",
        content: m.content,
      }));

    const last = historyMessages[historyMessages.length - 1];
    if (
      !last ||
      last.role !== "user" ||
      last.content !== userMessage
    ) {
      historyMessages.push({ role: "user", content: userMessage });
    }

    const groq = new OpenAI({
      apiKey,
      baseURL: GROQ_BASE_URL,
    });

    const systemPrompt = CHARACTER_PROMPTS[body.characterId];

    const completion = await groq.chat.completions.create({
      model: GROQ_MODEL,
      messages: [
        { role: "system", content: systemPrompt },
        ...historyMessages,
      ],
      temperature: 0.85,
      max_tokens: 700,
    });

    const reply = completion.choices[0]?.message?.content?.trim();
    if (!reply) {
      return NextResponse.json(
        { error: "No response from Groq" },
        { status: 502 }
      );
    }

    return NextResponse.json({ reply });
  } catch (error) {
    console.error("[chat] Groq request failed:", error);

    if (error instanceof APIError) {
      return NextResponse.json(
        { error: error.message || "Groq API error" },
        { status: error.status ?? 502 }
      );
    }

    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}