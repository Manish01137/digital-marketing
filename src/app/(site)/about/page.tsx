import Image from "next/image";
import Link from "next/link";
import PageHero from "@/components/ui/PageHero";
import CtaStrip from "@/components/ui/CtaStrip";
import ScrollReveal from "@/components/ui/ScrollReveal";
import StatCounter from "@/components/ui/StatCounter";
import DynamicIcon from "@/components/ui/DynamicIcon";
import Badge from "@/components/ui/Badge";
import {
  getAboutContent,
  getApproachBlocks,
  getPageHero,
  getStats,
  getTeamMembers,
  getValueBlocks,
} from "@/lib/supabase/queries";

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
        badgeText={hero?.badge_text ?? "About Emberyx"}
        headline={hero?.headline ?? "We're Emberyx."}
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
              <div
                key={block.id}
                className="rounded-2xl border border-bordercustom bg-bgsecondary p-8"
              >
                <DynamicIcon name={block.icon_name} className="text-redprimary" />
                <h3 className="mt-4 font-heading text-xl font-bold text-textprimary">
                  {block.title}
                </h3>
                {block.description && (
                  <p className="mt-3 text-textsecondary">{block.description}</p>
                )}
              </div>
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
                <div
                  key={block.id}
                  className="rounded-2xl border border-bordercustom bg-bgcard p-6"
                >
                  <DynamicIcon name={block.icon} className="text-redprimary" />
                  <h3 className="mt-4 font-heading text-lg font-semibold text-textprimary">
                    {block.heading}
                  </h3>
                  {block.description && (
                    <p className="mt-2 text-sm text-textsecondary">{block.description}</p>
                  )}
                </div>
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
              <div key={block.id} className="rounded-2xl border border-bordercustom bg-bgcard p-6">
                <DynamicIcon name={block.icon_name} className="text-yellowaccent" />
                <h3 className="mt-4 font-heading text-base font-semibold text-textprimary">
                  {block.title}
                </h3>
                {block.description && (
                  <p className="mt-2 text-sm text-textsecondary">{block.description}</p>
                )}
              </div>
            ))}
          </ScrollReveal>
        </section>
      )}

      {/* Team / Founder */}
      {team.length > 0 && (
        <section className="border-t border-bordercustom bg-bgsecondary px-6 py-24 md:px-10">
          <div className="mx-auto max-w-7xl">
            <Badge>The People</Badge>
            <h2 className="mt-5 font-heading text-3xl font-bold text-textprimary md:text-4xl">
              {team.length === 1 ? "Founder" : "Team"}
            </h2>
            <ScrollReveal
              stagger
              className="mt-10 grid gap-8 sm:grid-cols-2 md:grid-cols-3"
            >
              {team.map((member) => (
                <div key={member.id} className="text-center sm:text-left">
                  <div className="relative mx-auto aspect-square w-full max-w-55 overflow-hidden rounded-2xl border border-bordercustom bg-bgcard transition-shadow hover:shadow-lg hover:shadow-yellow-500/10 sm:mx-0">
                    {member.photo_url ? (
                      <Image
                        src={member.photo_url}
                        alt={member.name}
                        fill
                        sizes="220px"
                        className="object-cover"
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
