import Link from "next/link";

export const LEGAL_PAGES = {
  privacy: { title: "Privacy", sections: ["What information is collected", "How information is used", "Cookies and local storage", "Your choices", "Contact"] },
  terms: { title: "Terms", sections: ["About this site", "Prices and offers", "Purchases on Amazon", "Intellectual property", "Contact"] },
  accessibility: { title: "Accessibility", sections: ["Our commitment", "Standards we follow", "Known limitations", "Feedback and contact"] },
} as const;

export type LegalSlug = keyof typeof LEGAL_PAGES;

export default function Legal({ slug }: { slug: LegalSlug }) {
  const page = LEGAL_PAGES[slug];
  return (
    <section aria-labelledby="legal-title" className="section-y bg-cream">
      <div className="container-x max-w-3xl">
        <p className="eyebrow text-burgundy">Legal</p>
        <h1 id="legal-title" className="type-h2 mt-4 text-burgundy">{page.title}</h1>
        <p className="mt-6 rounded-[6px] border border-line-light bg-beige p-5 font-semibold">To be provided by the brand owner before launch.</p>
        <ol className="mt-10 space-y-6">
          {page.sections.map((s, i) => (
            <li key={s} className="border-t border-line-light pt-6">
              <h2 className="type-h3 text-burgundy"><span className="numeral mr-3">0{i + 1}</span>{s}</h2>
              <p className="mt-2 text-charcoal-muted">To be provided by the brand owner before launch.</p>
            </li>
          ))}
        </ol>
        <Link href="/" className="text-link mt-10">Back to home</Link>
      </div>
    </section>
  );
}
