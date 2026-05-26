"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { mockAuthenticate } from "@/lib/auth";
import { useAppStore } from "@/store/use-app-store";
import { APP_NAME, APP_SUBTITLE } from "@/lib/constants";

export function LoginForm() {
  const router = useRouter();
  const login = useAppStore((s) => s.login);
  const [studentId, setStudentId] = useState("");
  const [displayName, setDisplayName] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);

    const result = await mockAuthenticate(studentId, displayName);

    if (!result.success) {
      setError(result.error ?? "เข้าสู่ระบบไม่สำเร็จ");
      setLoading(false);
      return;
    }

    login(studentId, displayName || "นักเรียน");
    router.push("/character");
  }

  return (
    <div className="animate-fade-in flex flex-1 flex-col justify-center px-4 py-8">
      <div className="mb-8 text-center">
        <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-college-secondary to-college-primary text-3xl shadow-lg">
          🎓
        </div>
        <h1 className="text-2xl font-bold text-college-primary">{APP_NAME}</h1>
        <p className="mt-1 text-sm text-college-muted">{APP_SUBTITLE}</p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="mx-auto w-full max-w-sm space-y-4 rounded-2xl border border-slate-200/80 bg-white/90 p-6 shadow-xl backdrop-blur"
      >
        <div className="rounded-lg bg-amber-50 px-3 py-2 text-xs text-amber-900 border border-amber-100">
          🔒 ระบบจำลอง (Mock Auth) — ใช้รหัส <strong>demo</strong> หรือ{" "}
          <strong>65001234</strong>
        </div>

        <Input
          label="รหัสนักเรียน"
          placeholder="เช่น demo หรือ 65001234"
          value={studentId}
          onChange={(e) => setStudentId(e.target.value)}
          autoComplete="username"
          required
        />

        <Input
          label="ชื่อที่แสดง (ไม่บังคับ)"
          placeholder="ชื่อเล่นของคุณ"
          value={displayName}
          onChange={(e) => setDisplayName(e.target.value)}
          autoComplete="name"
        />

        {error && (
          <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700" role="alert">
            {error}
          </p>
        )}

        <Button type="submit" className="w-full" size="lg" loading={loading}>
          เข้าสู่ระบบ
        </Button>
      </form>

      <p className="mt-6 text-center text-xs text-college-muted">
        ข้อมูลจำลองในเครื่องเท่านั้น ไม่ส่งไปเซิร์ฟเวอร์ภายนอก
      </p>
    </div>
  );
}
