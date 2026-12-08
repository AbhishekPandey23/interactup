import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { InitiativeBrowser, InitiativeBrowserFallback } from "@/components/initiatives/initiative-browser";
import { PageIntro } from "@/components/site/page-intro";
import { FactStrip } from "@/components/site/story";
import { buttonVariants } from "@/components/ui/button";
import { categoryOrder, initiativeList } from "@/lib/content";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Initiatives",
  description: "Every circle, programme and network InteractUp runs: public speaking, wellness, career, startups, creative and social impact.",
};

export default function InitiativesPage() {
  const free = initiativeList.filter((i) => i.cost === "Free").length;
  const areas = categoryOrder.filter((c) => initiativeList.some((i) => i.category === c)).length;
  return (
    <>
      <PageIntro
        path="/initiatives"
        caption={`Initiatives · ${initiativeList.length} circles and programmes`}
        title="Pick your circle."
        pill="circle"
        lead={`${initiativeList.length} circles, programmes and networks. Pick one and apply in two taps, or let us suggest a few.`}
      >
        <Link href="/guide" className={cn(buttonVariants({ size: "lg" }), "h-12 rounded-full px-6 text-base")}>
          Help me choose
        </Link>
        <a href="#browse" className={cn(buttonVariants({ variant: "outline", size: "lg" }), "h-12 rounded-full px-6 text-base")}>
          Browse all
        </a>
      </PageIntro>

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <FactStrip
          facts={[
            { value: initiativeList.length, label: "Initiatives" },
            { value: free, label: "Completely free" },
            { value: areas, label: "Areas, from speaking to startups" },
            { value: "2 taps", label: "To apply" },
          ]}
        />
      </div>

      <div id="browse" className="mx-auto max-w-6xl scroll-mt-20 px-4 pt-14 pb-20 sm:px-6">
        <Suspense fallback={<InitiativeBrowserFallback items={initiativeList} />}>
          <InitiativeBrowser items={initiativeList} />
        </Suspense>
      </div>
    </>
  );
}
