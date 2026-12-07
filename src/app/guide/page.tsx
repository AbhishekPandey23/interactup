import type { Metadata } from "next";
import { BuildingNote, PageIntro } from "@/components/site/page-intro";

export const metadata: Metadata = { title: "AI Guide" };

export default function AIGuidePage() {
  return (
    <>
      <PageIntro title="AI Guide" lead="Tell us about yourself and get the initiatives that fit you, plus a ready-to-send message to join." />
      <BuildingNote day="Day 4 (Dec 7)" what="Chat backed by the Gemini API, with a rule-based fallback." />
    </>
  );
}
