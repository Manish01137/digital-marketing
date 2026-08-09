-- Glowrithm Media — v2 seed additions
-- Run AFTER migration_v2.sql. Populates every new field/table with placeholder
-- content (same "swap before launch" spirit as the v1 seed) so nothing in v2
-- renders empty. Existing v1 rows are UPDATEd in place, never replaced.

-- ── page_hero: badges (all 6 pages) ────────────────────────────────────────
update page_hero set badge_text = 'Social Media Growth Agency' where page_key = 'home';
update page_hero set badge_text = 'About Glowrithm Media' where page_key = 'about';
update page_hero set badge_text = 'Creative & Content' where page_key = 'services-creative';
update page_hero set badge_text = 'Growth & Technology' where page_key = 'services-growth-tech';
update page_hero set badge_text = 'Our Work' where page_key = 'portfolio';
update page_hero set badge_text = 'Get In Touch' where page_key = 'contact';

-- ── page_hero: Home "Value Prop" block (asymmetric image composition) ─────
update page_hero set
  intro_heading = 'We''re Not Just Another Agency',
  intro_text = E'Glowrithm Media started with a simple idea: most agencies split creative and performance into two disconnected teams, and brands pay the price for it.\n\nWe built Glowrithm Media to close that gap — one team, one dashboard, one accountable partner for everything from the reel you post today to the ad spend you scale next quarter.',
  intro_image_url = '/images/valueprop-main.jpg',
  intro_image_float_left_url = '/images/valueprop-float-left.jpg',
  intro_image_float_right_url = '/images/valueprop-float-right.jpg',
  intro_cta_text = 'More About Us'
where page_key = 'home';

-- ── page_hero: Services pages "Intro / Value Prop" block ──────────────────
update page_hero set
  intro_heading = 'Content That Doesn''t Just Look Good — It Performs',
  intro_text = 'Our creative team handles everything from a single reel to a full brand overhaul — shot, edited, and published with your growth numbers in mind, not just likes.',
  intro_image_url = '/images/intro-creative.jpg'
where page_key = 'services-creative';

update page_hero set
  intro_heading = 'Growth Systems Built on Data, Not Guesswork',
  intro_text = 'From paid ads to full product builds, our growth & tech team designs, ships, and optimizes the systems that turn attention into revenue — measured, reported, and iterated on every week.',
  intro_image_url = '/images/intro-growth-tech.jpg'
where page_key = 'services-growth-tech';

-- ── testimonials: company + featured (matched by original v1 quote text) ──
update testimonials set company = 'Placeholder Brand', featured = true
  where quote like 'Working with Glowrithm Media changed how our brand shows up online%';
update testimonials set company = 'Placeholder Co.'
  where quote like 'Placeholder testimonial text — swap in real feedback%';
update testimonials set company = 'Placeholder Ventures'
  where quote like 'Another placeholder quote%';
update testimonials set company = 'Placeholder Studio'
  where quote like 'Placeholder copy for the testimonials grid%';

-- ── services: hover image defaults to the same image already set ──────────
update services set hover_image_url = image_url where hover_image_url is null;

-- ── portfolio_items: tags ──────────────────────────────────────────────────
update portfolio_items set tags = array['Branding', 'Social'] where title = 'Brand Refresh Campaign';
update portfolio_items set tags = array['Video', 'Reels'] where title = 'Reel Series Launch';
update portfolio_items set tags = array['Photography', 'E-commerce'] where title = 'Product Photography Set';
update portfolio_items set tags = array['Influencer', 'UGC'] where title = 'Influencer Launch Campaign';
update portfolio_items set tags = array['Paid Ads', 'Performance'] where title = 'Performance Ads Scale-Up';
update portfolio_items set tags = array['Web Dev', 'E-commerce'] where title = 'E-commerce Website Rebuild';
update portfolio_items set tags = array['SEO', 'Organic'] where title = 'SEO Growth Program';
update portfolio_items set tags = array['Automation', 'AI'] where title = 'WhatsApp Automation Rollout';

