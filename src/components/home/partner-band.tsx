import { ParallaxImage } from "@/components/motion/parallax-image";
import { Section, SectionHeader } from "@/components/site/section";
import { homeContent, siteContent } from "@/lib/content";
import { BentoGrid, BentoTile, GlowBackdrop, TileText } from "./bento";

export function PartnerBand() {
  const p = homeContent.partners;
  const [members, , campuses] = siteContent.stats;
  return (
    <Section id="partners" className="relative isolate">
      <GlowBackdrop />
      <SectionHeader animated title={p.title} lead={p.lead} />
      <BentoGrid className="mt-8">
        <BentoTile href="/colleges" size="large" tone="solid" label={`For colleges: ${p.college.title}`} className="bg-college p-0 text-background ring-0 sm:p-0">
          <ParallaxImage
            src="/images/immersion/market-challenge.jpg"
            alt=""
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="h-56 shrink-0 sm:h-64 lg:h-auto lg:flex-1"
            strength={8}
          />
          <TileText title={p.college.title} body={p.college.body} className="p-5 sm:p-6" />
        </BentoTile>
        <BentoTile href="/brands" size="wide" tone="solid" label={`For brands: ${p.brand.title}`} className="bg-brand text-background ring-0">
          <div aria-hidden className="flex gap-6 font-heading font-bold">
            <span>
              <span className="block text-3xl sm:text-4xl">
                {members.value.toLocaleString("en-IN")}
                {members.suffix}
              </span>
              <span className="text-xs font-medium opacity-80">students</span>
            </span>
            <span>
              <span className="block text-3xl sm:text-4xl">
                {campuses.value}
                {campuses.suffix}
              </span>
              <span className="text-xs font-medium opacity-80">campuses</span>
            </span>
          </div>
          <TileText title={p.brand.title} body={p.brand.body} className="mt-auto pt-4" />
        </BentoTile>
        <BentoTile href="/founders" size="wide" tone="solid" label={`For founders: ${p.founder.title}`} className="bg-founder-soft text-founder ring-0">
          <div aria-hidden className="flex items-center gap-2">
            {p.founder.steps.map((step, i) => (
              <span key={step} className="flex items-center gap-2">
                <span className="rounded-full bg-founder px-3 py-1 text-xs font-semibold text-background transition-transform duration-300 group-hover/tile:-translate-y-0.5" style={{ transitionDelay: `${i * 60}ms` }}>
                  {step}
                </span>
                {i < p.founder.steps.length - 1 && <span className="h-px w-4 bg-founder/40" />}
              </span>
            ))}
          </div>
          <TileText title={p.founder.title} body={p.founder.body} className="mt-auto pt-4" />
        </BentoTile>
      </BentoGrid>
    </Section>
  );
}
