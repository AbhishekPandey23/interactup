import { Hero } from "@/components/home/hero";
import { Journey } from "@/components/home/journey";
import { ScrollStatement } from "@/components/home/scroll-statement";
import { StoryBento } from "@/components/home/story-bento";
import { PartnerBand } from "@/components/home/partner-band";
import { homeContent } from "@/lib/content";

// Home tells the story in order: who it is for (hero), why it matters (statement),
// how it works (journey chapters), what is inside (bento), and who else builds with us (partners).
export default function HomePage() {
  const { statement, journey } = homeContent;
  return (
    <>
      <Hero />
      <ScrollStatement text={statement.text} highlight={statement.highlight} />
      <Journey title={journey.title} lead={journey.lead} chapters={journey.chapters} />
      <StoryBento />
      <PartnerBand />
    </>
  );
}
