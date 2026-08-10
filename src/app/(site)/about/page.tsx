import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Quote } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import CtaStrip from "@/components/ui/CtaStrip";
import ScrollReveal from "@/components/ui/ScrollReveal";
import StatCounter from "@/components/ui/StatCounter";
import Badge from "@/components/ui/Badge";
import ValueBlockCard from "@/components/ui/ValueBlockCard";
import {
  getAboutContent,
  getApproachBlocks,
  getPageHero,
  getStats,
  getTeamMembers,
  getValueBlocks,
} from "@/lib/supabase/queries";

export async function generateMetadata(): Promise<Metadata> {
  const hero = await getPageHero("about");
  const title = hero?.headline ?? "About Glowrithm Media";
  const description =
    hero?.subheadline ??
    "Glowrithm Media is a social media marketing agency based in Gwalior, Madhya Pradesh, built to move brands forward — one launch, one campaign, one result at a time.";
  return {
    // Headline already includes the brand name ("We're Glowrithm Media."),
    // so bypass the "%s | Glowrithm Media" template with an absolute title.
    title: { absolute: title },
    description,
    alternates: { canonical: "/about" },
    openGraph: { title, description, url: "/about" },
    twitter: { title, description },
  };
}

export default async function AboutPage() {
  const [hero, about, approachBlocks, team, stats, missionVision, values] = await Promise.all([
    getPageHero("about"),
    getAboutContent(),
    getApproachBlocks(),
    getTeamMembers(),
    getStats("about"),
    getValueBlocks("about", "mission-vision"),
    getValueBlocks("about", "values"),
  ]);

  return (
    <>
      <PageHero
        badgeText={hero?.badge_text ?? "About Glowrithm Media"}
        headline={hero?.headline ?? "We're Glowrithm Media."}
        subheadline={hero?.subheadline}
        backgroundImageUrl={hero?.background_image_url}
        ctaPrimaryText={hero?.cta_primary_text}
      />

      {/* Our Story */}
      {about && (
        <section className="mx-auto max-w-7xl px-6 py-24 md:px-10">
          <div className="grid items-center gap-10 md:grid-cols-2 md:gap-16">
            <ScrollReveal>
              {about.story_image_url && (
                <div className="relative aspect-4/3 overflow-hidden rounded-2xl border border-bordercustom bg-bgcard">
                  <Image
                    src={about.story_image_url}
                    alt=""
                    fill
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="object-cover"
                  />
                </div>
              )}
            </ScrollReveal>
            <ScrollReveal delay={0.1}>
              <Badge>Our Story</Badge>
              <h2 className="mt-5 font-heading text-3xl font-bold text-textprimary md:text-4xl">
                {about.story_heading ?? "How We Started"}
              </h2>
              {about.story_text && (
                <p className="mt-6 whitespace-pre-line text-textsecondary">{about.story_text}</p>
              )}
            </ScrollReveal>
          </div>
        </section>
      )}

      {/* Mission & Vision */}
      {missionVision.length > 0 && (
        <section className="mx-auto max-w-7xl px-6 pb-24 md:px-10">
          <ScrollReveal stagger className="grid gap-6 sm:grid-cols-2">
            {missionVision.map((block) => (
              <ValueBlockCard
                key={block.id}
                icon={block.icon_name}
                title={block.title}
                description={block.description}
                size="lg"
              />
            ))}
          </ScrollReveal>
        </section>
      )}

      {/* Our Approach */}
      {approachBlocks.length > 0 && (
        <section className="border-y border-bordercustom bg-bgsecondary px-6 py-24 md:px-10">
          <div className="mx-auto max-w-7xl">
            <Badge>How We Think</Badge>
            <h2 className="mt-5 font-heading text-3xl font-bold text-textprimary md:text-4xl">
              Our Approach
            </h2>
            <ScrollReveal
              stagger
              className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
            >
              {approachBlocks.map((block) => (
                <ValueBlockCard
                  key={block.id}
                  icon={block.icon}
                  title={block.heading}
                  description={block.description}
                />
              ))}
            </ScrollReveal>
          </div>
        </section>
      )}

      {/* Values */}
      {values.length > 0 && (
        <section className="mx-auto max-w-7xl px-6 py-24 md:px-10">
          <Badge>What We Stand For</Badge>
          <h2 className="mt-5 font-heading text-3xl font-bold text-textprimary md:text-4xl">
            Our Values
          </h2>
          <ScrollReveal stagger className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((block) => (
              <ValueBlockCard
                key={block.id}
                icon={block.icon_name}
                title={block.title}
                description={block.description}
                accent="yellow"
              />
            ))}
          </ScrollReveal>
        </section>
      )}

      {/* Founder spotlight (single founder) / Team grid (multiple) */}
      {team.length === 1 ? (
        <section className="relative overflow-hidden border-t border-bordercustom bg-bgsecondary px-6 py-24 md:px-10">
          <Quote
            aria-hidden="true"
            className="pointer-events-none absolute -top-6 right-6 h-40 w-40 text-yellowaccent opacity-[0.04] md:right-24"
          />
          <div className="mx-auto grid max-w-7xl items-center gap-14 md:grid-cols-[minmax(0,380px)_1fr] md:gap-20">
            <ScrollReveal>
              <div className="group relative mx-auto max-w-80 md:mx-0">
                <div
                  aria-hidden="true"
                  className="absolute -inset-3 -z-10 rounded-[1.75rem] border border-redprimary/30 transition-transform duration-500 ease-out group-hover:-translate-y-1 group-hover:translate-x-1"
                />
                <div className="relative aspect-4/5 overflow-hidden rounded-3xl border border-bordercustom bg-bgcard transition-all duration-400 ease-out group-hover:-translate-y-1.5 group-hover:border-yellowaccent group-hover:shadow-2xl group-hover:shadow-yellow-500/15">
                  {team[0].photo_url ? (
                    <Image
                      src={team[0].photo_url}
                      alt={team[0].name}
                      fill
                      sizes="320px"
                      className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center font-heading text-6xl font-bold text-textsecondary">
                      {team[0].name.charAt(0)}
                    </div>
                  )}
                </div>
                {team[0].role && (
                  <span className="absolute -bottom-4 left-1/2 -translate-x-1/2 rounded-full border border-redprimary bg-bgprimary px-5 py-2 text-xs font-bold whitespace-nowrap text-redprimary shadow-lg shadow-black/40">
                    {team[0].role}
                  </span>
                )}
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.1}>
              <Badge>Meet the Founder</Badge>
              <h2 className="mt-5 font-heading text-3xl font-bold text-textprimary md:text-4xl">
                {team[0].name}
              </h2>
              {team[0].bio && (
                <p className="mt-5 max-w-xl text-lg leading-relaxed text-textsecondary">
                  {team[0].bio}
                </p>
              )}
              {(team[0].social_linkedin || team[0].social_instagram) && (
                <div className="mt-8 flex gap-3">
                  {team[0].social_linkedin && (
                    <a
                      href={team[0].social_linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${team[0].name} on LinkedIn`}
                      className="flex h-11 w-11 items-center justify-center rounded-full border border-bordercustom transition-all duration-300 hover:-translate-y-1 hover:border-redprimary hover:shadow-lg hover:shadow-redprimary/20"
                    >
                      <Image src="/images/social/linkedin.svg" alt="" width={16} height={16} />
                    </a>
                  )}
                  {team[0].social_instagram && (
                    <a
                      href={team[0].social_instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${team[0].name} on Instagram`}
                      className="flex h-11 w-11 items-center justify-center rounded-full border border-bordercustom transition-all duration-300 hover:-translate-y-1 hover:border-redprimary hover:shadow-lg hover:shadow-redprimary/20"
                    >
                      <Image src="/images/social/instagram.svg" alt="" width={16} height={16} />
                    </a>
                  )}
                </div>
              )}
            </ScrollReveal>
          </div>
        </section>
      ) : (
        team.length > 1 && (
          <section className="border-t border-bordercustom bg-bgsecondary px-6 py-24 md:px-10">
            <div className="mx-auto max-w-7xl">
              <Badge>The People</Badge>
              <h2 className="mt-5 font-heading text-3xl font-bold text-textprimary md:text-4xl">
                Team
              </h2>
              <ScrollReveal stagger className="mt-10 grid gap-8 sm:grid-cols-2 md:grid-cols-3">
                {team.map((member) => (
                  <div key={member.id} className="group text-center sm:text-left">
                    <div className="relative mx-auto aspect-square w-full max-w-55 overflow-hidden rounded-2xl border border-bordercustom bg-bgcard transition-all duration-400 ease-out group-hover:-translate-y-1.5 group-hover:border-yellowaccent group-hover:shadow-xl group-hover:shadow-yellow-500/15 sm:mx-0">
                      {member.photo_url ? (
                        <Image
                          src={member.photo_url}
                          alt={member.name}
                          fill
                          sizes="220px"
                          className="object-cover transition-transform duration-500 ease-out group-hover:scale-110"
                        />
                      ) : (
                        <div className="flex h-full items-center justify-center font-heading text-5xl font-bold text-textsecondary">
                          {member.name.charAt(0)}
                        </div>
                      )}
                    </div>
                    <h3 className="mt-4 font-heading text-lg font-semibold text-textprimary">
                      {member.name}
                    </h3>
                    {member.role && <p className="text-sm text-redprimary">{member.role}</p>}
                    {member.bio && (
                      <p className="mt-2 text-sm text-textsecondary">{member.bio}</p>
                    )}
                    {(member.social_linkedin || member.social_instagram) && (
                      <div className="mt-3 flex justify-center gap-3 sm:justify-start">
                        {member.social_linkedin && (
                          <a
                            href={member.social_linkedin}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-xs text-textsecondary hover:text-redprimary"
                          >
                            LinkedIn
                          </a>
                        )}
                        {member.social_instagram && (
                          <a
                            href={member.social_instagram}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-xs text-textsecondary hover:text-redprimary"
                          >
                            Instagram
                          </a>
                        )}
                      </div>
                    )}
                  </div>
                ))}
              </ScrollReveal>
            </div>
          </section>
        )
      )}

      {/* Milestones */}
      {stats.length > 0 && (
        <section className="border-t border-bordercustom px-6 py-24 md:px-10">
          <ScrollReveal
            stagger
            className="mx-auto grid max-w-7xl grid-cols-2 gap-8 md:grid-cols-4"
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
        </section>
      )}

      {/* Careers Teaser */}
      {about?.careers_teaser_text && (
        <section className="border-t border-bordercustom bg-bgsecondary px-6 py-16 text-center md:px-10">
          <p className="font-heading text-xl font-bold text-textprimary md:text-2xl">
            {about.careers_teaser_text}
          </p>
          <Link
            href="/contact"
            className="mt-6 inline-block rounded-full border border-bordercustom px-7 py-3 text-sm font-semibold text-textprimary transition-colors hover:border-redprimary hover:text-redprimary"
          >
            Get In Touch
          </Link>
        </section>
      )}

      <CtaStrip headline="Let's build your brand's next chapter." />
    </>
  );
}
