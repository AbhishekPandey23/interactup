import type { Metadata } from "next";
import { PageIntro } from "@/components/site/page-intro";
import { FactStrip, SpecList } from "@/components/site/story";

export const metadata: Metadata = {
  title: "Privacy",
  description: "What this website collects and how InteractUp uses it.",
};

const sections = [
  {
    title: "Forms on this site",
    body: "When you submit the college, brand, volunteer or contact form, your details are saved in InteractUp's database (hosted by Supabase) and WhatsApp opens with them filled in. Only the InteractUp team can read them. We use them only to reply to you and never sell or share them.",
  },
  {
    title: "Google Forms and WhatsApp groups",
    body: "Initiative sign-ups use Google Forms and WhatsApp groups run by InteractUp. Google's and WhatsApp's own privacy policies apply there.",
  },
  {
    title: "Speaker booth microphone",
    body: "The 30-second speaker booth asks for your microphone only after you press start. Your browser turns speech into text; in Chrome this uses Google's speech service. This site does not record, upload or keep your audio or transcript. The scorecard is worked out on your device.",
  },
  {
    title: "Things saved on your device",
    body: "The site remembers which path you picked on the home page (student, college, brand or founder) in your browser's local storage, so it can show it again next time. You can clear it by clearing your browser data.",
  },
  {
    title: "Questions",
    body: "Message the team on WhatsApp at +91 83838 48516 to ask what we hold about you or to have it deleted.",
  },
];

export default function PrivacyPage() {
  return (
    <>
      <PageIntro path="/privacy" caption="Privacy" title="Privacy, in plain words." pill="plain words" lead="Plain words about what this site collects. Short version: very little." />
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <FactStrip
          facts={[
            { value: "0", label: "Ads or trackers" },
            { value: "0", label: "Audio recordings kept" },
            { value: "1", label: "Database, only for replies" },
            { value: "Any time", label: "Ask us to delete your data" },
          ]}
        />
      </div>
      <div className="mx-auto max-w-3xl px-4 pt-14 pb-20 sm:px-6">
        <SpecList items={sections} />
        <p className="label-mono mt-10 text-muted-foreground">Last updated December 2026</p>
      </div>
    </>
  );
}
