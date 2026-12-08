import { ChapterCarousel } from "@/components/home/chapter-carousel";
import { Faq } from "@/components/home/faq";
import { Hero } from "@/components/home/hero";
import { JoinDrop } from "@/components/home/join-drop";
import { Journey } from "@/components/home/journey";
import { Doodles } from "@/components/site/doodles";
import { homeContent, siteContent } from "@/lib/content";

// Home follows one story, like a chaptered product site: the promise (hero and its dial), how it works
// (the member journey), what you can join (picture carousel), good questions (FAQ), and the closing call to join.
export default function HomePage() {
  const { journey, chapters, faq, joinDrop } = homeContent;
  return (
    <>
      <Hero />
      <Journey title={journey.title} lead={journey.lead} chapters={journey.chapters} />

      <section aria-labelledby="chapters-title" className="relative overflow-hidden py-20 sm:py-28">
        <Doodles
          items={[
            { kind: "plane", tone: "primary", className: "left-[22%] top-[48%] hidden md:block" },
            { kind: "sparkle", tone: "violet", className: "right-[16%] top-[10%]" },
          ]}
        />
        <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6">
          <h2 id="chapters-title" className="text-6xl leading-[0.92] text-balance sm:text-8xl">
            {chapters.title}
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-lg text-muted-foreground">{chapters.lead}</p>
        </div>
        <div className="relative mt-14">
          <ChapterCarousel items={chapters.items} />
        </div>
      </section>

      <section className="relative overflow-hidden">
        <Doodles
          items={[
            { kind: "plane", tone: "primary", className: "left-[8%] top-[6%]" },
            { kind: "plane", tone: "violet", flip: true, className: "left-[46%] top-[40%] hidden lg:block" },
          ]}
        />
        <div className="relative mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28">
          <Faq content={faq} />
        </div>
      </section>

      <JoinDrop content={joinDrop} href={siteContent.links.whatsappCommunity} />
    </>
  );
}
