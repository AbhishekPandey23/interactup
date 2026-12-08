import { Hero } from "@/components/home/hero";
import { RolePicker } from "@/components/home/role-picker";
import { StoryBento } from "@/components/home/story-bento";
import { PartnerBand } from "@/components/home/partner-band";
import { roleList } from "@/lib/content";

export default function HomePage() {
  return (
    <>
      <Hero />
      <RolePicker roles={roleList} />
      <StoryBento />
      <PartnerBand />
    </>
  );
}
