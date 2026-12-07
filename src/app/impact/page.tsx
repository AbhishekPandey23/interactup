import type { Metadata } from "next";
import { BuildingNote, PageIntro } from "@/components/site/page-intro";

export const metadata: Metadata = { title: "Impact" };

export default function ImpactPage() {
  return (
    <>
      <PageIntro title="Impact" lead="What InteractUp has built across India." />
      <BuildingNote day="Day 5 (Dec 8)" what="Achievements, gallery and testimonials." />
    </>
  );
}
