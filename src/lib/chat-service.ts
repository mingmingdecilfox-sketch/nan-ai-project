import {
  buildSystemPrompt,
  getPersona,
  PERSONAS,
} from "@/lib/character-personas";
import type { CharacterId } from "@/types";

type HistoryMessage = { role: string; content: string };

function normalize(text: string): string {
  return text.toLowerCase().replace(/\s+/g, "");
}

function extractFromKnowledge(
  collegeKnowledge: string,
  userMessage: string
): string {
  const q = normalize(userMessage);
  const lines = collegeKnowledge.split("\n");
  const hits: string[] = [];

  const pushSection = (keyword: RegExp) => {
    let inSection = false;
    const section: string[] = [];
    for (const line of lines) {
      if (line.startsWith("## ") && keyword.test(line)) {
        inSection = true;
        section.push(line);
        continue;
      }
      if (inSection && line.startsWith("## ")) break;
      if (inSection && line.trim()) section.push(line);
    }
    if (section.length) hits.push(section.join("\n"));
  };

  if (/สมัคร|ทะเบียน|เอกสาร|ค่าเล่า|รับสมัคร/.test(q)) {
    pushSection(/สมัคร|ทะเบียน/);
  }
  if (/แผนก|สาขา|เรียน|วิชา|คอม|ไฟฟ้า|ยนต์/.test(q)) {
    pushSection(/แผนก/);
  }
  if (/กิจกรรม|ชมรม|ลูกเสือ|skills/.test(q)) {
    pushSection(/กิจกรรม/);
  }
  if (/กฎ|ระเบียบ|แต่งกาย|มือถือ/.test(q)) {
    pushSection(/กฎ/);
  }
  if (/เรียนต่อ|ทุน|ฝึกงาน|สหกิจ/.test(q)) {
    pushSection(/เรียนต่อ/);
  }
  if (/ติดต่อ|ที่อยู่|โทร|อีเมล|เว็บ|ชื่อวิทยาลัย|วิทยาลัย/.test(q)) {
    pushSection(/ข้อมูลทั่วไป|ทั่วไป/);
  }

  if (hits.length) return [...new Set(hits)].join("\n\n");

  const tokens = q.match(/[\u0E00-\u0E7Fa-z]{3,}/g) ?? [];
  const keywordLines = lines.filter((line) => {
    const n = normalize(line);
    return n.length > 4 && tokens.some((t) => n.includes(t));
  });

  if (keywordLines.length) {
    return keywordLines.slice(0, 12).join("\n");
  }

  return "";
}

function handleSmallTalk(
  characterId: CharacterId,
  userMessage: string
): string | null {
  const q = normalize(userMessage);

  if (/^(สวัสดี|หวัดดี|hello|hi|hey|ฮัลโหล|ฮello)/.test(q)) {
    return getPersona(characterId).greeting;
  }

  if (/^(ไง|ว่าไง|ว่าไร|หวัดดี|ดีป่าว|ดีมั้ย)/.test(q)) {
    return characterId === "nan"
      ? "ไงจ้าน้อง~ 🌸 พี่น่านสบายดีมากกเลยย น้องล่ะ วันนี้เป็นไงบ้างง? ทำอะไรอยู่เอ่ย~ ✨"
      : "ว่าไง~ 😎 ผมสบายดีครับ นายล่ะ วันนี้โลดแล้วหรือยัง busy อยู่? คุยได้เต็มที่นะ 555";
  }

  if (/ทำไร|ทำอะไร|ทำไง|อยู่ไร|อยู่อะไร|ทำไรอยู่|อยู่ไหน/.test(q)) {
    return characterId === "nan"
      ? "พี่กำลังนั่งดูแลน้องๆ อยู่หน้าจอนี่แหละค่ะ~ 💻✨ น้องล่ะ ตอนนี้เรียนอยู่ หรือพักผ่อนอยู่เอ่ย? เล่าให้พี่ฟังได้นะคะ 🌸"
      : "ตอนนี้ผม online ช่วยตอบคำถามอยู่ครับ~ ว่าแต่นายล่ะ กำลังโค้ดอยู่ป่าว หรือแอบเล่นเกมอยู่ 555 บอกมาได้เลย";
  }

  if (/เป็นไง|เป็นอย่างไร|สบายดี|ดีมั้ย|ดีไหม/.test(q)) {
    return characterId === "nan"
      ? "พี่สบายดีมากกค่ะ ขอบคุณที่ถามนะ~ 🥰 น้องเป็นไงบ้าง มีอะไรให้พี่ช่วยไหม จะคุยเล่นหรือถามเรื่องวิทยาลัยก็ได้หมดเลยย~"
      : "โอเคดีครับ ขอบคุณที่ทัก~ นายเป็นไงบ้าง มีอะไรให้ช่วยไหม จะถามเรื่องแผนกหรือแค่คุยเล่นก็ได้นะ";
  }

  if (/เบื่อ|เหนื่อย|ง่วง|เซ็ง|เครียด|แย่|หิว/.test(q)) {
    return characterId === "nan"
      ? "อุ๊ยย น้องเหนื่อยเหรอ~ 🥺 พักสักนิดก่อนนะคะ กินของอร่อยๆ แล้วค่อยกลับมาคุยกับพี่ได้เลยย~ พี่อยู่ตรงนี้เสมอนะ 💕"
      : "เข้าใจเลยครับ บางวันก็ burnout ได้~ พักก่อน ดื่มน้ำ แล้วค่อยกลับมา ถ้าอยากระบายหรือถามเรื่องเรียน ผมว่างอยู่ 555";
  }

  if (/ขอบคุณ|thank|thanks|love|รัก|เก่ง|เจ๋ง/.test(q)) {
    return characterId === "nan"
      ? "ยิ้มกว้างเลยย~ 🌸✨ น้องเก่งมากกค่ะ พี่ดีใจที่ช่วยได้นะ มีอะไรถามต่อได้เสมอเลยย~ 💕"
      : "เยี่ยมครับ~ ขอบคุณที่ชม 555 มีอะไรถามต่อได้ตลอด ไม่ต้องเกรง";
  }

  if (/555|ฮา|ตลก|มุก/.test(q)) {
    return characterId === "nan"
      ? "ฮ่าๆๆ น้องขี้เล่นน่ารักมากก~ 😆✨ มาคุยต่อได้เลยนะคะ พี่ชอบบรรยากาศแบบนี้มากก~"
      : "555 โดนมุกนายแล้วครับ~ ต่อได้เลย อยากคุยเรื่องไหนก็ยิงมา";
  }

  return null;
}

