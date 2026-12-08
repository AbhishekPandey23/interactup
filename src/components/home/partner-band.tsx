import Image from "next/image";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { Section } from "@/components/site/section";
import { cn } from "@/lib/utils";

export function PartnerBand() {
  return (
    <Section>
      <div className="grid gap-4 lg:grid-cols-[1.4fr_1fr]">
        <div className="grid overflow-hidden rounded-3xl bg-college text-background sm:grid-cols-2">
          <div className="p-8">
            <h2 className="text-2xl font-bold text-balance sm:text-3xl">Send your students to New Delhi</h2>
            <p className="mt-2 text-background/85">
              The University Immersion Program: 2 to 7 days of live market challenges, workshops and observed leadership.
            </p>
            <Link href="/colleges" className={cn(buttonVariants({ variant: "secondary", size: "lg" }), "mt-6 h-11 rounded-full px-5")}>
              For colleges
            </Link>
          </div>
          <div className="relative min-h-48">
            <Image
              src="/images/immersion/market-challenge.jpg"
              alt="Students planning together at a table in a Delhi heritage courtyard"
              fill
              sizes="(min-width: 1024px) 30vw, (min-width: 640px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
        <div className="grid gap-4">
          <div className="rounded-3xl bg-brand p-8 text-background">
            <h2 className="text-2xl font-bold text-balance">Reach India&apos;s next leaders</h2>
            <p className="mt-2 text-background/85">Sponsor showcases and host leader talks across 45+ campuses.</p>
            <Link href="/brands" className={cn(buttonVariants({ variant: "secondary", size: "lg" }), "mt-5 h-11 rounded-full px-5")}>
              For brands
            </Link>
          </div>
          <div className="rounded-3xl bg-founder-soft p-8 text-founder">
            <h2 className="text-2xl font-bold text-balance">Building something?</h2>
            <p className="mt-2 text-founder-soft-foreground">Weekly check-ins, co-founder matching and pitch practice.</p>
            <Link href="/founders" className={cn(buttonVariants({ size: "lg" }), "mt-5 h-11 rounded-full bg-founder px-5 text-background hover:bg-founder/90")}>
              For founders
            </Link>
          </div>
        </div>
      </div>
    </Section>
  );
}
