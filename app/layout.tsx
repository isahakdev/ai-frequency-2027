import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AI Frequency 2027 — Tune Into the New Year of AI | এআই ফ্রিকোয়েন্সি ২০২৭",
  description:
    "An interactive radio tuner for the AI stories of 1 January 2027: Grok 5 beta, River-1-Base, Qwen-Audio-4, NVIDIA Dory2.0, privacy and coding-tool news, robotics and January changes — with sources, dates and honest claim labels. English and Bengali.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
