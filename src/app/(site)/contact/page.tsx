import type { Metadata } from "next";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import ContactForm from "./ContactForm";
import { getPageHero, getServices, getSiteSettings } from "@/lib/supabase/queries";

export async function generateMetadata(): Promise<Metadata> {
  const hero = await getPageHero("contact");
  const title = hero?.headline ?? "Contact Glowrithm Media";
  const description =
    hero?.subheadline ??
    "Get in touch with Glowrithm Media — City Centre, Gwalior, Madhya Pradesh. Book a free strategy call for creative content and growth marketing.";
  return {
    title,
    description,
    alternates: { canonical: "/contact" },
    openGraph: { title, description, url: "/contact" },
    twitter: { title, description },
  };
}

export default async function ContactPage() {
  const [hero, siteSettings, creativeServices, growthTechServices] = await Promise.all([
    getPageHero("contact"),
    getSiteSettings(),
    getServices("creative"),
    getServices("growth-tech"),
  ]);

  const serviceOptions = [
    "Creative & Content (General)",
    "Growth & Technology (General)",
    ...creativeServices.map((s) => s.name),
    ...growthTechServices.map((s) => s.name),
  ];

  const mapSrc = siteSettings?.address
    ? `https://maps.google.com/maps?q=${encodeURIComponent(siteSettings.address)}&output=embed`
    : null;

  return (
    <>
      <PageHero
        badgeText={hero?.badge_text ?? "Get In Touch"}
        headline={hero?.headline ?? "Let's Build Something."}
        subheadline={hero?.subheadline}
        backgroundImageUrl={hero?.background_image_url}
        compact
      />

      <section className="mx-auto max-w-7xl px-6 py-16 md:px-10">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_1fr]">
          <ContactForm serviceOptions={serviceOptions} />

          <div className="space-y-6">
            <div className="space-y-5 rounded-2xl border border-bordercustom bg-bgcard p-6">
              {siteSettings?.phone && (
                <div className="flex items-start gap-3">
                  <Phone size={18} className="mt-0.5 shrink-0 text-redprimary" />
                  <span className="text-sm text-textprimary/90">{siteSettings.phone}</span>
                </div>
              )}
              {siteSettings?.email && (
                <div className="flex items-start gap-3">
                  <Mail size={18} className="mt-0.5 shrink-0 text-redprimary" />
                  <a
                    href={`mailto:${siteSettings.email}`}
                    className="text-sm text-textprimary/90 hover:text-redprimary"
                  >
                    {siteSettings.email}
                  </a>
                </div>
              )}
              {siteSettings?.address && (
                <div className="flex items-start gap-3">
                  <MapPin size={18} className="mt-0.5 shrink-0 text-redprimary" />
                  <span className="text-sm text-textprimary/90">{siteSettings.address}</span>
                </div>
              )}
              {siteSettings?.working_hours && (
                <div className="flex items-start gap-3">
                  <Clock size={18} className="mt-0.5 shrink-0 text-redprimary" />
                  <span className="text-sm text-textprimary/90">{siteSettings.working_hours}</span>
                </div>
              )}
            </div>

            {mapSrc && (
              <div className="aspect-4/3 overflow-hidden rounded-2xl border border-bordercustom">
                <iframe
                  src={mapSrc}
                  title="Glowrithm Media location"
                  className="h-full w-full grayscale invert-[0.92] contrast-[1.1]"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
