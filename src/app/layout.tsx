import type { Metadata, Viewport } from "next";
import { Sarabun } from "next/font/google";
import "./globals.css";

const sarabun = Sarabun({
  subsets: ["thai", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sarabun",
  display: "swap",
});

export const metadata: Metadata = {
  title: "พี่น่านและธันวา | ผู้ช่วยอัจฉริยะ วท.น่าน",
  description:
    "ผู้ช่วยอัจฉริยะวิทยาลัยเทคนิคน่าน — เลือกพี่น่านหรือธันวาเพื่อถามเรื่องทะเบียน แผนกวิชา และข้อมูลวิทยาลัย",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  themeColor: "#1e3a5f",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="th" className={sarabun.variable}>
      <body className="font-sans min-h-dvh">{children}</body>
    </html>
  );
}
