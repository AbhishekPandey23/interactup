import type { Metadata } from "next";
import { GlowBackdrop } from "@/components/home/bento";
import { CircleQuiz } from "@/components/guide/circle-quiz";
import { PageIntro } from "@/components/site/page-intro";
import { initiativeList, quizContent } from "@/lib/content";

export const metadata: Metadata = {
  title: "Find your circle",
  description: "Answer three quick questions and get the InteractUp initiatives that fit your goals and your week.",
};

export default function GuidePage() {
  return (
    <>
      <PageIntro
        path="/guide"
        caption="Three questions"
        title="Find your circle."
        pill="circle"
        lead="Three quick questions, then we suggest the initiatives that fit your goals and your week."
      />
      <section className="relative isolate">
        <GlowBackdrop className="opacity-70" />
        <div className="mx-auto max-w-6xl px-4 pt-2 pb-20 sm:px-6">
          <div className="rounded-[2rem] bg-card/80 p-6 ring-1 ring-border backdrop-blur-md sm:p-10">
            <CircleQuiz quiz={quizContent} initiatives={initiativeList} />
          </div>
        </div>
      </section>
    </>
  );
}
