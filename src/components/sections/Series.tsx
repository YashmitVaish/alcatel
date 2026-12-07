import { models, bandText } from "@/config/models";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { ModelLadder } from "./ModelLadder";

export function Series() {
  return (
    <section id="series" aria-labelledby="series-title" className="section-y grain bg-beige">
      <div className="container-x">
        <SectionHeading id="series-title" eyebrow="Chapter 02 — The series" title="Five phones. One family." sub="From your first smartphone to your next step up. Choose the chapter you are in." />
        <ModelLadder />

        <Reveal className="mt-20 lg:mt-28">
          <h3 className="type-h3 text-burgundy">The family at a glance</h3>
          <div className="mt-6 overflow-x-auto rounded-[6px] border border-line-light" role="region" aria-label="The family at a glance (scrollable)" tabIndex={0}>
            <table className="w-full min-w-[920px] border-collapse text-left text-[15px]">
              <caption className="sr-only">Price band, positioning, display type and audience for each model. Prices are tentative.</caption>
              <thead className="bg-cream">
                <tr>
                  {["Model", "Price band (tentative)", "Positioning", "Display", "Designed with … in mind"].map((h, i) => (
                    <th key={h} scope="col" className={i === 0 ? "sticky left-0 z-10 bg-cream px-5 py-4 font-bold" : "px-5 py-4 font-bold"}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {models.map((m) => (
                  <tr key={m.id} className="border-t border-line-light">
                    <th scope="row" className="sticky left-0 z-10 whitespace-nowrap bg-beige px-5 py-4 font-display text-lg font-semibold text-burgundy">{m.name}</th>
                    <td className="whitespace-nowrap px-5 py-4 tabular-nums">{bandText(m)}</td>
                    <td className="px-5 py-4">{m.tier}</td>
                    <td className="whitespace-nowrap px-5 py-4">{m.nxtpaper ? "NXTPAPER" : "Standard display"}</td>
                    <td className="px-5 py-4 text-charcoal-muted">{m.audience.charAt(0).toUpperCase() + m.audience.slice(1)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
