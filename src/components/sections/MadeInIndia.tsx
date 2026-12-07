import { Factory, PackageCheck, LifeBuoy } from "lucide-react";
import { site } from "@/config/site";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { CountUp } from "@/components/ui/CountUp";
import { ServiceCentreLookup } from "./ServiceCentreLookup";

export function TrustStats() {
  const stats = [
    { value: 300, suffix: "+", label: "authorised service centres" },
    { value: 1000, suffix: "+", label: "trained service staff" },
    ...(site.showCapacity ? [{ value: 2, suffix: " million", label: "phones a year of Made-in-India capacity" }] : []),
  ];
  return (
    <dl className={`grid gap-10 border-y border-line-light py-12 lg:py-16 ${stats.length === 3 ? "sm:grid-cols-3" : "sm:grid-cols-2"}`}>
      {stats.map((s, i) => (
        <Reveal key={s.label} delay={i * 100} className="sm:border-l sm:border-line-light sm:pl-8 sm:first:border-l-0 sm:first:pl-0">
          <dt className="sr-only">{s.label}</dt>
          <dd>
            <span className="price block text-[clamp(3rem,6vw,5rem)] leading-none text-burgundy"><CountUp to={s.value} suffix={s.suffix} /></span>
            <span className="mt-3 block text-lg">{s.label}</span>
          </dd>
        </Reveal>
      ))}
    </dl>
  );
}

const STEPS = [
  { icon: Factory, label: "Made in India" },
  { icon: PackageCheck, label: "Delivered through Amazon" },
  { icon: LifeBuoy, label: "Supported across India" },
];

export function MadeInIndia() {
  return (
    <section id="made-in-india" aria-labelledby="made-title" className="section-y bg-cream">
      <div className="container-x">
        <div className="grid gap-10 lg:grid-cols-12">
          <SectionHeading className="lg:col-span-7" id="made-title" eyebrow="Chapter 06 — Made in India" title={<>A global brand. <em className="italic">Made in India.</em></>} />
          <p className="text-lg lg:col-span-5 lg:pt-16">
            Alcatel is a global brand, and the phones in this series are made in India — with a service network built to look after you after you&apos;ve bought.
          </p>
        </div>

        <div className="mt-16"><TrustStats /></div>

        <Reveal className="mt-16 lg:mt-24">
          <h3 className="sr-only">From making to support</h3>
          <ol className="relative grid gap-8 sm:grid-cols-3">
            <svg aria-hidden className="absolute left-[16%] right-[16%] top-8 hidden h-2 w-[68%] sm:block" preserveAspectRatio="none" viewBox="0 0 100 2">
              <line x1="0" y1="1" x2="100" y2="1" stroke="#D6B77A" strokeWidth="1" strokeDasharray="1.2 1.6" vectorEffect="non-scaling-stroke" />
            </svg>
            {STEPS.map(({ icon: Icon, label }, i) => (
              <li key={label} className="relative flex items-center gap-4 sm:flex-col sm:text-center">
                <span className="relative inline-flex h-16 w-16 shrink-0 items-center justify-center rounded-full border border-gold bg-cream text-burgundy">
                  <Icon aria-hidden className="h-7 w-7" strokeWidth={1.5} />
                  <svg aria-hidden viewBox="0 0 64 64" className="absolute inset-[-10px] h-[84px] w-[84px] opacity-60">
                    {Array.from({ length: 12 }).map((_, k) => {
                      const a = (k / 12) * Math.PI * 2;
                      return <circle key={k} cx={32 + Math.cos(a) * 30} cy={32 + Math.sin(a) * 30} r="0.9" fill="#641F32" />;
                    })}
                  </svg>
                </span>
                <span>
                  <span className="numeral block text-lg">0{i + 1}</span>
                  <span className="font-display text-xl text-burgundy">{label}</span>
                </span>
              </li>
            ))}
          </ol>
        </Reveal>

        <div className="mx-auto mt-16 max-w-3xl lg:mt-24">
          <ServiceCentreLookup />
        </div>
      </div>
    </section>
  );
}
