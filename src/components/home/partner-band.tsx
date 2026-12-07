import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function PartnerBand() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-3xl bg-indigo-600 p-8 text-white">
          <h2 className="text-2xl font-bold sm:text-3xl">Bring InteractUp to your campus</h2>
          <p className="mt-2 text-white/80">Start a chapter and give your students a community that runs all year.</p>
          <Link href="/colleges" className={cn(buttonVariants({ variant: "secondary", size: "lg" }), "mt-6 rounded-full px-5")}>
            For colleges
          </Link>
        </div>
        <div className="rounded-3xl bg-emerald-700 p-8 text-white">
          <h2 className="text-2xl font-bold sm:text-3xl">Reach India&apos;s next leaders</h2>
          <p className="mt-2 text-white/80">Sponsor competitions and campus activations across 45+ colleges.</p>
          <Link href="/brands" className={cn(buttonVariants({ variant: "secondary", size: "lg" }), "mt-6 rounded-full px-5")}>
            For brands
          </Link>
        </div>
      </div>
    </section>
  );
}
