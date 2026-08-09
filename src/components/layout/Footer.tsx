import Link from "next/link";
import Image from "next/image";
import { getSiteSettings } from "@/lib/supabase/queries";

// lucide-react dropped brand/social icons (trademark reasons), so these come
// from self-hosted SVGs (public/images/social/) sourced the same way as the
// tech-stack strip icons.
const socialIcons = {
  instagram: "/images/social/instagram.svg",
  linkedin: "/images/social/linkedin.svg",
  youtube: "/images/social/youtube.svg",
};

const siteLinks = [
  { label: "Home", href: "/" },
  { label: "Creative & Content", href: "/services/creative" },
  { label: "Growth & Technology", href: "/services/growth-tech" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export default async function Footer() {
  const siteSettings = await getSiteSettings();
  const agencyName = siteSettings?.agency_name ?? "Glowrithm Media";

  return (
    <footer className="border-t border-bordercustom bg-bgsecondary">
      <div className="mx-auto max-w-7xl px-6 py-16 md:px-10">
        <div className="grid gap-12 md:grid-cols-[1.5fr_1fr_1fr]">
          <div>
            <Link href="/" className="font-heading text-2xl font-bold text-textprimary">
              {agencyName}
            </Link>
            <p className="mt-4 max-w-xs text-sm text-textsecondary">
              {siteSettings?.footer_tagline ?? "Building brands that move."}
            </p>
            <div className="mt-6 flex gap-3">
              {siteSettings?.instagram_url && (
                <a
                  href={siteSettings.instagram_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-bordercustom opacity-70 transition-opacity hover:border-redprimary hover:opacity-100"
                >
                  <Image src={socialIcons.instagram} alt="" width={16} height={16} />
                </a>
              )}
              {siteSettings?.linkedin_url && (
                <a
                  href={siteSettings.linkedin_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-bordercustom opacity-70 transition-opacity hover:border-redprimary hover:opacity-100"
                >
                  <Image src={socialIcons.linkedin} alt="" width={16} height={16} />
                </a>
              )}
              {siteSettings?.youtube_url && (
                <a
                  href={siteSettings.youtube_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="YouTube"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-bordercustom opacity-70 transition-opacity hover:border-redprimary hover:opacity-100"
                >
                  <Image src={socialIcons.youtube} alt="" width={16} height={16} />
                </a>
              )}
            </div>
          </div>

          <div>
            <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-textprimary">
              Site
            </h3>
            <ul className="mt-4 space-y-3">
              {siteLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-textsecondary hover:text-textprimary transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-textprimary">
              Contact
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-textsecondary">
              {siteSettings?.phone && <li>{siteSettings.phone}</li>}
              {siteSettings?.email && (
                <li>
                  <a href={`mailto:${siteSettings.email}`} className="hover:text-textprimary transition-colors">
                    {siteSettings.email}
                  </a>
                </li>
              )}
              {siteSettings?.address && <li>{siteSettings.address}</li>}
              {siteSettings?.working_hours && <li>{siteSettings.working_hours}</li>}
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-bordercustom pt-8 text-xs text-textsecondary md:flex-row">
          <p>&copy; {new Date().getFullYear()} {agencyName}. All rights reserved.</p>
          <p>Designed &amp; built for {agencyName}.</p>
        </div>
      </div>
    </footer>
  );
}
