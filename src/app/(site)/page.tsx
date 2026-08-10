import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import HeroLayeredBackground from "@/components/ui/HeroLayeredBackground";
import Marquee from "@/components/ui/Marquee";
import ScrollReveal from "@/components/ui/ScrollReveal";
import StatCounter from "@/components/ui/StatCounter";
import PortfolioCard from "@/components/ui/PortfolioCard";
import CtaStrip from "@/components/ui/CtaStrip";
import Badge from "@/components/ui/Badge";
import ServiceCard from "@/components/ui/ServiceCard";
import TestimonialSlider from "@/components/ui/TestimonialSlider";
import Accordion from "@/components/ui/Accordion";
import DynamicIcon from "@/components/ui/DynamicIcon";
import {
  getFaqs,
  getPageHero,
  getPortfolioItems,
  getProcessSteps,
  getServices,
  getSiteSettings,
  getStats,
  getTestimonials,
  getTrustLogos,
  getValueBlocks,
} from "@/lib/supabase/queries";

export async function generateMetadata(): Promise<Metadata> {
  const hero = await getPageHero("home");
  const title = hero?.headline ?? "Glowrithm Media — Social Media Marketing Agency";
  const description =
    hero?.subheadline ??
    "Creative content and growth technology, under one roof. Glowrithm Media is a social media marketing agency based in Gwalior, Madhya Pradesh.";
  return {
    // Headline already includes the brand name, so bypass the "%s | Glowrithm
    // Media" template with an absolute title to avoid "Glowrithm Media ... |
    // Glowrithm Media" in the tab title.
    title: { absolute: title },
    description,
    alternates: { canonical: "/" },
    openGraph: { title, description, url: "/" },
    twitter: { title, description },
  };
}

