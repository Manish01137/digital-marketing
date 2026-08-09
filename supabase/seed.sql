-- Glowrithm Media — seed data
-- Placeholder copy throughout: everything here is admin-editable and meant
-- to be replaced once the client approves final messaging, real client
-- logos/testimonials, and a founder photo. Run after schema.sql.

-- ── site_settings ──────────────────────────────────────────────────────────
insert into site_settings (logo_url, phone, email, address, working_hours, instagram_url, linkedin_url, youtube_url, footer_tagline, ticker_text, nav_cta_text)
values (
  null,
  '+91 98765 43210',
  'hello@glowrithmmedia.com',
  'Placeholder Address, Gurugram, Haryana, India',
  'Mon – Sat, 10:00 AM – 7:00 PM IST',
  '#',
  '#',
  '#',
  'Building brands that move.',
  'CREATE. CONVERT. SCALE.',
  E'Let\'s Talk'
);

-- ── page_hero ──────────────────────────────────────────────────────────────
insert into page_hero (page_key, headline, subheadline, cta_primary_text, cta_secondary_text, background_image_url, background_video_url, tile_creative_image_url, tile_creative_label, tile_growth_image_url, tile_growth_label) values
('home', 'Glowrithm Media — We Build Brands That Move.', 'Creative content and growth technology, under one roof.', 'Book a Free Strategy Call', 'View Our Work', '/images/hero-poster.jpg', '/videos/hero-bg.mp4', '/images/tile-creative.jpg', 'Creative & Content', '/images/tile-growth-tech.jpg', 'Growth & Technology'),
('about', E'We\'re Glowrithm Media.', 'A social media marketing agency built to move brands forward — one launch, one campaign, one result at a time.', 'Book a Free Strategy Call', null, '/images/about-hero.jpg', null, null, null, null, null),
('services-creative', 'Creative & Content', 'Everything a brand needs to look, sound, and feel unmistakably itself.', 'Book a Free Strategy Call', null, '/images/services-creative-hero.jpg', null, null, null, null, null),
('services-growth-tech', 'Growth & Technology', 'The systems, ads, and platforms that turn attention into revenue.', 'Book a Free Strategy Call', null, '/images/services-growth-tech-hero.jpg', null, null, null, null, null),
('portfolio', 'Our Work', E'A look at what we\'ve built, launched, and grown for brands like yours.', null, null, null, null, null, null, null, null),
('contact', E'Let\'s Build Something.', E'Tell us about your brand — we\'ll take it from there.', null, null, null, null, null, null, null, null);

-- ── stats: home ────────────────────────────────────────────────────────────
insert into stats (page_key, label, number, suffix, sort_order) values
('home', 'Brands Scaled', 120, '+', 1),
('home', 'Content Pieces Delivered', 5000, '+', 2),
('home', 'Ad Spend Managed', 2, 'M+', 3),
('home', 'Client Retention', 95, '%', 4);

-- ── stats: about (milestones) ─────────────────────────────────────────────
insert into stats (page_key, label, number, suffix, sort_order) values
('about', 'Founded In', 2021, '', 1),
('about', 'Team Members', 18, '+', 2),
('about', 'Campaigns Launched', 300, '+', 3),
('about', 'Industries Served', 12, '+', 4);

-- ── testimonials (placeholder — replace with real client quotes) ──────────
insert into testimonials (name, role, avatar_url, quote, rating, sort_order) values
('Client Name', 'Founder, Placeholder Brand', null, 'Working with Glowrithm Media changed how our brand shows up online. Replace this with a real client quote before launch.', 5, 1),
('Client Name', 'Marketing Lead, Placeholder Co.', null, 'Placeholder testimonial text — swap in real feedback once available. The team was responsive and the results spoke for themselves.', 5, 2),
('Client Name', 'CEO, Placeholder Ventures', null, 'Another placeholder quote. This is where a genuine client testimonial and rating will go once approved.', 4, 3),
('Client Name', 'Founder, Placeholder Studio', null, 'Placeholder copy for the testimonials grid — edit via the admin panel once real reviews come in.', 5, 4);

