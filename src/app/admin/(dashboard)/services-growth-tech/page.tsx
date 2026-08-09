import GrowthTechServicesEditor from "./GrowthTechServicesEditor";
import {
  getFaqs,
  getPageHero,
  getPortfolioItems,
  getServices,
  getTechLogos,
  getValueBlocks,
} from "@/lib/supabase/queries";

export default async function AdminGrowthTechServicesPage() {
  const [hero, services, techLogos, portfolioItems, whyChooseBlocks, faqs] = await Promise.all([
    getPageHero("services-growth-tech"),
    getServices("growth-tech"),
    getTechLogos(),
    getPortfolioItems({ category: "growth-tech" }),
    getValueBlocks("services-growth-tech", "why-choose"),
    getFaqs("services-growth-tech"),
  ]);

  if (!hero) {
    return <p className="text-sm text-textsecondary">Seed data not found. Run supabase/seed.sql first.</p>;
  }

  return (
    <GrowthTechServicesEditor
      hero={hero}
      services={services}
      techLogos={techLogos}
      portfolioItems={portfolioItems}
      whyChooseBlocks={whyChooseBlocks}
      faqs={faqs}
    />
  );
}
