import { notFound } from "next/navigation";
import { models, getModel, type ModelId } from "@/config/models";
import { seo } from "@/components/layout/SeoHead";
import ModelDetail from "@/views/ModelDetail";

export const dynamicParams = false;
export const generateStaticParams = () => models.map((m) => ({ slug: m.id }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const m = getModel((await params).slug);
  if (!m) return {};
  return seo({
    title: `${m.name} — ${m.tier} | The Next Alcatel Series`,
    description: `${m.name}: ${m.positioning} Starting at ₹${m.startingAt.toLocaleString("en-IN")} (tentative). Order on Amazon.`,
    path: `/models/${m.id}/`,
  });
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const m = getModel((await params).slug);
  if (!m) notFound();
  return <ModelDetail id={m.id as ModelId} />;
}
