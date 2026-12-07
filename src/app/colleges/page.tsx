import type { Metadata } from "next";
import { BuildingNote, PageIntro } from "@/components/site/page-intro";

export const metadata: Metadata = { title: "For Colleges" };

export default function ForCollegesPage() {
  return (
    <>
      <PageIntro title="For Colleges" lead="Start an InteractUp chapter on your campus." />
      <BuildingNote day="Day 3 (Dec 6)" what="Chapter benefits, the steps to start one, and an inquiry form saved to Supabase." />
    </>
  );
}
