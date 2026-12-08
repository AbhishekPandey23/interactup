import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, MessageCircle, Phone, Users } from "lucide-react";
import { InquiryForm } from "@/components/site/inquiry-form";
import { PageIntro } from "@/components/site/page-intro";
import { Section, SectionHeader } from "@/components/site/section";
import { SmartLink } from "@/components/site/smart-link";
import { siteContent } from "@/lib/content";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Contact",
  description: "Message the InteractUp team on WhatsApp for partnerships, programmes and questions.",
};

export default function ContactPage() {
  const channels = [
    { icon: MessageCircle, title: "WhatsApp the team", body: "Partnerships, programmes and questions.", href: siteContent.links.whatsappContact, label: siteContent.contact.phoneDisplay, tone: "bg-brand text-background" },
    { icon: Phone, title: "Call", body: "If you would rather talk.", href: `tel:+${siteContent.contact.phone}`, label: siteContent.contact.phoneDisplay, tone: "bg-foreground text-background" },
    { icon: Users, title: "Community group", body: "Debates, news and every new opportunity.", href: siteContent.links.whatsappCommunity, label: "Join the group", tone: "bg-violet text-violet-foreground" },
  ];

  return (
    <>
      <PageIntro
        path="/contact"
        caption="Contact"
        title="Say hello."
        pill="hello"
        lead="The team replies on WhatsApp. For colleges and brands, the forms on those pages get you the fastest answer."
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <ul className="grid gap-4 md:grid-cols-3">
          {channels.map((channel, i) => (
            <li key={channel.title}>
              <SmartLink href={channel.href} className={cn("group relative flex h-full flex-col rounded-[2rem] p-7 transition-transform duration-300 hover:-rotate-1", channel.tone)}>
                <span className="flex items-center justify-between">
                  <span className="label-mono opacity-70">{String(i + 1).padStart(2, "0")}</span>
                  <ArrowUpRight className="size-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
                </span>
                <channel.icon className="mt-10 size-8" aria-hidden />
                <span className="mt-4 block text-2xl font-semibold tracking-tight">{channel.title}</span>
                <span className="mt-1 block opacity-80">{channel.body}</span>
                <span className="label-mono mt-6 block">{channel.label}</span>
              </SmartLink>
            </li>
          ))}
        </ul>
      </div>

      <Section>
        <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <SectionHeader index={1} kicker="Message" title="Send a message" lead="It opens WhatsApp with your message ready to send." />
            <p className="mt-6 text-muted-foreground">
              Colleges:{" "}
              <Link href="/colleges#proposal" className="font-medium text-foreground underline underline-offset-4">
                request a proposal
              </Link>
              . Brands:{" "}
              <Link href="/brands#contact" className="font-medium text-foreground underline underline-offset-4">
                send a brief
              </Link>
              .
            </p>
          </div>
          <InquiryForm
            kind="contact"
            heading="Hi InteractUp!"
            fields={[
              { name: "name", label: "Your name", required: true, autoComplete: "name" },
              { name: "city", label: "City", autoComplete: "address-level2" },
              { name: "message", label: "Your message", type: "textarea", required: true },
            ]}
          />
        </div>
      </Section>
    </>
  );
}
