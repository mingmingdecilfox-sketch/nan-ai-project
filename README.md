# พี่น่านและธันวา — ผู้ช่วยอัจฉริยะวิทยาลัยเทคนิคน่าน

Web Application สำหรับนักเรียนวิทยาลัยเทคนิคน่าน ให้เลือกผู้ช่วย AI สองบุคลิก (**พี่น่าน** และ **ธันวา**) เพื่อถามข้อมูลวิทยาลัยจากฐานความรู้จริง

## เทคโนโลยี

- **Next.js 15** (App Router)
- **TypeScript**
- **Tailwind CSS** (Mobile-First)
- **Zustand** (สถานะผู้ใช้, ตัวละคร, แชท)

## โครงสร้างโปรเจกต์

```
Nan-AI-Project/
├── data/
│   └── college_info.json      # ฐานความรู้วิทยาลัย (แผนก, ติดต่อ, กฎ)
├── src/
│   ├── app/                   # App Router (หน้า + API)
│   │   ├── auth/
│   │   ├── character/
│   │   ├── chat/
│   │   └── api/chat/
│   ├── components/            # UI แยกตามโดเมน
│   │   ├── auth/
│   │   ├── character/
│   │   ├── chat/
│   │   ├── layout/
│   │   └── ui/
│   ├── lib/
│   │   ├── chat-service.ts    # Logic AI + context จาก JSON
│   │   ├── auth.ts            # Mock Auth + validation
│   │   └── constants.ts
│   ├── store/
│   │   └── use-app-store.ts   # Zustand
│   └── types/
└── README.md
```

## วิธีรันโปรเจกต์

### 1. ติดตั้ง Node.js

ติดตั้ง [Node.js](https://nodejs.org/) เวอร์ชัน 18 ขึ้นไป (แนะนำ LTS)

### 2. ติดตั้ง dependencies

```bash
cd Nan-AI-Project
npm install
```

### 3. รันโหมดพัฒนา

```bash
npm run dev
```

เปิดเบราว์เซอร์ที่ [http://localhost:3000](http://localhost:3000)

### 4. Build สำหรับ production

```bash
npm run build
npm start
```

## การใช้งาน (Mock Auth)

| รหัสนักเรียน | หมายเหตุ        |
|-------------|-----------------|
| `demo`      | เข้าได้ทันที    |
| `65001234`  | รหัสตัวอย่าง    |
| `65005678`  | รหัสตัวอย่าง    |

ชื่อแสดงไม่บังคับ — หลังเข้าสู่ระบบเลือก **พี่น่าน** หรือ **ธันวา** แล้วเริ่มแชท

## บุคลิกผู้ช่วย

| ตัวละคร | จุดเด่น |
|---------|---------|
| **พี่น่าน** | สุภาพ เป็นกันเอง — ทะเบียน กิจกรรม กฎระเบียบ |
| **ธันวา** | เนี๊ยบ ชัดเจน — แผนกวิชา เทคนิค เรียนต่อ |

## ฐานความรู้ (Knowledge Base)

แก้ไขข้อมูลวิทยาลัยได้ที่ `data/college_info.json`  
ระบบจะโหลดข้อมูลนี้ใน `src/lib/chat-service.ts` เป็นบริบทก่อนตอบคำถาม

### เชื่อมต่อ LLM จริง (ขั้นตอนถัดไป)

ใน `generateAIReply()` ส่ง `buildKnowledgeContext()` + `systemPrompt` ไปยัง OpenAI / Anthropic API แทน logic แบบ rule-based ปัจจุบัน

## สคริปต์

| คำสั่ง | คำอธิบาย |
|--------|----------|
| `npm run dev` | รัน dev server |
| `npm run build` | Build production |
| `npm start` | รัน production |
| `npm run lint` | ตรวจ ESLint |

## หมายเหตุ

- สถานะแชทและการล็อกอินจำใน `localStorage` ผ่าน Zustand persist
- ไม่มีการส่งรหัสผ่านจริง — เป็น Mock Auth สำหรับพัฒนาและสาธิตเท่านั้น
