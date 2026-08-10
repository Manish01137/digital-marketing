import { cache } from "react";
import { createClient, createServiceClient } from "./server";
import type {
  AboutContent,
  ApproachBlock,
  ContactSubmission,
  Faq,
  Industry,
  PageHero,
  PageKey,
  PortfolioItem,
  ProcessStep,
  Service,
  ServiceCategory,
  SiteSettings,
  Stat,
  TeamMember,
  TechLogo,
  Testimonial,
  TrustLogo,
  ValueBlock,
  ValueBlockType,
} from "@/lib/types";

// Public pages must never hard-crash on a Supabase problem (missing env vars
// before setup is finished, a transient outage, etc). Every query is wrapped
// so a failure degrades to null/[] and the page's own fallback copy renders
// instead of a 500.
async function safe<T>(run: () => Promise<T>, fallback: T): Promise<T> {
  try {
    return await run();
  } catch {
    return fallback;
  }
}

// Cached per-request: layout, Header, Footer, and generateMetadata each ask
// for these independently, so this dedupes them to a single Supabase call.
export const getSiteSettings = cache(async (): Promise<SiteSettings | null> => {
  return safe(async () => {
    const supabase = await createClient();
    const { data } = await supabase.from("site_settings").select("*").limit(1).maybeSingle();
    return data;
  }, null);
});

export const getPageHero = cache(async (pageKey: PageKey): Promise<PageHero | null> => {
  return safe(async () => {
    const supabase = await createClient();
    const { data } = await supabase
      .from("page_hero")
      .select("*")
      .eq("page_key", pageKey)
      .maybeSingle();
    return data;
  }, null);
});

export async function getStats(pageKey: PageKey): Promise<Stat[]> {
  return safe(async () => {
    const supabase = await createClient();
    const { data } = await supabase
      .from("stats")
      .select("*")
      .eq("page_key", pageKey)
      .order("sort_order", { ascending: true });
    return data ?? [];
  }, []);
}

export async function getTestimonials(): Promise<Testimonial[]> {
  return safe(async () => {
    const supabase = await createClient();
    const { data } = await supabase
      .from("testimonials")
      .select("*")
      .order("sort_order", { ascending: true });
    return data ?? [];
  }, []);
}

export async function getServices(category?: ServiceCategory): Promise<Service[]> {
  return safe(async () => {
    const supabase = await createClient();
    let query = supabase.from("services").select("*").order("sort_order", { ascending: true });
    if (category) query = query.eq("category", category);
    const { data } = await query;
    return data ?? [];
  }, []);
}

export async function getPortfolioItems(options?: {
  category?: ServiceCategory;
  featuredOnly?: boolean;
  limit?: number;
}): Promise<PortfolioItem[]> {
  return safe(async () => {
    const supabase = await createClient();
    let query = supabase.from("portfolio_items").select("*").order("sort_order", { ascending: true });
    if (options?.category) query = query.eq("category", options.category);
    if (options?.featuredOnly) query = query.eq("featured", true);
    if (options?.limit) query = query.limit(options.limit);
    const { data } = await query;
    return data ?? [];
  }, []);
}

export async function getTeamMembers(): Promise<TeamMember[]> {
  return safe(async () => {
    const supabase = await createClient();
    const { data } = await supabase
      .from("team_members")
      .select("*")
      .order("sort_order", { ascending: true });
    return data ?? [];
  }, []);
}

export async function getTrustLogos(): Promise<TrustLogo[]> {
  return safe(async () => {
    const supabase = await createClient();
    const { data } = await supabase
      .from("trust_logos")
      .select("*")
      .order("sort_order", { ascending: true });
    return data ?? [];
  }, []);
}

export async function getTechLogos(): Promise<TechLogo[]> {
  return safe(async () => {
    const supabase = await createClient();
    const { data } = await supabase
      .from("tech_logos")
      .select("*")
      .order("sort_order", { ascending: true });
    return data ?? [];
  }, []);
}

export async function getApproachBlocks(): Promise<ApproachBlock[]> {
  return safe(async () => {
    const supabase = await createClient();
    const { data } = await supabase
      .from("approach_blocks")
      .select("*")
      .order("sort_order", { ascending: true });
    return data ?? [];
  }, []);
}

export async function getAboutContent(): Promise<AboutContent | null> {
  return safe(async () => {
    const supabase = await createClient();
    const { data } = await supabase.from("about_content").select("*").limit(1).maybeSingle();
    return data;
  }, null);
}

export async function getProcessSteps(pageKey: PageKey): Promise<ProcessStep[]> {
  return safe(async () => {
    const supabase = await createClient();
    const { data } = await supabase
      .from("process_steps")
      .select("*")
      .eq("page_key", pageKey)
      .order("sort_order", { ascending: true });
    return data ?? [];
  }, []);
}

export async function getFaqs(pageKey: PageKey): Promise<Faq[]> {
  return safe(async () => {
    const supabase = await createClient();
    const { data } = await supabase
      .from("faqs")
      .select("*")
      .eq("page_key", pageKey)
      .order("sort_order", { ascending: true });
    return data ?? [];
  }, []);
}

export async function getValueBlocks(pageKey: PageKey, blockType: ValueBlockType): Promise<ValueBlock[]> {
  return safe(async () => {
    const supabase = await createClient();
    const { data } = await supabase
      .from("value_blocks")
      .select("*")
      .eq("page_key", pageKey)
      .eq("block_type", blockType)
      .order("sort_order", { ascending: true });
    return data ?? [];
  }, []);
}

export async function getIndustries(): Promise<Industry[]> {
  return safe(async () => {
    const supabase = await createClient();
    const { data } = await supabase
      .from("industries")
      .select("*")
      .order("sort_order", { ascending: true });
    return data ?? [];
  }, []);
}

/** Admin-only: contact_submissions has no anon SELECT policy (only public
 * INSERT), so reading it back requires the service-role client. Only call
 * this from routes already gated by proxy.ts (the /admin dashboard). */
export async function getContactSubmissions(limit = 50): Promise<ContactSubmission[]> {
  return safe(async () => {
    const supabase = createServiceClient();
    const { data } = await supabase
      .from("contact_submissions")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(limit);
    return data ?? [];
  }, []);
}
