import type { Metadata } from "next";
import TaikyokuApp from "@/components/taikyoku/TaikyokuApp";

const title = "易有太極 — 1から64へ";
const description =
  "太極から両儀、四象、八卦、六十四卦へ。易の生成構造を、触れて学ぶインタラクティブな3D体験。";
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://taikyoku-nine.vercel.app";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/" },
  keywords: ["易有太極", "太極", "陰陽", "四象", "八卦", "六十四卦", "易経"],
  category: "education",
  openGraph: {
    title,
    description,
    url: siteUrl,
    siteName: "易有太極",
    locale: "ja_JP",
    type: "website"
  },
  twitter: { card: "summary_large_image", title, description }
};

export default function HomePage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": ["WebApplication", "LearningResource"],
    name: "易有太極",
    description,
    url: siteUrl,
    inLanguage: "ja",
    applicationCategory: "EducationalApplication",
    operatingSystem: "Web",
    isAccessibleForFree: true,
    educationalUse: "instruction",
    learningResourceType: "interactive 3D learning experience",
    teaches: ["太極から両儀・四象・八卦・六十四卦へ展開する易の生成構造"]
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <TaikyokuApp />
    </>
  );
}
