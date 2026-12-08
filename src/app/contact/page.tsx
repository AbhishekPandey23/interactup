import type { Metadata } from "next";
import Link from "next/link";
import { MessageCircle, Phone, Users } from "lucide-react";
import { InquiryForm } from "@/components/site/inquiry-form";
import { PageIntro } from "@/components/site/page-intro";
import { Section } from "@/components/site/section";
import { SmartLink } from "@/components/site/smart-link";
import { siteContent } from "@/lib/content";

export const metadata: Metadata = {
  title: "Contact",
  description: "Message the InteractUp team on WhatsApp for partnerships, programmes and questions.",
};

export default function ContactPage() {
  const channels = [
    { icon: MessageCircle, title: "WhatsApp the team", body: "Partnerships, programmes and questions.", href: siteContent.links.whatsappContact, label: siteContent.contact.phoneDisplay },
    { icon: Phone, title: "Call", body: "If you would rather talk.", href: `tel:+${siteContent.contact.phone}`, label: siteContent.contact.phoneDisplay },
    { icon: Users, title: "Community group", body: "Announcements, debates and every new opportunity.", href: siteContent.links.whatsappCommunity, label: "Join the group" },
  ];

  return (
    <>
      <PageIntro title="Contact us" lead="The team replies on WhatsApp. For colleges and brands, the forms on those pages get you the fastest answer." />

      <Section innerClassName="pt-6 sm:pt-8">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr]">
          <ul className="grid content-start gap-3">
            {channels.map((channel) => (
              <li key={channel.title}>
                <SmartLink href={channel.href} className="flex gap-4 rounded-2xl border border-border bg-card p-5 transition-shadow hover:shadow-md">
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-accent text-accent-foreground">
                    <channel.icon className="size-5" aria-hidden />
                  </span>
                  <span>
                    <span className="block font-semibold">{channel.title}</span>
                    <span className="block text-sm text-muted-foreground">{channel.body}</span>
                    <span className="mt-1 block text-sm font-semibold text-primary">{channel.label}</span>
                  </span>
                </SmartLink>
              </li>
            ))}
            <li className="px-1 pt-2 text-sm text-muted-foreground">
              Colleges: <Link href="/colleges#proposal" className="font-medium text-foreground underline underline-offset-4">request a proposal</Link>. Brands:{" "}
              <Link href="/brands#contact" className="font-medium text-foreground underline underline-offset-4">send a brief</Link>.
            </li>
          </ul>
          <div>
            <h2 className="text-2xl font-bold">Send a message</h2>
            <InquiryForm
              kind="contact"
              className="mt-4"
              heading="Hi InteractUp!"
              fields={[
                { name: "name", label: "Your name", required: true, autoComplete: "name" },
                { name: "city", label: "City", autoComplete: "address-level2" },
                { name: "message", label: "Your message", type: "textarea", required: true },
              ]}
            />
          </div>
        </div>
      </Section>
    </>
  );
}
