import type { Metadata } from "next";
import "./globals.css";
import "./taikyoku.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://taikyoku-nine.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "易有太極 — 1から64へ",
  description:
    "太極から両儀、四象、八卦、六十四卦へ。易の生成構造を、触れて学ぶインタラクティブな3D体験。",
  applicationName: "易有太極",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ja">
      <body>{children}</body>
    </html>
  );
}
