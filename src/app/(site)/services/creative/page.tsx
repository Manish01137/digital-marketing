import type { Metadata } from "next";
import Image from "next/image";
import PageHero from "@/components/ui/PageHero";
import ServiceBlock from "@/components/ui/ServiceBlock";
import ScrollReveal from "@/components/ui/ScrollReveal";
import Marquee from "@/components/ui/Marquee";
import CtaStrip from "@/components/ui/CtaStrip";
import Badge from "@/components/ui/Badge";
import Accordion from "@/components/ui/Accordion";
import ValueBlockCard from "@/components/ui/ValueBlockCard";
import ProcessTimeline from "@/components/ui/ProcessTimeline";
import {
  getFaqs,
  getPageHero,
  getPortfolioItems,
  getProcessSteps,
  getServices,
  getValueBlocks,
} from "@/lib/supabase/queries";

export async function generateMetadata(): Promise<Metadata> {
  const hero = await getPageHero("services-creative");
  const title = hero?.headline ?? "Creative & Content Services";
  const description =
    hero?.subheadline ??
    "Content that doesn't just look good — it performs. Reels, brand shoots, and full creative production from Glowrithm Media, Gwalior.";
  return {
    title,
    description,
    alternates: { canonical: "/services/creative" },
    openGraph: { title, description, url: "/services/creative" },
    twitter: { title, description },
  };
}

export default async function CreativeServicesPage() {
  const [hero, services, processSteps, featuredWork, whyChooseBlocks, faqs] = await Promise.all([
    getPageHero("services-creative"),
    getServices("creative"),
    getProcessSteps("services-creative"),
    getPortfolioItems({ category: "creative", limit: 8 }),
    getValueBlocks("services-creative", "why-choose"),
    getFaqs("services-creative"),
  ]);

  return (
    <>
      <PageHero
        badgeText={hero?.badge_text ?? "Creative & Content"}
        headline={hero?.headline ?? "Creative & Content"}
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

      {/* Why Choose Glowrithm Media for Creative */}
      {whyChooseBlocks.length > 0 && (
        <section className="border-y border-bordercustom bg-bgsecondary px-6 py-24 md:px-10">
          <div className="mx-auto max-w-7xl">
            <Badge>Why Glowrithm Media</Badge>
            <h2 className="mt-5 font-heading text-3xl font-bold text-textprimary md:text-4xl">
              Why Choose Glowrithm Media for Creative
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

      {/* Process */}
      {processSteps.length > 0 && (
        <section className="px-6 py-24 md:px-10">
          <div className="mx-auto max-w-7xl">
            <Badge>Our Process</Badge>
            <h2 className="mt-5 font-heading text-3xl font-bold text-textprimary md:text-4xl">
              From Brief to Delivery
            </h2>
            <ProcessTimeline steps={processSteps} />
          </div>
        </section>
      )}

      {/* Featured creative work */}
      {featuredWork.length > 0 && (
        <section className="border-y border-bordercustom bg-bgsecondary py-24">
          <h2 className="mx-auto max-w-7xl px-6 font-heading text-3xl font-bold text-textprimary md:px-10 md:text-4xl">
            Featured Creative Work
          </h2>
          <div className="mt-10">
            <Marquee speed={40}>
              {featuredWork.map((item) => (
                <div
                  key={item.id}
                  className="relative mx-3 aspect-4/5 w-72 shrink-0 overflow-hidden rounded-2xl border border-bordercustom bg-bgcard"
                >
                  {item.thumbnail_url && (
                    <Image
                      src={item.thumbnail_url}
                      alt={item.title}
                      fill
                      sizes="288px"
                      className="object-cover"
                    />
                  )}
                  <div className="absolute inset-0 bg-linear-to-t from-black/80 to-transparent" />
                  <span className="absolute bottom-4 left-4 font-heading text-sm font-semibold text-textprimary">
                    {item.title}
                  </span>
                </div>
              ))}
            </Marquee>
          </div>
        </section>
      )}

      {/* FAQ */}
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

      <CtaStrip headline="Ready for content that actually converts?" />
    </>
  );
}
