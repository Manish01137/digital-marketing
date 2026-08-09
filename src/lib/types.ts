export type PageKey =
  | "home"
  | "about"
  | "services-creative"
  | "services-growth-tech"
  | "portfolio"
  | "contact";

export type ServiceCategory = "creative" | "growth-tech";

export type ValueBlockType = "mission-vision" | "values" | "why-choose";

export interface SiteSettings {
  id: string;
  logo_url: string | null;
  agency_name: string | null;
  phone: string | null;
  email: string | null;
  address: string | null;
  working_hours: string | null;
  instagram_url: string | null;
  linkedin_url: string | null;
  youtube_url: string | null;
  footer_tagline: string | null;
  ticker_text: string | null;
  nav_cta_text: string | null;
  contact_form_recipient_email: string | null;
  color_primary: string;
  color_secondary: string;
  font_family: FontFamilyKey;
}

export type FontFamilyKey = "system" | "inter" | "poppins" | "sora" | "spacegrotesk" | "manrope";

export interface PageHero {
  id: string;
  page_key: PageKey;
  badge_text: string | null;
  headline: string;
  subheadline: string | null;
  cta_primary_text: string | null;
  cta_secondary_text: string | null;
  background_image_url: string | null;
  background_video_url: string | null;
  tile_creative_image_url: string | null;
  tile_creative_label: string | null;
  tile_growth_image_url: string | null;
  tile_growth_label: string | null;
  // "Intro / Value Prop" block — used by Home (with float images) and both
  // Services pages (single image only, floats stay null).
  intro_heading: string | null;
  intro_text: string | null;
  intro_image_url: string | null;
  intro_image_float_left_url: string | null;
  intro_image_float_right_url: string | null;
  intro_cta_text: string | null;
}

export interface Stat {
  id: string;
  page_key: PageKey;
  label: string;
  number: number;
  suffix: string | null;
  sort_order: number;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string | null;
  company: string | null;
  avatar_url: string | null;
  quote: string;
  rating: number;
  featured: boolean;
  sort_order: number;
}

export interface Service {
  id: string;
  category: ServiceCategory;
  name: string;
  description: string | null;
  image_url: string | null;
  hover_image_url: string | null;
  bullets: string[] | null;
  sort_order: number;
}

export interface PortfolioItem {
  id: string;
  title: string;
  category: ServiceCategory;
  thumbnail_url: string | null;
  description: string | null;
  external_link: string | null;
  tags: string[] | null;
  featured: boolean;
  sort_order: number;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string | null;
  photo_url: string | null;
  bio: string | null;
  social_linkedin: string | null;
  social_instagram: string | null;
  sort_order: number;
}

export interface TrustLogo {
  id: string;
  image_url: string;
  alt_text: string | null;
  sort_order: number;
}

export interface TechLogo {
  id: string;
  image_url: string;
  label: string | null;
  sort_order: number;
}

export interface ApproachBlock {
  id: string;
  icon: string;
  heading: string;
  description: string | null;
  sort_order: number;
}

export interface AboutContent {
  id: string;
  story_heading: string | null;
  story_text: string | null;
  story_image_url: string | null;
  mission_text: string | null;
  careers_teaser_text: string | null;
}

export interface ProcessStep {
  id: string;
  page_key: PageKey;
  step_number: number;
  title: string;
  description: string | null;
  icon_name: string | null;
  sort_order: number;
}

export interface Faq {
  id: string;
  page_key: PageKey;
  question: string;
  answer: string;
  sort_order: number;
}

export interface ValueBlock {
  id: string;
  page_key: PageKey;
  block_type: ValueBlockType;
  icon_name: string;
  title: string;
  description: string | null;
  sort_order: number;
}

export interface Industry {
  id: string;
  name: string;
  sort_order: number;
}

export interface ContactSubmission {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  service_interested_in: string | null;
  message: string;
  created_at: string;
}
