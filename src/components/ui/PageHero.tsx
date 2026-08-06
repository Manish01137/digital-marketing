import Image from "next/image";
import Link from "next/link";
import ScrollReveal from "./ScrollReveal";
import Badge from "./Badge";

interface PageHeroProps {
  badgeText?: string | null;
  headline: string;
  subheadline?: string | null;
  backgroundImageUrl?: string | null;
  ctaPrimaryText?: string | null;
  ctaPrimaryHref?: string;
  compact?: boolean;
}

export default function PageHero({
  badgeText,
  headline,
  subheadline,
  backgroundImageUrl,
  ctaPrimaryText,
  ctaPrimaryHref = "/contact",
  compact = false,
}: PageHeroProps) {
  return (
    <section
      className={`relative flex items-end overflow-hidden bg-bgprimary ${
        compact ? "min-h-[40vh]" : "min-h-[60vh]"
      }`}
    >
      {backgroundImageUrl && (
        <div className="absolute inset-0">
          <Image
            src={backgroundImageUrl}
            alt=""
            aria-hidden="true"
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-linear-to-t from-bgprimary via-bgprimary/50 to-bgprimary/20" />
        </div>
      )}

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pb-16 pt-36 md:px-10 md:pb-20">
        {badgeText && (
          <ScrollReveal>
            <Badge>{badgeText}</Badge>
          </ScrollReveal>
        )}
        <ScrollReveal delay={badgeText ? 0.05 : 0}>
          <h1
            className={`max-w-3xl font-heading text-4xl font-bold leading-[1.1] text-textprimary sm:text-5xl md:text-6xl ${
              badgeText ? "mt-5" : ""
            }`}
          >
            {headline}
          </h1>
        </ScrollReveal>
        {subheadline && (
          <ScrollReveal delay={0.1}>
            <p className="mt-5 max-w-xl text-lg text-textsecondary">{subheadline}</p>
          </ScrollReveal>
        )}
        {ctaPrimaryText && (
          <ScrollReveal delay={0.2}>
            <Link
              href={ctaPrimaryHref}
              className="mt-8 inline-block rounded-full bg-redprimary px-7 py-3.5 text-sm font-semibold text-white transition-all hover:bg-reddark hover:shadow-lg hover:shadow-redprimary/30"
            >
              {ctaPrimaryText}
            </Link>
          </ScrollReveal>
        )}
      </div>
    </section>
  );
}