-- ── team_members: social links ─────────────────────────────────────────────
update team_members set social_linkedin = '#', social_instagram = '#' where name = 'Shailendra Singh';

-- ── trust_logos: alt text ───────────────────────────────────────────────────
update trust_logos set alt_text = 'Northpeak' where image_url = '/images/trust/northpeak.svg';
update trust_logos set alt_text = 'Velora' where image_url = '/images/trust/velora.svg';
update trust_logos set alt_text = 'Atlas Co' where image_url = '/images/trust/atlasco.svg';
update trust_logos set alt_text = 'Brightline' where image_url = '/images/trust/brightline.svg';
update trust_logos set alt_text = 'Cedarworks' where image_url = '/images/trust/cedarworks.svg';
update trust_logos set alt_text = 'Halcyon' where image_url = '/images/trust/halcyon.svg';

-- ── about_content: careers teaser ──────────────────────────────────────────
update about_content set careers_teaser_text = 'Want to build the next big thing with us?';

-- ── site_settings: agency name safety net ──────────────────────────────────
update site_settings set agency_name = 'Glowrithm Media' where agency_name is null;

-- ── value_blocks: About → Mission & Vision ─────────────────────────────────
insert into value_blocks (page_key, block_type, icon_name, title, description, sort_order) values
('about', 'mission-vision', 'Target', 'Our Mission', 'To give every brand we work with the same creative firepower and growth infrastructure that only big-budget in-house teams used to have access to.', 1),
('about', 'mission-vision', 'Telescope', 'Our Vision', 'A world where "marketing agency" doesn''t mean slow, disconnected, or vague about results — where creative and growth are one team, one system, one outcome.', 2);

-- ── value_blocks: About → Values ───────────────────────────────────────────
insert into value_blocks (page_key, block_type, icon_name, title, description, sort_order) values
('about', 'values', 'Flame', 'Bold Creativity', 'We''d rather make something that gets noticed than something that''s safe.', 1),
('about', 'values', 'BarChart3', 'Data-Backed Decisions', 'Every creative call is a hypothesis we can measure — not just a hunch.', 2),
('about', 'values', 'Eye', 'Radical Transparency', 'You see the same dashboards, numbers, and timelines we do. No black boxes.', 3),
('about', 'values', 'Handshake', 'Client-First Always', 'We scope for your growth, not for our retainer.', 4);

-- ── value_blocks: Home → Why Choose Us ─────────────────────────────────────
insert into value_blocks (page_key, block_type, icon_name, title, description, sort_order) values
('home', 'why-choose', 'Layers', 'One Team, Not Two Vendors', 'Creative and performance sit in the same room — no handoff delays, no blame-shifting between agencies.', 1),
('home', 'why-choose', 'Gauge', 'Speed Without the Sloppiness', 'Fast turnarounds on content and campaigns, without cutting corners on quality.', 2),
('home', 'why-choose', 'LineChart', 'Reporting You Can Actually Read', 'Weekly dashboards built around the numbers that matter to your business, not vanity metrics.', 3),
('home', 'why-choose', 'ShieldCheck', 'No Long Lock-In Contracts', 'We earn the renewal every quarter — not through a contract clause.', 4),
('home', 'why-choose', 'Users', 'A Team That Knows Your Brand', 'A dedicated pod, not a rotating cast of freelancers who''ve never seen your product.', 5);

-- ── value_blocks: Creative Services → Why Choose Us ────────────────────────
insert into value_blocks (page_key, block_type, icon_name, title, description, sort_order) values
('services-creative', 'why-choose', 'Camera', 'In-House Production', 'Shoots, edits, and design all happen under one roof — no juggling three vendors.', 1),
('services-creative', 'why-choose', 'Zap', 'Fast Turnaround', 'Reels and short-form content delivered in days, not weeks.', 2),
('services-creative', 'why-choose', 'Palette', 'Brand-Consistent Output', 'Every asset follows your brand guidelines, so your feed never looks disjointed.', 3),
('services-creative', 'why-choose', 'TrendingUp', 'Content That''s Measured', 'We track what performs and feed it back into the next shoot — not just posting and hoping.', 4);

