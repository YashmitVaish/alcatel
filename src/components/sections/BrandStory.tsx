import { Wallet, Globe2, Factory, LifeBuoy, BookOpenText, Plus } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";

const EQUATION = [
  { icon: Wallet, label: "Accessible choice" },
  { icon: Globe2, label: "Global brand identity" },
  { icon: Factory, label: "Local manufacturing" },
  { icon: LifeBuoy, label: "Dependable support" },
  { icon: BookOpenText, label: "A distinctive Model 5 experience" },
];

const PILLARS = [
  { n: "01", title: "Dependability you can count on.", body: "Phones you can rely on, backed by a service network across India." },
  { n: "02", title: "Accessible choices for every journey.", body: "Five models from ₹8,000, so there is a starting point for every journey." },
  { n: "03", title: "Global brand. Made in India.", body: "A global brand whose phones are made in India." },
  { n: "04", title: "A distinctive NXTPAPER experience.", body: "NXTPAPER, a paper-like matte display built for eye comfort — available only in Model 5." },
];

export function BrandStory() {
  return (
    <section id="story" aria-labelledby="story-title" className="section-y bg-cream">
      <div className="container-x">
        <p className="eyebrow text-burgundy">Chapter 01 — Our story</p>
        <div className="mt-6 grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-7">
            <h2 id="story-title" tabIndex={-1} className="type-h2 text-burgundy">
              A global brand. Made in India. <em className="italic">Built around everyday progress.</em>
            </h2>
          </Reveal>
          <Reveal className="space-y-5 text-lg lg:col-span-5 lg:pt-4" delay={120}>
            <p>Alcatel is a global smartphone brand, and the phones in this series are made in India. We built a five-phone series so that more people can find a dependable phone at a price that makes sense for them.</p>
            <p className="text-charcoal-muted">Some people are picking up their first smartphone. Others are starting their first job. Different starting points, one shared wish: to move forward with confidence.</p>
          </Reveal>
        </div>

        <Reveal as="figure" className="mx-auto mt-20 max-w-4xl border-y border-gold py-10 text-center lg:mt-28">
          <blockquote className="font-display text-[clamp(1.6rem,3.2vw,2.6rem)] italic leading-snug text-burgundy">
            “People may be at different stages of life, but they share a desire to move forward with confidence.”
          </blockquote>
        </Reveal>

        <Reveal className="mt-20 lg:mt-28">
          <h3 className="sr-only">What the series brings together</h3>
          <ol className="flex flex-col gap-4 lg:flex-row lg:items-stretch lg:gap-0">
            {EQUATION.map(({ icon: Icon, label }, i) => (
              <li key={label} className="lg:flex-1">
                <div className="relative flex w-full items-center gap-4 border-b border-line-light pb-4 lg:flex-col lg:border-b-0 lg:pb-0 lg:text-center">
                  {i > 0 ? <Plus aria-hidden className="absolute -left-2.5 top-5 hidden h-5 w-5 -translate-x-1/2 text-gold lg:block" /> : null}
                  <span className="inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-line-light bg-white text-burgundy">
                    <Icon aria-hidden className="h-6 w-6" strokeWidth={1.5} />
                  </span>
                  <span className="font-semibold lg:mt-4 lg:max-w-[12rem] lg:px-3">{i > 0 ? <span className="sr-only">plus </span> : null}{label}</span>
                </div>
              </li>
            ))}
          </ol>
        </Reveal>

        <div className="mt-20 grid gap-5 sm:grid-cols-2 lg:mt-28 lg:grid-cols-4">
          {PILLARS.map((p, i) => (
            <Reveal key={p.n} delay={i * 100} className="rounded-[6px] border border-line-light bg-white p-7">
              <p className="numeral text-4xl">{p.n}</p>
              <h3 className="mt-6 text-xl leading-snug text-burgundy">{p.title}</h3>
              <p className="mt-3 text-charcoal-muted">{p.body}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
