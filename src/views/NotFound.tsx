import Link from "next/link";
import { buttonClass } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section aria-labelledby="nf-title" className="on-dark bg-hero grain grain-dark flex min-h-[70svh] items-center text-beige">
      <div className="container-x py-24">
        <p className="numeral text-6xl">404</p>
        <h1 id="nf-title" className="type-h2 mt-4 text-beige">This chapter hasn&apos;t been written yet.</h1>
        <p className="mt-6 max-w-lg text-lg text-beige/90">The page you&apos;re looking for doesn&apos;t exist. Let&apos;s take you back to the beginning.</p>
        <Link href="/" className={buttonClass("primaryOnDark", "md", "mt-10")}>Back to home</Link>
      </div>
    </section>
  );
}