export default async function Home() {
  const [
    hero,
    trustLogos,
    featuredWork,
    stats,
    testimonials,
    siteSettings,
    creativeServices,
    growthServices,
    processSteps,
    whyChooseBlocks,
    faqs,
  ] = await Promise.all([
    getPageHero("home"),
    getTrustLogos(),
    getPortfolioItems({ featuredOnly: true, limit: 6 }),
    getStats("home"),
    getTestimonials(),
    getSiteSettings(),
    getServices("creative"),
    getServices("growth-tech"),
    getProcessSteps("home"),
    getValueBlocks("home", "why-choose"),
    getFaqs("home"),
  ]);

  const serviceCards = [...creativeServices.slice(0, 3), ...growthServices.slice(0, 3)];

  return (
    <>
      {/* 1. Hero */}
      <section className="relative flex min-h-[92vh] items-end overflow-hidden bg-bgprimary">
        {hero?.background_image_url && (
          <HeroLayeredBackground baseSrc={hero.background_image_url} />
        )}

        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pb-20 pt-40 md:px-10 md:pb-28">
          <ScrollReveal>
            <Badge>{hero?.badge_text ?? "Social Media Growth Agency"}</Badge>
          </ScrollReveal>
          <ScrollReveal delay={0.05}>
            <h1 className="mt-5 max-w-3xl font-heading text-5xl font-black leading-[1.05] text-textprimary sm:text-6xl md:text-7xl">
              {hero?.headline ?? "Glowrithm Media — We Ignite Brands That Dominate."}
            </h1>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <p className="mt-6 max-w-xl text-lg text-textsecondary md:text-xl">
              {hero?.subheadline ??
                "Creative content and growth technology, under one roof."}
            </p>
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="rounded-full bg-redprimary px-7 py-3.5 text-sm font-semibold text-white transition-all hover:bg-reddark hover:shadow-lg hover:shadow-redprimary/30"
              >
                {hero?.cta_primary_text ?? "Book a Free Strategy Call"}
              </Link>
              <a
                href="#featured-work"
                className="rounded-full border border-bordercustom px-7 py-3.5 text-sm font-semibold text-textprimary transition-colors hover:border-redprimary hover:text-redprimary"
              >
                {hero?.cta_secondary_text ?? "View Our Work"}
              </a>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 2. Trust Strip — two rows, opposite directions */}
      {trustLogos.length > 0 && (
        <section className="space-y-4 border-y border-bordercustom bg-bgsecondary py-10">
          <Marquee speed={30}>
            {trustLogos.slice(0, Math.ceil(trustLogos.length / 2)).map((logo) => (
              <div
                key={logo.id}
                className="mx-8 flex shrink-0 items-center opacity-60 grayscale transition-all duration-300 hover:-translate-y-1 hover:opacity-100 hover:grayscale-0"
              >
                <Image src={logo.image_url} alt={logo.alt_text ?? ""} width={165} height={30} />
              </div>
            ))}
          </Marquee>
          <Marquee direction="right" speed={30}>
            {trustLogos.slice(Math.ceil(trustLogos.length / 2)).map((logo) => (
              <div
                key={logo.id}
                className="mx-8 flex shrink-0 items-center opacity-60 grayscale transition-all duration-300 hover:-translate-y-1 hover:opacity-100 hover:grayscale-0"
              >
                <Image src={logo.image_url} alt={logo.alt_text ?? ""} width={165} height={30} />
              </div>
            ))}
          </Marquee>
        </section>
      )}

      {/* 3. Two-Category Split */}
      <section className="mx-auto max-w-7xl px-6 py-24 md:px-10">
        <ScrollReveal stagger className="grid gap-6 md:grid-cols-2">
          <Link
            href="/services/creative"
            className="group relative flex aspect-4/5 flex-col justify-end overflow-hidden rounded-3xl border border-bordercustom md:aspect-square"
          >
            {hero?.tile_creative_image_url && (
              <Image
                src={hero.tile_creative_image_url}
                alt={hero?.tile_creative_label ?? "Creative & Content"}
                fill
                sizes="(min-width: 768px) 50vw, 100vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
            )}
            <div className="absolute inset-0 bg-linear-to-t from-black/90 via-black/30 to-transparent" />
            <div className="relative z-10 flex items-center justify-between p-8">
              <h3 className="font-heading text-3xl font-bold text-textprimary">
                {hero?.tile_creative_label ?? "Creative & Content"}
              </h3>
              <ArrowRight className="text-redprimary transition-transform duration-300 group-hover:translate-x-2" />
            </div>
          </Link>

          <Link
            href="/services/growth-tech"
            className="group relative flex aspect-4/5 flex-col justify-end overflow-hidden rounded-3xl border border-bordercustom md:aspect-square"
          >
            {hero?.tile_growth_image_url && (
              <Image
                src={hero.tile_growth_image_url}
                alt={hero?.tile_growth_label ?? "Growth & Technology"}
                fill
                sizes="(min-width: 768px) 50vw, 100vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
            )}
            <div className="absolute inset-0 bg-linear-to-t from-black/90 via-black/30 to-transparent" />
            <div className="relative z-10 flex items-center justify-between p-8">
              <h3 className="font-heading text-3xl font-bold text-textprimary">
                {hero?.tile_growth_label ?? "Growth & Technology"}
              </h3>
              <ArrowRight className="text-redprimary transition-transform duration-300 group-hover:translate-x-2" />
            </div>
          </Link>
        </ScrollReveal>
      </section>

      {/* 4. About / Value Prop — asymmetric image composition */}
      {hero?.intro_heading && (
        <section className="mx-auto max-w-7xl px-6 py-24 md:px-10">
          <div className="grid items-center gap-16 md:grid-cols-2">
            <ScrollReveal>
              <Badge>Who We Are</Badge>
              <h2 className="mt-5 font-heading text-3xl font-bold text-textprimary md:text-4xl">
                {hero.intro_heading}
              </h2>
              {hero.intro_text
                ?.split("\n\n")
                .filter(Boolean)
                .map((paragraph, i) => (
                  <p key={i} className="mt-4 text-textsecondary">
                    {paragraph}
                  </p>
                ))}
              {hero.intro_cta_text && (
                <Link
                  href="/about"
                  className="mt-8 inline-block rounded-full border border-bordercustom px-7 py-3.5 text-sm font-semibold text-textprimary transition-colors hover:border-redprimary hover:text-redprimary"
                >
                  {hero.intro_cta_text}
                </Link>
              )}
            </ScrollReveal>
            <ScrollReveal delay={0.1} className="relative h-105">
              {hero.intro_image_url && (
                <div className="absolute inset-0 right-10 overflow-hidden rounded-2xl border border-bordercustom">
                  <Image
                    src={hero.intro_image_url}
                    alt=""
                    fill
                    sizes="(min-width: 768px) 40vw, 90vw"
                    className="object-cover"
                  />
                </div>
              )}
              {hero.intro_image_float_left_url && (
                <div className="absolute bottom-0 left-0 h-40 w-32 overflow-hidden rounded-xl border-4 border-bgprimary shadow-2xl sm:h-48 sm:w-40">
                  <Image
                    src={hero.intro_image_float_left_url}
                    alt=""
                    fill
                    sizes="200px"
                    className="object-cover"
                  />
                </div>
              )}
              {hero.intro_image_float_right_url && (
                <div className="absolute top-4 right-0 h-32 w-28 overflow-hidden rounded-xl border-4 border-bgprimary shadow-2xl sm:h-40 sm:w-36">
                  <Image
                    src={hero.intro_image_float_right_url}
                    alt=""
                    fill
                    sizes="180px"
                    className="object-cover"
                  />
                </div>
              )}
            </ScrollReveal>
          </div>
        </section>
      )}

      {/* 5. Services Grid */}
      {serviceCards.length > 0 && (
        <section className="mx-auto max-w-7xl px-6 py-24 md:px-10">
          <Badge>Our Services</Badge>
          <h2 className="mt-5 font-heading text-3xl font-bold text-textprimary md:text-4xl">
            Everything Your Brand Needs to Dominate
          </h2>
          <ScrollReveal stagger className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {serviceCards.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </ScrollReveal>
        </section>
      )}

      {/* 6. Our Process */}
      {processSteps.length > 0 && (
        <section className="border-y border-bordercustom bg-bgsecondary px-6 py-24 md:px-10">
          <div className="mx-auto max-w-7xl">
            <Badge>How We Work</Badge>
            <h2 className="mt-5 font-heading text-3xl font-bold text-textprimary md:text-4xl">
              Our Process
            </h2>
            <ScrollReveal stagger className="relative mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
              <div
                aria-hidden="true"
                className="absolute top-5 right-0 left-0 hidden h-px bg-bordercustom lg:block"
              />
              {processSteps.map((step) => (
                <div key={step.id} className="relative">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full border border-redprimary bg-bgprimary font-heading text-sm font-bold text-redprimary">
                    {String(step.step_number).padStart(2, "0")}
                  </div>
                  <h3 className="mt-4 font-heading text-lg font-semibold text-textprimary">
                    {step.title}
                  </h3>
                  {step.description && (
                    <p className="mt-2 text-sm text-textsecondary">{step.description}</p>
                  )}
                </div>
              ))}
            </ScrollReveal>
          </div>
        </section>
      )}

      {/* 7. Why Choose Us + Stats */}
      {(whyChooseBlocks.length > 0 || stats.length > 0) && (
        <section className="mx-auto max-w-7xl px-6 py-24 md:px-10">
          {whyChooseBlocks.length > 0 && (
            <>
              <Badge>Why Glowrithm Media</Badge>
              <h2 className="mt-5 font-heading text-3xl font-bold text-textprimary md:text-4xl">
                Built Different. Built to Perform.
              </h2>
              <ScrollReveal
                stagger
                className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-5"
              >
                {whyChooseBlocks.map((block, i) => (
                  <div
                    key={block.id}
                    className="group relative overflow-hidden rounded-2xl border border-bordercustom bg-bgcard p-6 transition-all duration-400 ease-out hover:-translate-y-1.5 hover:border-redprimary hover:shadow-xl hover:shadow-redprimary/15"
                  >
                    <span className="font-heading text-xs font-bold text-yellowaccent transition-transform duration-400 ease-out group-hover:scale-125">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <DynamicIcon
                      name={block.icon_name}
                      className="mt-3 text-redprimary transition-transform duration-400 ease-out group-hover:-rotate-6 group-hover:scale-110"
                    />
                    <h3 className="mt-3 font-heading text-base font-semibold text-textprimary">
                      {block.title}
                    </h3>
                    {block.description && (
                      <p className="mt-2 text-sm text-textsecondary">{block.description}</p>
                    )}
                  </div>
                ))}
              </ScrollReveal>
            </>
          )}

          {stats.length > 0 && (
            <ScrollReveal
              stagger
              className={`grid grid-cols-2 gap-8 md:grid-cols-4 ${whyChooseBlocks.length > 0 ? "mt-16" : ""}`}
            >
              {stats.map((stat) => (
                <StatCounter
                  key={stat.id}
                  target={stat.number}
                  suffix={stat.suffix ?? ""}
                  label={stat.label}
                />
              ))}
            </ScrollReveal>
          )}
        </section>
      )}

      {/* 8. Tagline Ticker — two bands, opposite directions */}
      <div>
        <div className="bg-redprimary py-3">
          <Marquee speed={18}>
            <span className="mx-6 flex items-center gap-3 font-heading text-2xl font-bold uppercase tracking-wide text-white md:text-3xl">
              {siteSettings?.ticker_text ?? "IGNITE YOUR BRAND. SCALE YOUR GROWTH."}
              <span className="text-yellowaccent">•</span>
            </span>
          </Marquee>
        </div>
        <div className="bg-reddark py-3">
          <Marquee direction="right" speed={18}>
            <span className="mx-6 flex items-center gap-3 font-heading text-2xl font-bold uppercase tracking-wide text-white md:text-3xl">
              CREATIVE CONTENT. POWERFUL RESULTS.
              <span className="text-yellowaccent">•</span>
            </span>
          </Marquee>
        </div>
      </div>

      {/* 9. Testimonials */}
      {testimonials.length > 0 && (
        <section className="mx-auto max-w-7xl px-6 py-24 md:px-10">
          <div className="text-center">
            <Badge>Success Stories</Badge>
            <h2 className="mt-5 font-heading text-3xl font-bold text-textprimary md:text-4xl">
              What Clients Say
            </h2>
          </div>
          <div className="mt-10 flex justify-center">
            <TestimonialSlider testimonials={testimonials} />
          </div>
        </section>
      )}

      {/* 10. FAQ */}
      {faqs.length > 0 && (
        <section className="mx-auto max-w-4xl px-6 py-24 md:px-10">
          <Badge>FAQ</Badge>
          <h2 className="mt-5 font-heading text-3xl font-bold text-textprimary md:text-4xl">
            Questions, Answered
          </h2>
          <div className="mt-10">
            <Accordion items={faqs} />
          </div>
        </section>
      )}

      {/* 11. Featured Work (kept from v1 — linked from hero secondary CTA) */}
      {featuredWork.length > 0 && (
        <section id="featured-work" className="mx-auto max-w-7xl px-6 py-12 md:px-10">
          <div className="mb-10 flex items-end justify-between">
            <h2 className="font-heading text-3xl font-bold text-textprimary md:text-4xl">
              Featured Work
            </h2>
            <Link
              href="/portfolio"
              className="hidden items-center gap-1 text-sm font-medium text-textsecondary hover:text-redprimary transition-colors sm:flex"
            >
              View All Work <ArrowRight size={14} />
            </Link>
          </div>
          <ScrollReveal stagger className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredWork.map((item) => (
              <PortfolioCard key={item.id} item={item} href="/portfolio" />
            ))}
          </ScrollReveal>
        </section>
      )}

      <CtaStrip headline="Ready to build a brand that moves?" />
    </>
  );
}
