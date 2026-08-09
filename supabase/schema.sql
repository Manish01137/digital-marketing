-- Glowrithm Media — Supabase schema
-- Run this once against a fresh Supabase project (SQL Editor, or `supabase db push`).

create extension if not exists "pgcrypto";

-- ── site_settings (singleton row) ─────────────────────────────────────────
create table if not exists site_settings (
  id uuid primary key default gen_random_uuid(),
  logo_url text,
  phone text,
  email text,
  address text,
  working_hours text,
  instagram_url text,
  linkedin_url text,
  youtube_url text,
  footer_tagline text,
  ticker_text text,
  nav_cta_text text default 'Let''s Talk',
  created_at timestamptz not null default now()
);

-- ── page_hero (one row per page) ──────────────────────────────────────────
create table if not exists page_hero (
  id uuid primary key default gen_random_uuid(),
  page_key text not null unique check (
    page_key in ('home', 'about', 'services-creative', 'services-growth-tech', 'portfolio', 'contact')
  ),
  headline text not null,
  subheadline text,
  cta_primary_text text,
  cta_secondary_text text,
  background_image_url text,
  background_video_url text,
  -- Home-only: the two category-split tiles ("Creative & Content" /
  -- "Growth & Technology"). Null on every other page_key row.
  tile_creative_image_url text,
  tile_creative_label text,
  tile_growth_image_url text,
  tile_growth_label text,
  created_at timestamptz not null default now()
);

-- ── stats ──────────────────────────────────────────────────────────────────
create table if not exists stats (
  id uuid primary key default gen_random_uuid(),
  page_key text not null check (
    page_key in ('home', 'about', 'services-creative', 'services-growth-tech', 'portfolio', 'contact')
  ),
  label text not null,
  number integer not null,
  suffix text,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

-- ── testimonials ───────────────────────────────────────────────────────────
create table if not exists testimonials (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  role text,
  avatar_url text,
  quote text not null,
  rating integer not null default 5 check (rating between 1 and 5),
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

-- ── services ───────────────────────────────────────────────────────────────
create table if not exists services (
  id uuid primary key default gen_random_uuid(),
  category text not null check (category in ('creative', 'growth-tech')),
  name text not null,
  description text,
  image_url text,
  bullets text[] default '{}',
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

-- ── portfolio_items ────────────────────────────────────────────────────────
create table if not exists portfolio_items (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  category text not null check (category in ('creative', 'growth-tech')),
  thumbnail_url text,
  description text,
  external_link text,
  featured boolean not null default false,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

-- ── team_members ───────────────────────────────────────────────────────────
create table if not exists team_members (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  role text,
  photo_url text,
  bio text,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

-- ── trust_logos ────────────────────────────────────────────────────────────
create table if not exists trust_logos (
  id uuid primary key default gen_random_uuid(),
  image_url text not null,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

-- ── tech_logos ─────────────────────────────────────────────────────────────
create table if not exists tech_logos (
  id uuid primary key default gen_random_uuid(),
  image_url text not null,
  label text,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

-- ── approach_blocks (About → "Our Approach") ──────────────────────────────
create table if not exists approach_blocks (
  id uuid primary key default gen_random_uuid(),
  icon text not null default 'Sparkles',
  heading text not null,
  description text,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

-- ── about_content (singleton — "Our Story" + mission) ─────────────────────
create table if not exists about_content (
  id uuid primary key default gen_random_uuid(),
  story_heading text,
  story_text text,
  story_image_url text,
  mission_text text,
  created_at timestamptz not null default now()
);

-- ── process_steps (Creative Services → "Process" timeline) ────────────────
create table if not exists process_steps (
  id uuid primary key default gen_random_uuid(),
  step_number integer not null,
  heading text not null,
  description text,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

-- ── contact_submissions ────────────────────────────────────────────────────
create table if not exists contact_submissions (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  phone text,
  service_interested_in text,
  message text not null,
  created_at timestamptz not null default now()
);

-- ── Storage bucket for admin-uploaded media ───────────────────────────────
insert into storage.buckets (id, name, public)
values ('media', 'media', true)
on conflict (id) do nothing;

-- ── Row Level Security ─────────────────────────────────────────────────────
-- Public pages read with the anon key, so every content table gets an open
-- SELECT policy. All admin writes go through the service-role key (see
-- src/lib/supabase/server.ts → createServiceClient), which bypasses RLS —
-- so no anon INSERT/UPDATE/DELETE policies are needed on content tables.
alter table site_settings enable row level security;
alter table page_hero enable row level security;
alter table stats enable row level security;
alter table testimonials enable row level security;
alter table services enable row level security;
alter table portfolio_items enable row level security;
alter table team_members enable row level security;
alter table trust_logos enable row level security;
alter table tech_logos enable row level security;
alter table approach_blocks enable row level security;
alter table about_content enable row level security;
alter table process_steps enable row level security;
alter table contact_submissions enable row level security;

create policy "public read" on site_settings for select using (true);
create policy "public read" on page_hero for select using (true);
create policy "public read" on stats for select using (true);
create policy "public read" on testimonials for select using (true);
create policy "public read" on services for select using (true);
create policy "public read" on portfolio_items for select using (true);
create policy "public read" on team_members for select using (true);
create policy "public read" on trust_logos for select using (true);
create policy "public read" on tech_logos for select using (true);
create policy "public read" on approach_blocks for select using (true);
create policy "public read" on about_content for select using (true);
create policy "public read" on process_steps for select using (true);

-- Contact form is public and unauthenticated — anon may insert, but only
-- the admin (via service-role key in /admin) can read submissions back.
create policy "public insert" on contact_submissions for insert with check (true);

-- Storage: public read on the media bucket; writes go through the service
-- role key from admin upload routes, so no anon write policy is needed.
create policy "public read media" on storage.objects for select
  using (bucket_id = 'media');
