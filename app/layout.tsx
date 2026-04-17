import Navbar from "./components/Navbar";
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "이담 스튜디오",
  description: "감성 사진 스튜디오 - 웨딩, 프로필, 증명사진 촬영",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="ko"
      className={`${geistSans.variable} ${geistMono.variable}`}
    >
      <body className="bg-[#f8f5f2] text-black">
        
        {/* 상단 메뉴 */}
        <Navbar />

        {/* 페이지 내용 */}
        <main>{children}</main>

      </body>
    </html>
  );
}