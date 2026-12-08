import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { InitiativeBrowser, InitiativeBrowserFallback } from "@/components/initiatives/initiative-browser";
import { PageIntro } from "@/components/site/page-intro";
import { initiativeList } from "@/lib/content";

export const metadata: Metadata = {
  title: "Initiatives",
  description: "Every circle, programme and network InteractUp runs: public speaking, wellness, career, startups, creative and social impact.",
};

export default function InitiativesPage() {
  return (
    <>
      <PageIntro
        title="Initiatives"
        lead={`${initiativeList.length} circles, programmes and networks. Pick one and apply in two taps, or let us suggest a few.`}
      >
        <Link href="/guide" className="text-sm font-semibold text-primary hover:underline">
          Not sure? Answer 3 questions and we will suggest some
        </Link>
      </PageIntro>
      <div className="mx-auto max-w-6xl px-4 pb-20 sm:px-6">
        <Suspense fallback={<InitiativeBrowserFallback items={initiativeList} />}>
          <InitiativeBrowser items={initiativeList} />
        </Suspense>
      </div>
    </>
  );
}
