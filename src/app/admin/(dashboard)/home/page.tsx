import HomeEditor from "./HomeEditor";
import {
  getFaqs,
  getPageHero,
  getPortfolioItems,
  getProcessSteps,
  getSiteSettings,
  getStats,
  getTestimonials,
  getTrustLogos,
  getValueBlocks,
} from "@/lib/supabase/queries";

export default async function AdminHomePage() {
  const [hero, trustLogos, portfolioItems, stats, testimonials, siteSettings, processSteps, whyChooseBlocks, faqs] =
    await Promise.all([
      getPageHero("home"),
      getTrustLogos(),
      getPortfolioItems(),
      getStats("home"),
      getTestimonials(),
      getSiteSettings(),
      getProcessSteps("home"),
      getValueBlocks("home", "why-choose"),
      getFaqs("home"),
    ]);

  if (!hero || !siteSettings) {
    return <p className="text-sm text-textsecondary">Seed data not found. Run supabase/seed.sql first.</p>;
  }

  return (
    <HomeEditor
      hero={hero}
      trustLogos={trustLogos}
      portfolioItems={portfolioItems}
      stats={stats}
      testimonials={testimonials}
      siteSettings={siteSettings}
      processSteps={processSteps}
      whyChooseBlocks={whyChooseBlocks}
      faqs={faqs}
    />
  );
}
