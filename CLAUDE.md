@AGENTS.md

# Glowrithm Media — Agency Website + Admin Panel

Marketing site (6 pages) + custom admin panel for Glowrithm Media, a social media marketing agency (client: Shailendra Singh). **v2**: black-dominant theme with red primary + yellow secondary accent, styled to closely mirror ganesyx.com's animation/interaction patterns (dual-direction CSS marquees, mega-menu with hover-swap thumbnail, service-card bg-image hover reveal, numbered full-screen nav, badge pills above section headings). Every string and image on every page is editable via the admin panel — content comes from Supabase, never hardcoded.

## Tech stack (as installed)
- Next.js 16.3.0, App Router, TypeScript, `src/` dir, `@/*` import alias
- React 19.2.8
- **Styling: Tailwind CSS v4 for layout/spacing utilities in page & section files ONLY. Component-level visual styling (colors, hover states, animations) lives in `.module.css` files** using the raw CSS custom properties declared in `globals.css` `:root` (`--bg-primary`, `--red-primary`, `--yellow-accent`, etc.) — this is a deliberate v2 architecture split, not accidental mixing. Tailwind's `@theme` block aliases the same `:root` variables into utility classes (`bg-bgprimary`, `text-yellowaccent`, ...) so both systems share one source of truth.
- Framer Motion — hover/menu/scroll-reveal animation, modal enter/exit
- **Pure CSS `@keyframes` for marquees** (no GSAP — v1 used GSAP, v2 switched to match ganesyx.com's actual implementation: duplicate `aria-hidden` track + `animation: scroll var(--marquee-duration) linear infinite`, paused via `animation-play-state` on hover)
- **Apple's system-font stack** (`-apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", "Segoe UI", Roboto, ...` — `--font-system` in `globals.css`), NOT a self-hosted or CDN-loaded font file. v3 swapped off Satoshi/Fontshare per client request for "the Apple website font": actual SF Pro is proprietary and licensed only for Apple-platform software, not general web embedding, so instead of shipping a substitute font file we reference the OS's own UI font — real San Francisco renders on Mac/iOS/Safari with zero licensing exposure (no font file distributed by us at all), Segoe UI/Roboto give an equivalent native-premium fallback elsewhere. Same family for headings and body.
- `@supabase/supabase-js` + `@supabase/ssr` — Postgres, Storage, Auth
- lucide-react for icons (note: brand/social icons like Instagram/LinkedIn/YouTube were removed from lucide-react — self-hosted SVGs in `public/images/social/` and `public/images/tech/` instead, sourced via simple-icons CDN)
- Deploy target: Netlify (`@netlify/plugin-nextjs`, config in `netlify.toml`). `proxy.ts` runs on Netlify Edge Functions/Node per the plugin's middleware handling — no code changes needed vs. Vercel.

## IMPORTANT: this Next.js version has breaking changes vs. training data
Confirmed against `node_modules/next/dist/docs/` (Next 16.3). Do not use Next.js 14/15 patterns from memory.

1. **`middleware.ts` is gone — use `proxy.ts`.** Exports a function named `proxy` (not `middleware`). Gates `/admin/*`.
2. **`params` / `searchParams` are always Promises**, same for `cookies()`/`headers()` from `next/headers` — always async.
3. **Tailwind v4**: no `tailwind.config.ts`. Tokens declared via `@theme` in `globals.css`.
4. **`next/image` remote images**: use `images.remotePatterns`, not `images.domains`.
5. Turbopack is the default for `next dev`/`next build` — no `--turbopack` flag needed.
6. `next lint` is removed; use `eslint` directly.

## Design tokens (raw vars in `src/app/globals.css` `:root`, aliased into Tailwind `@theme`)
```
--bg-primary: #050505       --red-primary: #E10600     --yellow-accent: #F5C518
--bg-secondary: #0E0E0E     --red-dark: #8B0000         --yellow-dark: #C4960F
--bg-card: #161616          --red-glow: rgba(225,6,0,.25)  --yellow-glow: rgba(245,197,24,.2)
--bg-card-hover: #1E1E1E
--text-primary: #FFFFFF     --text-secondary: #9A9A9A   --text-muted: #666666
--border: #222222
--font-system: -apple-system, BlinkMacSystemFont, ...   --marquee-duration: 35s
```
**Color usage rules**: Red = primary action (CTAs, active nav, links, ticker band). Yellow = secondary highlight only (badge pills, stat suffixes, ticker dots, star ratings, highlighted borders) — never a large fill. Black = everything else. Type scale: H1 56–72px / H2 36–44px / H3 22–28px / body 16–18px, weight 700–900 headings / 400–500 body, all `--font-system`.

## Supabase schema — v1 → v2 migration
The live Supabase project was seeded under v1 this morning; v2 **extends it in place** (`supabase/migration_v2.sql`, run once via SQL Editor after v1's `schema.sql`+`seed.sql`) rather than dropping anything — user's explicit choice. `supabase/schema.sql` reflects the full from-scratch schema for future fresh installs; `migration_v2.sql` is the ALTER-only patch actually applied to the live project.

Key v2 additions: `page_hero` gains `badge_text` + an `intro_*` block (heading/text/image/float-images/cta — powers Home's "Value Prop" section and both Services pages' "Intro" section, same columns reused across page_keys). `testimonials` gains `company`/`featured`. `services` gains `hover_image_url`. `portfolio_items` gains `tags`. `team_members` gains social links. `trust_logos` gains `alt_text`. `process_steps` gains `page_key` (now shared by Home + Creative Services) and `title` (renamed from `heading`) + `icon_name`. New tables: `faqs`, `value_blocks` (block_type: `mission-vision`|`values`|`why-choose`), `industries`.

**Deliberate non-migration**: About's "Our Approach" section still reads from the pre-existing `approach_blocks` table, NOT the new `value_blocks` table — it already does exactly what v2 needs there, so migrating would just shuffle data with no visible change. `value_blocks` is only for the sections v2 actually introduces new (Mission/Vision, Values, Why-Choose-Us on both service pages).

Storage bucket `media` (public). Supabase Auth email/password, single admin user.

## Pages
`/` `/about` `/services/creative` `/services/growth-tech` `/portfolio` `/contact`, plus `/admin/login` and `/admin/{home,about,services-creative,services-growth-tech,portfolio,contact,global}`.

## Contact form
Submits to `app/api/contact/route.ts`, writes to `contact_submissions` table (viewable from `/admin`). `site_settings.contact_form_recipient_email` stores where notifications would eventually go — no email provider wired yet, flagged as an add-on.

## Full original build brief
Followed top to bottom during the v1 build; v2 brief (CSS Modules, ganesyx.com parity, yellow accent, Satoshi, expanded per-page sections) supersedes styling/structure specifics but not the underlying data-driven-admin philosophy. Ask before deviating from page structure, field names, or scope additions.
