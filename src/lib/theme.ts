import type { FontFamilyKey, SiteSettings } from "./types";

function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.replace("#", "");
  const full = clean.length === 3 ? clean.split("").map((c) => c + c).join("") : clean;
  const num = parseInt(full, 16);
  if (Number.isNaN(num) || full.length !== 6) return [225, 6, 0]; // fallback to brand red
  return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
}

/** Darkens a hex color by `percent` (0-100) — used for hover/active shades. */
function darken(hex: string, percent: number): string {
  const [r, g, b] = hexToRgb(hex);
  const factor = 1 - percent / 100;
  const clamp = (n: number) => Math.max(0, Math.min(255, Math.round(n * factor)));
  return `#${[clamp(r), clamp(g), clamp(b)].map((n) => n.toString(16).padStart(2, "0")).join("")}`;
}

/** Same color at `alpha` opacity — used for glow/shadow effects. */
function toRgba(hex: string, alpha: number): string {
  const [r, g, b] = hexToRgb(hex);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

interface FontOption {
  key: FontFamilyKey;
  label: string;
  /** Google Fonts family name as used in the CSS2 API URL, or null for the
   * zero-external-request system-font stack. */
  googleFamily: string | null;
  cssStack: string;
}

export const FONT_OPTIONS: FontOption[] = [
  {
    key: "system",
    label: "System Default (Apple/native — no external font, zero load risk)",
    googleFamily: null,
    cssStack:
      '-apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
  },
  {
    key: "inter",
    label: "Inter",
    googleFamily: "Inter:wght@400;500;600;700;800",
    cssStack: '"Inter", -apple-system, sans-serif',
  },
  {
    key: "poppins",
    label: "Poppins",
    googleFamily: "Poppins:wght@400;500;600;700;800",
    cssStack: '"Poppins", -apple-system, sans-serif',
  },
  {
    key: "sora",
    label: "Sora",
    googleFamily: "Sora:wght@400;500;600;700;800",
    cssStack: '"Sora", -apple-system, sans-serif',
  },
  {
    key: "spacegrotesk",
    label: "Space Grotesk",
    googleFamily: "Space+Grotesk:wght@400;500;600;700",
    cssStack: '"Space Grotesk", -apple-system, sans-serif',
  },
  {
    key: "manrope",
    label: "Manrope",
    googleFamily: "Manrope:wght@400;500;600;700;800",
    cssStack: '"Manrope", -apple-system, sans-serif',
  },
];

export function getFontOption(key: string | null | undefined): FontOption {
  return FONT_OPTIONS.find((f) => f.key === key) ?? FONT_OPTIONS[0];
}

/** Google Fonts' CSS2 API is explicitly designed for exactly this — dynamic,
 * on-demand family loading via a <link> tag — and every family on it is
 * OFL-licensed for that use. Unlike Satoshi/Fontshare earlier, no ambiguity
 * here; only used when the admin picks something other than "system". */
export function googleFontsHref(option: FontOption): string | null {
  if (!option.googleFamily) return null;
  return `https://fonts.googleapis.com/css2?family=${option.googleFamily}&display=swap`;
}

/** Builds a <style> block overriding the brand accent colors + active font
 * on :root, derived from the two admin-picked accent colors. Background and
 * text colors are intentionally untouched (see migration_v3.sql). */
export function buildThemeCss(siteSettings: Pick<SiteSettings, "color_primary" | "color_secondary" | "font_family">): string {
  const primary = siteSettings.color_primary || "#E10600";
  const secondary = siteSettings.color_secondary || "#F5C518";
  const font = getFontOption(siteSettings.font_family);

  return `:root {
  --red-primary: ${primary};
  --red-dark: ${darken(primary, 40)};
  --red-glow: ${toRgba(primary, 0.25)};
  --yellow-accent: ${secondary};
  --yellow-dark: ${darken(secondary, 22)};
  --yellow-glow: ${toRgba(secondary, 0.2)};
  --font-system: ${font.cssStack};
}`;
}
