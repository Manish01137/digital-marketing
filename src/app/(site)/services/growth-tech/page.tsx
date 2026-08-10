import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import ServiceBlock from "@/components/ui/ServiceBlock";
import Marquee from "@/components/ui/Marquee";
import ScrollReveal from "@/components/ui/ScrollReveal";
import CtaStrip from "@/components/ui/CtaStrip";
import Badge from "@/components/ui/Badge";
import Accordion from "@/components/ui/Accordion";
import ValueBlockCard from "@/components/ui/ValueBlockCard";
import {
  getFaqs,
  getPageHero,
  getPortfolioItems,
  getServices,
  getTechLogos,
  getValueBlocks,
} from "@/lib/supabase/queries";

export async function generateMetadata(): Promise<Metadata> {
  const hero = await getPageHero("services-growth-tech");
  const title = hero?.headline ?? "Growth & Technology Services";
  const description =
    hero?.subheadline ??
    "Paid ads, funnels, and product builds engineered for measurable growth — from Glowrithm Media, Gwalior.";
  return {
    title,
    description,
    alternates: { canonical: "/services/growth-tech" },
    openGraph: { title, description, url: "/services/growth-tech" },
    twitter: { title, description },
  };
}

export default async function GrowthTechServicesPage() {
  const [hero, services, techLogos, results, whyChooseBlocks, faqs] = await Promise.all([
    getPageHero("services-growth-tech"),
    getServices("growth-tech"),
    getTechLogos(),
    getPortfolioItems({ category: "growth-tech", featuredOnly: true, limit: 2 }),
    getValueBlocks("services-growth-tech", "why-choose"),
    getFaqs("services-growth-tech"),
  ]);

  return (
    <>
      <PageHero
        badgeText={hero?.badge_text ?? "Growth & Technology"}
        headline={hero?.headline ?? "Growth & Technology"}
        subheadline={hero?.subheadline}
        backgroundImageUrl={hero?.background_image_url}
        ctaPrimaryText={hero?.cta_primary_text}
      />

      {/* Intro / Value Prop */}
      {hero?.intro_heading && (
        <section className="mx-auto max-w-7xl px-6 py-24 md:px-10">
          <div className="grid items-center gap-16 md:grid-cols-2">
            <ScrollReveal>
              <Badge>What We Do</Badge>
              <h2 className="mt-5 font-heading text-3xl font-bold text-textprimary md:text-4xl">
                {hero.intro_heading}
              </h2>
              {hero.intro_text && <p className="mt-4 text-textsecondary">{hero.intro_text}</p>}
            </ScrollReveal>
            {hero.intro_image_url && (
              <ScrollReveal delay={0.1} className="relative aspect-4/3 overflow-hidden rounded-2xl border border-bordercustom">
                <Image
                  src={hero.intro_image_url}
                  alt=""
                  fill
                  sizes="(min-width: 768px) 40vw, 90vw"
                  className="object-cover"
                />
              </ScrollReveal>
            )}
          </div>
        </section>
      )}

      {/* Services list */}
      <section className="mx-auto max-w-7xl space-y-24 px-6 py-24 md:px-10">
        {services.map((service, index) => (
          <ServiceBlock key={service.id} service={service} reverse={index % 2 === 1} />
        ))}
      </section>

      {/* Why Choose Glowrithm Media for Growth & Tech */}
      {whyChooseBlocks.length > 0 && (
        <section className="border-y border-bordercustom bg-bgsecondary px-6 py-24 md:px-10">
          <div className="mx-auto max-w-7xl">
            <Badge>Why Glowrithm Media</Badge>
            <h2 className="mt-5 font-heading text-3xl font-bold text-textprimary md:text-4xl">
              Why Choose Glowrithm Media for Growth &amp; Tech
            </h2>
            <ScrollReveal stagger className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {whyChooseBlocks.map((block) => (
                <ValueBlockCard
                  key={block.id}
                  icon={block.icon_name}
                  title={block.title}
                  description={block.description}
                />
              ))}
            </ScrollReveal>
          </div>
        </section>
      )}

      {/* Tech stack strip */}
      {techLogos.length > 0 && (
        <section className="py-10">
          <Marquee speed={26}>
            {techLogos.map((logo) => (
              <div
                key={logo.id}
                className="mx-8 flex shrink-0 items-center gap-2 opacity-70 transition-all duration-300 hover:-translate-y-1 hover:opacity-100"
              >
                <Image src={logo.image_url} alt="" width={28} height={28} />
                {logo.label && (
                  <span className="text-sm font-medium text-textsecondary">{logo.label}</span>
                )}
              </div>
            ))}
          </Marquee>
        </section>
      )}

      {/* Results highlight */}
      {results.length > 0 && (
        <section className="mx-auto max-w-7xl px-6 py-24 md:px-10">
          <Badge>Proof, Not Promises</Badge>
          <h2 className="mt-5 font-heading text-3xl font-bold text-textprimary md:text-4xl">
            Results, Not Just Reports
          </h2>
          <ScrollReveal stagger className="mt-10 grid gap-6 sm:grid-cols-2">
            {results.map((item) => (
              <Link
                key={item.id}
                href="/portfolio"
                className="group relative flex min-h-65 flex-col justify-end overflow-hidden rounded-2xl border border-bordercustom p-8"
              >
                {item.thumbnail_url && (
                  <Image
                    src={item.thumbnail_url}
                    alt=""
                    fill
                    sizes="(min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                )}
                <div className="absolute inset-0 bg-linear-to-t from-black/90 via-black/40 to-black/10" />
                <div className="relative z-10">
                  <h3 className="font-heading text-2xl font-bold text-textprimary">
                    {item.title}
                  </h3>
                  {item.description && (
                    <p className="mt-2 max-w-md text-sm text-textsecondary">{item.description}</p>
                  )}
                  <span className="mt-4 flex items-center gap-1 text-sm font-medium text-redprimary">
                    See the case study <ArrowRight size={14} />
                  </span>
                </div>
              </Link>
            ))}
          </ScrollReveal>
        </section>
      )}

      {/* FAQ */}
      {faqs.length > 0 && (
        <section className="mx-auto max-w-4xl border-t border-bordercustom px-6 py-24 md:px-10">
          <Badge>FAQ</Badge>
          <h2 className="mt-5 font-heading text-3xl font-bold text-textprimary md:text-4xl">
            Questions, Answered
          </h2>
          <div className="mt-10">
            <Accordion items={faqs} />
          </div>
        </section>
      )}

      <CtaStrip headline="Let's turn attention into revenue." />
    </>
  );
}
