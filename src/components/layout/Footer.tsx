"use client";

import Link from "next/link";
import { Camera, PlayCircle, Users, AtSign, Briefcase } from "lucide-react";
import { models } from "@/config/models";
import { site, social } from "@/config/site";
import { useI18n } from "@/i18n/I18nProvider";
import { Logo } from "@/components/ui/Logo";
import { AmazonButton } from "@/components/ui/AmazonButton";
import { resolveBrandStoreUrl } from "@/lib/amazon";
import { useSiteUI } from "./SiteUI";
import { SectionLink } from "./SectionLink";

// Generic glyphs (no third-party brand marks).
const icons = { instagram: Camera, youtube: PlayCircle, facebook: Users, x: AtSign, linkedin: Briefcase } as const;
const linkCls = "inline-flex min-h-[44px] items-center text-beige/85 hover:text-white hover:underline underline-offset-4";

export function Footer() {
  const { t } = useI18n();
  const { openAmazonDialog } = useSiteUI();
  const brandStore = resolveBrandStoreUrl();
  const socials = Object.entries(social).filter(([, url]) => Boolean(url)) as [keyof typeof icons, string][];

  return (
    <footer className="on-dark bg-burgundy-900 text-beige">
      <div className="container-x pb-[calc(96px+env(safe-area-inset-bottom))] pt-16 lg:pb-12 lg:pt-20">
        <div className="grid gap-12 lg:grid-cols-[1fr_2.5fr]">
          <div>
            {site.logoReversed ? (
              <Logo height={30} reversed />
            ) : (
              <span className="inline-flex rounded-[6px] bg-beige">
                <Logo height={30} />
              </span>
            )}
            <p className="mt-6 max-w-xs font-display text-2xl leading-snug text-beige">{site.campaign.coreMessage}</p>
          </div>
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            <FooterCol title={t("footer.series")}>
              {models.map((m) => (
                <li key={m.id}><Link className={linkCls} href={`/models/${m.id}/`}>{m.name}</Link></li>
              ))}
            </FooterCol>
            <FooterCol title={t("footer.explore")}>
              <li><SectionLink className={linkCls} to="find-your-phone">{t("nav.finder")}</SectionLink></li>
              <li><SectionLink className={linkCls} to="nxtpaper">NXTPAPER</SectionLink></li>
              <li><SectionLink className={linkCls} to="made-in-india">{t("nav.made")}</SectionLink></li>
              <li><SectionLink className={linkCls} to="stories">{t("footer.stories")}</SectionLink></li>
            </FooterCol>
            <FooterCol title={t("footer.support")}>
              <li><Link className={linkCls} href="/support/">{t("footer.supportPage")}</Link></li>
              <li><Link className={linkCls} href="/support/#getting-started">{t("footer.gettingStarted")}</Link></li>
              <li><Link className={linkCls} href="/support/#faq">{t("footer.faq")}</Link></li>
              <li><SectionLink className={linkCls} to="made-in-india" focus="#pin">{t("footer.service")}</SectionLink></li>
            </FooterCol>
            <FooterCol title={t("footer.shop")}>
              <li><AmazonButton variant="secondaryOnDark" size="sm" className="mt-1" location="footer" /></li>
              <li>
                {brandStore ? (
                  <a className={linkCls} href={brandStore} target="_blank" rel="noopener noreferrer">{t("footer.brandStore")}<span className="sr-only"> (opens Amazon in a new tab)</span></a>
                ) : (
                  <button type="button" className={linkCls} aria-haspopup="dialog" onClick={openAmazonDialog}>{t("footer.brandStore")}</button>
                )}
              </li>
            </FooterCol>
          </div>
        </div>

        <div className="mt-14 border-t border-line-dark pt-8">
          {socials.length ? (
            <ul className="flex gap-2" aria-label="Social channels">
              {socials.map(([k, url]) => {
                const Icon = icons[k];
                return (
                  <li key={k}>
                    <a href={url} target="_blank" rel="noopener noreferrer" aria-label={k} className="inline-flex h-11 w-11 items-center justify-center rounded-[4px] border border-line-dark hover:bg-white/10">
                      <Icon aria-hidden className="h-5 w-5" />
                    </a>
                  </li>
                );
              })}
            </ul>
          ) : (
            <p className="text-sm text-beige/85">{t("footer.social")}</p>
          )}
          <div className="mt-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <ul className="flex flex-wrap gap-x-6">
              <li><Link className={linkCls} href="/legal/privacy/">{t("footer.privacy")}</Link></li>
              <li><Link className={linkCls} href="/legal/terms/">{t("footer.terms")}</Link></li>
              <li><Link className={linkCls} href="/legal/accessibility/">{t("footer.accessibility")}</Link></li>
            </ul>
            <p className="max-w-2xl text-xs leading-relaxed text-beige/75 md:text-right">
              {t("footer.small")} {t("footer.concept")}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="eyebrow font-sans text-gold">{title}</h2>
      <ul className="mt-4">{children}</ul>
    </div>
  );
}
