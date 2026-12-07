import type { Metadata } from "next";
import { BuildingNote, PageIntro } from "@/components/site/page-intro";

export const metadata: Metadata = { title: "For Brands" };

export default function ForBrandsPage() {
  return (
    <>
      <PageIntro title="For Brands" lead="Reach 5,000+ ambitious students across 45+ colleges." />
      <BuildingNote day="Day 3 (Dec 6)" what="Audience numbers, sponsorship tiers, past showcases and an inquiry form saved to Supabase." />
    </>
  );
}
