import PortfolioEditor from "./PortfolioEditor";
import { getIndustries, getPageHero, getPortfolioItems, getStats } from "@/lib/supabase/queries";

export default async function AdminPortfolioPage() {
  const [hero, items, stats, industries] = await Promise.all([
    getPageHero("portfolio"),
    getPortfolioItems(),
    getStats("portfolio"),
    getIndustries(),
  ]);

  if (!hero) {
    return <p className="text-sm text-textsecondary">Seed data not found. Run supabase/seed.sql first.</p>;
  }

  return <PortfolioEditor hero={hero} items={items} stats={stats} industries={industries} />;
}
