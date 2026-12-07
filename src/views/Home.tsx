import dynamic from "next/dynamic";
import { Hero } from "@/components/sections/Hero";
import { BrandStory } from "@/components/sections/BrandStory";
import { SectionSkeleton } from "@/components/ui/SectionSkeleton";

// Below-the-fold sections are code-split; their HTML is still pre-rendered.
const loading = () => <SectionSkeleton />;
const Series = dynamic(() => import("@/components/sections/Series").then((m) => m.Series), { loading });
const FinderSection = dynamic(() => import("@/components/sections/FinderSection").then((m) => m.FinderSection), { loading });
const AudienceJourneys = dynamic(() => import("@/components/sections/AudiencePanel").then((m) => m.AudienceJourneys), { loading });
const NxtpaperShowcase = dynamic(() => import("@/components/sections/NxtpaperShowcase").then((m) => m.NxtpaperShowcase), { loading });
const MadeInIndia = dynamic(() => import("@/components/sections/MadeInIndia").then((m) => m.MadeInIndia), { loading });
const ContentHub = dynamic(() => import("@/components/sections/ContentHub").then((m) => m.ContentHub), { loading });
const SupportSection = dynamic(() => import("@/components/sections/SupportSection").then((m) => m.SupportSection), { loading });
const AmazonSection = dynamic(() => import("@/components/sections/AmazonSection").then((m) => m.AmazonSection), { loading });
const FinalCta = dynamic(() => import("@/components/sections/AmazonSection").then((m) => m.FinalCta), { loading });

export default function Home() {
  return (
    <>
      <Hero />
      <BrandStory />
      <Series />
      <FinderSection />
      <AudienceJourneys />
      <NxtpaperShowcase />
      <MadeInIndia />
      <ContentHub />
      <SupportSection />
      <AmazonSection />
      <FinalCta />
    </>
  );
}