async function callOpenAI(
  systemPrompt: string,
  userMessage: string,
  history: HistoryMessage[]
): Promise<string | null> {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) return null;

  const messages: { role: "system" | "user" | "assistant"; content: string }[] =
    [
      { role: "system", content: systemPrompt },
      ...history
        .filter((m) => m.role === "user" || m.role === "assistant")
        .slice(-8)
        .map((m) => ({
          role: m.role as "user" | "assistant",
          content: m.content,
        })),
      { role: "user", content: userMessage },
    ];

  try {
    const res = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: process.env.OPENAI_MODEL ?? "gpt-4o-mini",
        messages,
        temperature: 0.85,
        max_tokens: 700,
      }),
    });

    if (!res.ok) return null;

    const data = (await res.json()) as {
      choices?: { message?: { content?: string } }[];
    };
    const text = data.choices?.[0]?.message?.content?.trim();
    return text || null;
  } catch {
    return null;
  }
}

function wrap(characterId: CharacterId, text: string): string {
  if (characterId === "nan") {
    return text.replace(/ครับ/g, "ค่ะ").replace(/นะครับ/g, "นะคะ");
  }
  return text.replace(/ค่ะ/g, "ครับ").replace(/นะคะ/g, "นะครับ");
}

function formatCollegeAnswer(
  characterId: CharacterId,
  snippet: string
): string {
  const prefix =
    characterId === "nan"
      ? "พี่สรุปจากข้อมูลวิทยาลัยให้นะคะ~ 📚✨\n\n"
      : "จากข้อมูลวิทยาลัย สรุปให้แบบนี้ครับ~ 💡\n\n";
  return wrap(characterId, prefix + snippet);
}

/**
 * Generates a reply using OpenAI when OPENAI_API_KEY is set,
 * otherwise uses persona-aware rule-based responses with college-info.txt.
 */
export async function generateAIReply(
  characterId: CharacterId,
  userMessage: string,
  conversationHistory: HistoryMessage[] = [],
  collegeKnowledge = ""
): Promise<string> {
  const systemPrompt = buildSystemPrompt(characterId, collegeKnowledge);

  const llmReply = await callOpenAI(
    systemPrompt,
    userMessage,
    conversationHistory
  );
  if (llmReply) return llmReply;

  await new Promise((r) => setTimeout(r, 350 + Math.random() * 350));

  const smallTalk = handleSmallTalk(characterId, userMessage);
  if (smallTalk) return smallTalk;

  const snippet = extractFromKnowledge(collegeKnowledge, userMessage);
  if (snippet) return formatCollegeAnswer(characterId, snippet);

  const q = normalize(userMessage);
  if (/แผนก|สาขา/.test(q) && collegeKnowledge) {
    const deptLines = collegeKnowledge
      .split("\n")
      .filter((l) => l.trim().startsWith("- แผนก"))
      .join("\n");
    if (deptLines) {
      return wrap(
        characterId,
        `แผนกวิชาที่เปิดสอนมีประมาณนี้ค่ะ/ครับ:\n${deptLines}\n\nถามรายละเอียดแผนกไหนก็ได้นะ~`
      );
    }
  }

  return wrap(
    characterId,
    characterId === "nan"
      ? "อืม~ คำถามนี้พี่ยังไม่เจอในไฟล์ข้อมูลชัดๆ ค่ะ 🌸 ลองถามใหม่หรือถามเรื่องทะเบียน กิจกรรม แผนก ก็ได้นะ~ หรือจะคุยเล่นกับพี่ก่อนก็ได้เช่นกันน~ ✨"
      : "คำถามนี้ยังไม่ match กับข้อมูลในไฟล์ชัดเท่าไหร่ครับ~ ลองถามเรื่องแผนก เทค เรียนต่อ หรือทักมาคุยเล่นก่อนก็ได้ 555 👍"
  );
}

export function getGreeting(characterId: CharacterId): string {
  return PERSONAS[characterId].greeting;
}

export function getKnowledgeContext(collegeKnowledge: string): string {
  return collegeKnowledge;
}
