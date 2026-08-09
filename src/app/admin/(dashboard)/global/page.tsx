import GlobalEditor from "./GlobalEditor";
import { getSiteSettings } from "@/lib/supabase/queries";

export default async function AdminGlobalPage() {
  const siteSettings = await getSiteSettings();

  if (!siteSettings) {
    return <p className="text-sm text-textsecondary">Seed data not found. Run supabase/seed.sql first.</p>;
  }

  return <GlobalEditor siteSettings={siteSettings} />;
}
