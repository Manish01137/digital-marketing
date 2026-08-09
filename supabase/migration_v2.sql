-- Glowrithm Media — v2 migration
-- Run this against the EXISTING live project (already has v1 schema + seed
-- data from this morning). Extends tables in place rather than dropping them
-- — chosen deliberately so nothing already seeded gets lost. Run once in the
-- Supabase SQL Editor, after schema.sql/seed.sql (v1) have already run.
--
-- Note: About's "Our Approach" section keeps using the existing
-- `approach_blocks` table rather than migrating into the new `value_blocks`
-- table below — it already does exactly what v2 needs for that one section,
-- so migrating it would just be data-shuffling for no visible change.
-- `value_blocks` is used for the *new* block-grid sections v2 introduces
-- (Mission/Vision, Values, Why-Choose-Us on both service pages).

-- ── page_hero: hero badge + the "intro / value prop" block used on Home
--    (asymmetric 3-image composition) and both Services pages (single image) ──
alter table page_hero add column if not exists badge_text text;
alter table page_hero add column if not exists intro_heading text;
alter table page_hero add column if not exists intro_text text;
alter table page_hero add column if not exists intro_image_url text;
alter table page_hero add column if not exists intro_image_float_left_url text;
alter table page_hero add column if not exists intro_image_float_right_url text;
alter table page_hero add column if not exists intro_cta_text text;

-- ── testimonials: company name + featured flag (Portfolio's spotlight) ────
alter table testimonials add column if not exists company text;
alter table testimonials add column if not exists featured boolean not null default false;

-- ── services: second image shown on card hover-reveal ─────────────────────
alter table services add column if not exists hover_image_url text;

-- ── portfolio_items: tag pills shown on each card ──────────────────────────
alter table portfolio_items add column if not exists tags text[] default '{}';

-- ── team_members: social links ─────────────────────────────────────────────
alter table team_members add column if not exists social_linkedin text;
alter table team_members add column if not exists social_instagram text;

-- ── trust_logos: accessible alt text per logo ──────────────────────────────
alter table trust_logos add column if not exists alt_text text;

-- ── about_content: careers teaser banner line ──────────────────────────────
alter table about_content add column if not exists careers_teaser_text text;

-- ── process_steps: now shared across pages (Home + Creative Services) ─────
alter table process_steps add column if not exists page_key text;
update process_steps set page_key = 'services-creative' where page_key is null;
alter table process_steps alter column page_key set not null;
alter table process_steps add constraint process_steps_page_key_check
  check (page_key in ('home', 'about', 'services-creative', 'services-growth-tech', 'portfolio', 'contact'));
alter table process_steps rename column heading to title;
alter table process_steps add column if not exists icon_name text;

-- ── site_settings: agency name (nav/logo alt) + contact form recipient ────
alter table site_settings add column if not exists agency_name text default 'Glowrithm Media';
alter table site_settings add column if not exists contact_form_recipient_email text;

-- ── faqs ────────────────────────────────────────────────────────────────────
create table if not exists faqs (
  id uuid primary key default gen_random_uuid(),
  page_key text not null check (
    page_key in ('home', 'about', 'services-creative', 'services-growth-tech', 'portfolio', 'contact')
  ),
  question text not null,
  answer text not null,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);
alter table faqs enable row level security;
create policy "public read" on faqs for select using (true);

-- ── value_blocks (Mission/Vision, Values, Why-Choose-Us grids) ────────────
create table if not exists value_blocks (
  id uuid primary key default gen_random_uuid(),
  page_key text not null check (
    page_key in ('home', 'about', 'services-creative', 'services-growth-tech', 'portfolio', 'contact')
  ),
  block_type text not null check (block_type in ('mission-vision', 'values', 'why-choose')),
  icon_name text not null default 'Sparkles',
  title text not null,
  description text,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);
alter table value_blocks enable row level security;
create policy "public read" on value_blocks for select using (true);

-- ── industries (Portfolio tag cloud) ───────────────────────────────────────
create table if not exists industries (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);
alter table industries enable row level security;
create policy "public read" on industries for select using (true);
