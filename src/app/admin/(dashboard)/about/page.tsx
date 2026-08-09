import AboutEditor from "./AboutEditor";
import {
  getAboutContent,
  getApproachBlocks,
  getPageHero,
  getStats,
  getTeamMembers,
  getValueBlocks,
} from "@/lib/supabase/queries";

export default async function AdminAboutPage() {
  const [hero, about, approachBlocks, team, stats, missionVision, values] = await Promise.all([
    getPageHero("about"),
    getAboutContent(),
    getApproachBlocks(),
    getTeamMembers(),
    getStats("about"),
    getValueBlocks("about", "mission-vision"),
    getValueBlocks("about", "values"),
  ]);

  if (!hero || !about) {
    return <p className="text-sm text-textsecondary">Seed data not found. Run supabase/seed.sql first.</p>;
  }

  return (
    <AboutEditor
      hero={hero}
      about={about}
      approachBlocks={approachBlocks}
      team={team}
      stats={stats}
      missionVision={missionVision}
      values={values}
    />
  );
}