-- ── services: creative (7) ──────────────────────────────────────────────────
insert into services (category, name, description, image_url, bullets, sort_order) values
('creative', 'Social Media Management', 'End-to-end handling of your brand''s social presence — planning, posting, and community management that keeps your feed consistent and on-brand.', '/images/service-social-media-management.jpg', ARRAY['Content calendars & scheduling', 'Community management & replies', 'Platform-specific strategy'], 1),
('creative', 'Content Production (Reels, Photoshoots & Video Shoots)', 'On-location and studio shoots built for short-form and long-form content, from concept through final cut.', '/images/service-content-production.jpg', ARRAY['Reels & short-form video shoots', 'Full-day photoshoot production', 'Concept-to-camera planning'], 2),
('creative', 'Video Editing & Motion Graphics', 'Post-production that turns raw footage into scroll-stopping edits, with motion graphics for brand polish.', '/images/service-video-editing.jpg', ARRAY['Fast-turnaround reel editing', 'Custom motion graphics & titles', 'Sound design & color grading'], 3),
('creative', 'Graphic Design & Branding', 'Visual identity systems and ongoing design support — logos, brand guidelines, and templated social assets.', '/images/service-graphic-design-branding.jpg', ARRAY['Brand identity & guidelines', 'Social media templates', 'Print & digital collateral'], 4),
('creative', 'UGC Content & Influencer Marketing', 'Creator partnerships and user-generated content campaigns that build trust at scale.', '/images/service-ugc-influencer.jpg', ARRAY['Creator sourcing & vetting', 'Campaign briefs & management', 'UGC content licensing'], 5),
('creative', 'Photography & Product Shoots', 'Studio and lifestyle product photography built for e-commerce, catalogs, and campaign creative.', '/images/service-photography-product.jpg', ARRAY['Studio product photography', 'Lifestyle & campaign shoots', 'E-commerce-ready image sets'], 6),
('creative', 'Multilingual Content & Voiceovers', 'Scripts, dubbing, and voiceover production so your content lands in every market you serve.', '/images/service-multilingual-voiceovers.jpg', ARRAY['Multilingual scriptwriting', 'Professional voiceover recording', 'Localized dubbing & subtitles'], 7);

-- ── services: growth-tech (5) ────────────────────────────────────────────────
insert into services (category, name, description, image_url, bullets, sort_order) values
('growth-tech', 'Performance Marketing (Meta & Google Ads)', 'Paid media strategy and execution across Meta and Google, built around measurable return on ad spend.', '/images/service-performance-marketing.jpg', ARRAY['Meta & Google Ads management', 'Funnel & audience strategy', 'Weekly performance reporting'], 1),
('growth-tech', 'SEO & Digital Marketing', 'Technical SEO, content strategy, and organic growth systems that compound over time.', '/images/service-seo-digital-marketing.jpg', ARRAY['Technical & on-page SEO', 'Keyword & content strategy', 'Local & organic search growth'], 2),
('growth-tech', 'Website & App Development', 'Fast, modern websites and apps built to convert — from marketing sites to full product builds.', '/images/service-website-app-dev.jpg', ARRAY['Marketing & e-commerce websites', 'Custom web app development', 'Performance & SEO-first builds'], 3),
('growth-tech', 'Custom CRM & SaaS Development', 'Purpose-built software for lead tracking, client management, and internal operations.', '/images/service-custom-crm-saas.jpg', ARRAY['Custom CRM builds', 'Internal tooling & dashboards', 'SaaS product development'], 4),
('growth-tech', 'AI Automation & Chatbots', 'Automations and AI-driven chatbots that handle lead capture, support, and repetitive workflows.', '/images/service-ai-automation-chatbots.jpg', ARRAY['WhatsApp & website chatbots', 'Lead-gen automation workflows', 'AI-assisted customer support'], 5);

