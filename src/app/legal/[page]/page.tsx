import { notFound } from "next/navigation";
import { seo } from "@/components/layout/SeoHead";
import Legal, { LEGAL_PAGES, type LegalSlug } from "@/views/Legal";

export const dynamicParams = false;
export const generateStaticParams = () => Object.keys(LEGAL_PAGES).map((page) => ({ page }));

export async function generateMetadata({ params }: { params: Promise<{ page: string }> }) {
  const p = LEGAL_PAGES[(await params).page as LegalSlug];
  return p ? seo({ title: `${p.title} | The Next Alcatel Series`, path: `/legal/${(await params).page}/` }) : {};
}

export default async function Page({ params }: { params: Promise<{ page: string }> }) {
  const slug = (await params).page as LegalSlug;
  if (!LEGAL_PAGES[slug]) notFound();
  return <Legal slug={slug} />;
}
