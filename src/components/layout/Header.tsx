import { getPageHero, getSiteSettings } from "@/lib/supabase/queries";
import HeaderClient from "./HeaderClient";

export default async function Header() {
  const [siteSettings, creativeHero, growthTechHero] = await Promise.all([
    getSiteSettings(),
    getPageHero("services-creative"),
    getPageHero("services-growth-tech"),
  ]);

  return (
    <HeaderClient
      logoUrl={siteSettings?.logo_url ?? null}
      agencyName={siteSettings?.agency_name ?? "Emberyx"}
      navCtaText={siteSettings?.nav_cta_text ?? "Let's Talk"}
      creativeThumb={creativeHero?.background_image_url ?? null}
      growthTechThumb={growthTechHero?.background_image_url ?? null}
      email={siteSettings?.email ?? null}
      phone={siteSettings?.phone ?? null}
    />
  );
}
