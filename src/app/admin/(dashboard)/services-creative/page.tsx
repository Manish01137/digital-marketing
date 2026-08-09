import CreativeServicesEditor from "./CreativeServicesEditor";
import { getFaqs, getPageHero, getProcessSteps, getServices, getValueBlocks } from "@/lib/supabase/queries";

export default async function AdminCreativeServicesPage() {
  const [hero, services, processSteps, whyChooseBlocks, faqs] = await Promise.all([
    getPageHero("services-creative"),
    getServices("creative"),
    getProcessSteps("services-creative"),
    getValueBlocks("services-creative", "why-choose"),
    getFaqs("services-creative"),
  ]);

  if (!hero) {
    return <p className="text-sm text-textsecondary">Seed data not found. Run supabase/seed.sql first.</p>;
  }

  return (
    <CreativeServicesEditor
      hero={hero}
      services={services}
      processSteps={processSteps}
      whyChooseBlocks={whyChooseBlocks}
      faqs={faqs}
    />
  );
}
