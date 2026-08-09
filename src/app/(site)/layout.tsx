import type { ReactNode } from "react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import CustomCursor from "@/components/ui/CustomCursor";
import ChatWidget from "@/components/ui/ChatWidget";
import { getSiteSettings } from "@/lib/supabase/queries";
import { buildThemeCss, getFontOption, googleFontsHref } from "@/lib/theme";

export default async function SiteLayout({ children }: { children: ReactNode }) {
  const siteSettings = await getSiteSettings();

  // Falls back to globals.css's hardcoded defaults if settings can't be
  // fetched (matches the rest of the site's "never hard-crash" data layer).
  const themeCss = siteSettings
    ? buildThemeCss(siteSettings)
    : null;
  const fontOption = getFontOption(siteSettings?.font_family);
  const fontHref = googleFontsHref(fontOption);

  return (
    <>
      {fontHref && <link rel="stylesheet" href={fontHref} />}
      {themeCss && <style>{themeCss}</style>}
      <CustomCursor />
      <Header />
      <main className="flex-1 pt-18">{children}</main>
      <Footer />
      <ChatWidget />
    </>
  );
}
