"use client";

import Link from "next/link";
import { ArrowRight, Mail, MessageCircle, Phone, Compass, Headset, Languages } from "lucide-react";
import type { ReactNode } from "react";
import { support, languages } from "@/config/site";
import { useI18n } from "@/i18n/I18nProvider";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { scrollToSection } from "@/lib/scroll";
import { usePathname, useRouter } from "next/navigation";
import { cn } from "@/lib/cn";
import { FaqAccordion } from "./FaqAccordion";
import { SupportGuide } from "./SupportGuide";

function ContactRow({ icon, label, value, href }: { icon: ReactNode; label: string; value: string; href: string }) {
  return (
    <li className="flex min-h-[44px] items-center justify-between gap-3 border-b border-line-light py-2 last:border-b-0">
      <span className="flex items-center gap-3 font-semibold">{icon}{label}</span>
      {value ? (
        <a href={href} className="font-bold text-burgundy underline underline-offset-4" target={href.startsWith("http") ? "_blank" : undefined} rel={href.startsWith("http") ? "noopener noreferrer" : undefined}>{value}</a>
      ) : (
        <span className="text-sm text-charcoal-muted">Available at launch</span>
      )}
    </li>
  );
}

function InfoCard({ icon, title, children }: { icon: ReactNode; title: string; children: ReactNode }) {
  return (
    <Reveal className="rounded-[6px] border border-line-light bg-white p-6">
      <div className="flex items-center gap-3 text-burgundy">{icon}<h3 className="text-xl">{title}</h3></div>
      <div className="mt-4">{children}</div>
    </Reveal>
  );
}

export function InfoCards() {
  const { setLang, lang } = useI18n();
  const pathname = usePathname();
  const router = useRouter();
  return (
    <div className="grid gap-5 md:grid-cols-3">
      <InfoCard icon={<Compass aria-hidden className="h-5 w-5" />} title="How to choose a model">
        <p className="text-charcoal-muted">Five quick questions, and we&apos;ll suggest the model that fits your answers.</p>
        <Button size="sm" variant="secondary" className="mt-4" onClick={() => (pathname === "/" ? scrollToSection("find-your-phone", "[data-finder-heading]") : router.push("/#find-your-phone"))}>
          Find your phone
        </Button>
      </InfoCard>
      <InfoCard icon={<Headset aria-hidden className="h-5 w-5" />} title="Support contacts">
        <ul>
          <ContactRow icon={<Phone aria-hidden className="h-4 w-4 text-burgundy" />} label="Phone" value={support.phone} href={`tel:${support.phone.replace(/\s/g, "")}`} />
          <ContactRow icon={<Mail aria-hidden className="h-4 w-4 text-burgundy" />} label="Email" value={support.email} href={`mailto:${support.email}`} />
          <ContactRow icon={<MessageCircle aria-hidden className="h-4 w-4 text-burgundy" />} label="WhatsApp" value={support.whatsapp ? "Chat with us" : ""} href={support.whatsapp} />
        </ul>
      </InfoCard>
      <InfoCard icon={<Languages aria-hidden className="h-5 w-5" />} title="Language support">
        <div className="flex flex-wrap gap-2">
          <button type="button" lang="hi" aria-pressed={lang === "hi"} onClick={() => setLang(lang === "hi" ? "en" : "hi")} className={cn("min-h-[44px] rounded-[4px] border px-4 text-sm font-bold", lang === "hi" ? "border-burgundy bg-burgundy text-white" : "border-burgundy text-burgundy hover:bg-burgundy hover:text-white")}>
            {lang === "hi" ? "English" : "हिन्दी"}
          </button>
          {languages.comingSoon.map((l) => (
            <span key={l} className="inline-flex min-h-[44px] items-center rounded-[4px] bg-beige px-3 text-sm text-charcoal">
              {l} <span className="ml-1.5 text-xs text-charcoal-muted">· Coming soon</span>
            </span>
          ))}
        </div>
      </InfoCard>
    </div>
  );
}

export function SupportSection() {
  const { t } = useI18n();
  return (
    <section id="support" aria-labelledby="support-title" className="section-y bg-cream">
      <div className="container-x">
        <SectionHeading id="support-title" eyebrow="Chapter 08 — We're with you" title="Every new chapter deserves a dependable beginning." sub="Guides, answers and support for your first days with a new phone." />
        <div className="mt-14 grid gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5"><SupportGuide /></div>
          <div className="lg:col-span-7">
            <h3 className="type-h3 text-burgundy">{t("footer.faq")}</h3>
            <div className="mt-6"><FaqAccordion limit={6} headingLevel="h3" /></div>
            <Link href="/support/" className="text-link mt-4">Open the full support page <ArrowRight aria-hidden className="h-4 w-4" /></Link>
          </div>
        </div>
        <div className="mt-16"><InfoCards /></div>
      </div>
    </section>
  );
}
