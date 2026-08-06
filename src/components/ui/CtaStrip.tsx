import Link from "next/link";

interface CtaStripProps {
  headline: string;
  ctaText?: string;
  ctaHref?: string;
}

export default function CtaStrip({
  headline,
  ctaText = "Book a Free Strategy Call",
  ctaHref = "/contact",
}: CtaStripProps) {
  return (
    <section className="bg-linear-to-r from-bgprimary to-reddark px-6 py-24 text-center md:px-10">
      <h2 className="mx-auto max-w-2xl font-heading text-3xl font-bold text-textprimary md:text-5xl">
        {headline}
      </h2>
      <Link
        href={ctaHref}
        className="mt-8 inline-block rounded-full bg-redprimary px-8 py-4 text-sm font-semibold text-white transition-all hover:bg-redglow hover:shadow-lg hover:shadow-redprimary/30"
      >
        {ctaText}
      </Link>
    </section>
  );
}