-- ── portfolio_items (placeholder projects) ─────────────────────────────────
insert into portfolio_items (title, category, thumbnail_url, description, external_link, featured, sort_order) values
('Brand Refresh Campaign', 'creative', '/images/tile-creative.jpg', 'Placeholder case study — full brand refresh across social, replace with a real project write-up.', null, true, 1),
('Reel Series Launch', 'creative', '/images/service-content-production.jpg', 'Placeholder case study — short-form video series that grew a brand''s reach.', null, true, 2),
('Product Photography Set', 'creative', '/images/service-photography-product.jpg', 'Placeholder case study — e-commerce product shoot and catalog refresh.', null, false, 3),
('Influencer Launch Campaign', 'creative', '/images/service-ugc-influencer.jpg', 'Placeholder case study — creator-led launch campaign.', null, false, 4),
('Performance Ads Scale-Up', 'growth-tech', '/images/service-performance-marketing.jpg', 'Placeholder case study — paid media program that scaled ad spend profitably.', null, true, 5),
('E-commerce Website Rebuild', 'growth-tech', '/images/tile-growth-tech.jpg', 'Placeholder case study — full website rebuild focused on conversion.', null, true, 6),
('SEO Growth Program', 'growth-tech', '/images/service-seo-digital-marketing.jpg', 'Placeholder case study — organic search program with compounding growth.', null, false, 7),
('WhatsApp Automation Rollout', 'growth-tech', '/images/service-ai-automation-chatbots.jpg', 'Placeholder case study — automated lead capture and support via WhatsApp.', null, false, 8);

-- ── team_members ───────────────────────────────────────────────────────────
insert into team_members (name, role, photo_url, bio, sort_order) values
('Shailendra Singh', 'Founder & CEO', null, 'Placeholder bio — add a short founder bio via the admin panel. Photo pending upload.', 1);

-- ── trust_logos (generic placeholders — swap for real client logos) ───────
insert into trust_logos (image_url, sort_order) values
('/images/trust/northpeak.svg', 1),
('/images/trust/velora.svg', 2),
('/images/trust/atlasco.svg', 3),
('/images/trust/brightline.svg', 4),
('/images/trust/cedarworks.svg', 5),
('/images/trust/halcyon.svg', 6);

-- ── tech_logos ─────────────────────────────────────────────────────────────
insert into tech_logos (image_url, label, sort_order) values
('/images/tech/meta.svg', 'Meta Ads', 1),
('/images/tech/googleads.svg', 'Google Ads', 2),
('/images/tech/nextdotjs.svg', 'Next.js', 3),
('/images/tech/react.svg', 'React', 4),
('/images/tech/whatsapp.svg', 'WhatsApp Business API', 5),
('/images/tech/supabase.svg', 'Supabase', 6),
('/images/tech/vercel.svg', 'Vercel', 7);

-- ── approach_blocks (About → "Our Approach") ──────────────────────────────
insert into approach_blocks (icon, heading, description, sort_order) values
('Target', 'Strategy First', 'Every project starts with a clear read on the brand, the audience, and the number we''re trying to move.', 1),
('Palette', 'Craft Over Clutter', 'We''d rather ship one polished piece of content than five rushed ones.', 2),
('TrendingUp', 'Data-Backed Growth', 'Creative and performance teams work off the same dashboard, not separate reports.', 3),
('Handshake', 'Partnership, Not Vendor-ship', 'We work as an embedded extension of your team, not a ticket queue.', 4);

-- ── about_content (singleton) ───────────────────────────────────────────────
insert into about_content (story_heading, story_text, story_image_url, mission_text) values (
  'How We Started',
  E'Placeholder story copy. Glowrithm Media started with a simple idea: most agencies split creative and performance into two disconnected teams, and brands pay the price for it. Replace this paragraph with the real founding story via the admin panel.',
  '/images/about-story.jpg',
  'Placeholder mission statement — describe what Glowrithm Media is trying to change about how brands grow online.'
);

-- ── process_steps (Creative Services → "Process") ──────────────────────────
insert into process_steps (step_number, heading, description, sort_order) values
(1, 'Brief', 'We start with your goals, audience, and brand guidelines.', 1),
(2, 'Concept', 'Concepts and shot lists get mapped out before anything is filmed or shot.', 2),
(3, 'Production', 'Shoot days, edits, and design work happen on a fixed timeline.', 3),
(4, 'Delivery', 'Final assets are delivered, scheduled, and published on your channels.', 4);