-- ── value_blocks: Growth & Tech Services → Why Choose Us ───────────────────
insert into value_blocks (page_key, block_type, icon_name, title, description, sort_order) values
('services-growth-tech', 'why-choose', 'Rocket', 'Performance-First Mindset', 'Every campaign is built around a target CAC or ROAS from day one, not launched and hoped for.', 1),
('services-growth-tech', 'why-choose', 'Code', 'Real Engineering Team', 'Websites, apps, and CRMs built by developers — not a drag-and-drop template with your logo on it.', 2),
('services-growth-tech', 'why-choose', 'RefreshCw', 'Always Iterating', 'Weekly optimization cycles on every live campaign — nothing runs unattended for a month.', 3),
('services-growth-tech', 'why-choose', 'BadgeCheck', 'Certified Platform Partners', 'Meta and Google Ads certified, so your budget is in experienced hands.', 4);

-- ── process_steps: Home → Our Process ──────────────────────────────────────
insert into process_steps (page_key, step_number, title, description, icon_name, sort_order) values
('home', 1, 'Discover', 'We dig into your brand, audience, and current numbers before proposing anything.', 'Search', 1),
('home', 2, 'Strategize', 'A concrete plan — content calendar, campaign structure, and target metrics.', 'Compass', 2),
('home', 3, 'Create', 'Production and campaign builds happen on a fixed, agreed timeline.', 'Hammer', 3),
('home', 4, 'Scale', 'We double down on what''s working and cut what isn''t, every week.', 'Rocket', 4);

-- ── faqs ────────────────────────────────────────────────────────────────────
insert into faqs (page_key, question, answer, sort_order) values
('home', 'How fast can we get started?', 'Most engagements kick off within a week of signing — we start with a discovery call to map your goals before any content or campaigns go live.', 1),
('home', 'Do you work with brands outside India?', 'Yes — we work with clients across time zones and run most collaboration async, with weekly syncs.', 2),
('home', 'What''s the minimum contract length?', 'We work month-to-month after an initial 3-month ramp-up period, since creative and performance both need a few weeks to find their rhythm.', 3),
('home', 'Can you handle both creative and paid ads for us?', 'That''s exactly the point of Glowrithm Media — one team covers both, so your creative is built with performance in mind from the start.', 4);

insert into faqs (page_key, question, answer, sort_order) values
('services-creative', 'How many pieces of content do we get per month?', 'It depends on the package — we scope this together based on your posting cadence and platform mix during onboarding.', 1),
('services-creative', 'Do you handle scripting and concepts, or just filming?', 'Both. Our team writes scripts, plans shot lists, and handles production end-to-end unless you prefer to bring your own concepts.', 2),
('services-creative', 'Can you match our existing brand style?', 'Yes — we start every engagement by documenting your brand guidelines so every asset stays consistent.', 3);

insert into faqs (page_key, question, answer, sort_order) values
('services-growth-tech', 'What''s a realistic timeline to see results from paid ads?', 'Most accounts need 2-4 weeks of data before we can optimize meaningfully — we set expectations clearly during onboarding.', 1),
('services-growth-tech', 'Do you require a minimum ad spend?', 'We work with a range of budgets, but we''ll tell you upfront if your budget is too small to gather meaningful data.', 2),
('services-growth-tech', 'Can you rebuild our existing website instead of starting from scratch?', 'Yes — we audit your current site first and recommend a rebuild only when it''s genuinely the faster path to your goals.', 3);

-- ── industries ──────────────────────────────────────────────────────────────
insert into industries (name, sort_order) values
('Fashion', 1),
('F&B', 2),
('SaaS', 3),
('Healthcare', 4),
('Real Estate', 5),
('E-commerce', 6),
('Hospitality', 7),
('Education', 8);
