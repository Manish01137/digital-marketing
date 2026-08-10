import type { Metadata } from "next";
import { Quote, Star } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import CtaStrip from "@/components/ui/CtaStrip";
import ScrollReveal from "@/components/ui/ScrollReveal";
import StatCounter from "@/components/ui/StatCounter";
import Badge from "@/components/ui/Badge";
import Tag from "@/components/ui/Tag";
import PortfolioGrid from "./PortfolioGrid";
import {
  getIndustries,
  getPageHero,
  getPortfolioItems,
  getStats,
  getTestimonials,
} from "@/lib/supabase/queries";

export async function generateMetadata(): Promise<Metadata> {
  const hero = await getPageHero("portfolio");
  const title = hero?.headline ?? "Our Work";
  const description =
    hero?.subheadline ??
    "Real campaigns, real results — browse Glowrithm Media's portfolio of creative and growth work across industries.";
  return {
    title,
    description,
    alternates: { canonical: "/portfolio" },
    openGraph: { title, description, url: "/portfolio" },
    twitter: { title, description },
  };
}

export default async function PortfolioPage() {
  const [hero, items, stats, testimonials, industries] = await Promise.all([
    getPageHero("portfolio"),
    getPortfolioItems(),
    getStats("portfolio"),
    getTestimonials(),
    getIndustries(),
  ]);

  const spotlight = testimonials.find((t) => t.featured) ?? testimonials[0];

  return (
    <>
      <PageHero
        badgeText={hero?.badge_text ?? "Our Work"}
        headline={hero?.headline ?? "Our Work"}
        subheadline={hero?.subheadline}
        backgroundImageUrl={hero?.background_image_url}
        compact
      />

      {/* Impact Stats */}
      {stats.length > 0 && (
        <section className="border-b border-bordercustom px-6 py-16 md:px-10">
          <ScrollReveal stagger className="mx-auto grid max-w-7xl grid-cols-2 gap-8 md:grid-cols-4">
            {stats.map((stat) => (
              <StatCounter
                key={stat.id}
                target={stat.number}
                suffix={stat.suffix ?? ""}
                label={stat.label}
              />
            ))}
          </ScrollReveal>
        </section>
      )}

      {/* Filter tabs + grid */}
      <section className="mx-auto max-w-7xl px-6 py-16 md:px-10">
        <PortfolioGrid items={items} />
      </section>

      {/* Testimonial Spotlight */}
      {spotlight && (
        <section className="border-y border-bordercustom bg-bgsecondary px-6 py-24 md:px-10">
          <ScrollReveal className="mx-auto max-w-3xl text-center">
            <Quote className="mx-auto text-yellowaccent" size={40} />
            <div className="mt-4 flex justify-center gap-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  size={18}
                  fill={i < spotlight.rating ? "var(--yellow-accent)" : "none"}
                  stroke="var(--yellow-accent)"
                />
              ))}
            </div>
            <p className="mt-6 font-heading text-2xl font-bold text-textprimary md:text-3xl">
              &ldquo;{spotlight.quote}&rdquo;
            </p>
            <p className="mt-6 text-sm text-textsecondary">
              <span className="font-semibold text-textprimary">{spotlight.name}</span>
              {spotlight.role && <> — {spotlight.role}</>}
              {spotlight.company && (
                <>
                  {" "}
                  at <span className="text-yellowaccent">{spotlight.company}</span>
                </>
              )}
            </p>
          </ScrollReveal>
        </section>
      )}

      {/* Industries Tag Cloud */}
      {industries.length > 0 && (
        <section className="mx-auto max-w-7xl px-6 py-24 text-center md:px-10">
          <Badge>Who We Work With</Badge>
          <h2 className="mt-5 font-heading text-3xl font-bold text-textprimary md:text-4xl">
            Industries We&rsquo;ve Grown
          </h2>
          <ScrollReveal stagger className="mt-10 flex flex-wrap justify-center gap-3">
            {industries.map((industry) => (
              <Tag key={industry.id}>{industry.name}</Tag>
            ))}
          </ScrollReveal>
        </section>
      )}

      <CtaStrip headline="Want results like these for your brand?" />
    </>
  );
}
