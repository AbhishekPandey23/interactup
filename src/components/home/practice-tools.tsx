import Link from "next/link";
import { ArrowRight, Award, Compass, Mic } from "lucide-react";
import { Section, SectionHeader } from "@/components/site/section";

const tools = [
  {
    href: "/speak",
    icon: Mic,
    title: "30-second speaker booth",
    body: "Get a surprise topic, speak for 30 seconds, see your pace and filler words.",
    cta: "Start speaking",
  },
  {
    href: "/guide",
    icon: Compass,
    title: "Find your circle",
    body: "Three quick questions and we suggest the initiatives that fit you.",
    cta: "Take the quiz",
  },
  {
    href: "/grow",
    icon: Award,
    title: "Streaks and certificates",
    body: "See how wins turn into verified certificates, and write your LinkedIn post.",
    cta: "See the ladder",
  },
];

export function PracticeTools() {
  return (
    <Section>
      <SectionHeader title="Try it right now" lead="No sign-up. Works on your phone." />
      <ul className="mt-8 grid gap-4 md:grid-cols-3">
        {tools.map((tool) => (
          <li key={tool.href}>
            <Link
              href={tool.href}
              className="group flex h-full flex-col rounded-2xl border border-border bg-card p-6 transition-shadow hover:shadow-md"
            >
              <span className="grid size-11 place-items-center rounded-xl bg-accent text-accent-foreground">
                <tool.icon className="size-5" aria-hidden />
              </span>
              <span className="mt-4 text-lg font-semibold">{tool.title}</span>
              <span className="mt-1 flex-1 text-sm text-muted-foreground">{tool.body}</span>
              <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary">
                {tool.cta} <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </Section>
  );
}
