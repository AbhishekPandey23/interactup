import type { Metadata } from "next";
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
        title="Find your circle"
        lead="Three quick questions, then we suggest the initiatives that fit your goals and your week."
      />
      <div className="mx-auto max-w-6xl px-4 pt-4 pb-20 sm:px-6">
        <CircleQuiz quiz={quizContent} initiatives={initiativeList} />
      </div>
    </>
  );
}
