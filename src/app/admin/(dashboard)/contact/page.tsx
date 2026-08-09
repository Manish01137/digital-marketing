import ContactEditor from "./ContactEditor";
import { getContactSubmissions, getPageHero, getSiteSettings } from "@/lib/supabase/queries";

export default async function AdminContactPage() {
  const [hero, siteSettings, submissions] = await Promise.all([
    getPageHero("contact"),
    getSiteSettings(),
    getContactSubmissions(),
  ]);

  if (!hero || !siteSettings) {
    return <p className="text-sm text-textsecondary">Seed data not found. Run supabase/seed.sql first.</p>;
  }

  return <ContactEditor hero={hero} siteSettings={siteSettings} submissions={submissions} />;
}
