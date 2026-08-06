"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Menu } from "lucide-react";
import MegaMenu from "./MegaMenu";
import FullScreenNav from "./FullScreenNav";

interface HeaderClientProps {
  logoUrl: string | null;
  agencyName: string;
  navCtaText: string;
  creativeThumb: string | null;
  growthTechThumb: string | null;
  email: string | null;
  phone: string | null;
}

export default function HeaderClient({
  logoUrl,
  agencyName,
  navCtaText,
  creativeThumb,
  growthTechThumb,
  email,
  phone,
}: HeaderClientProps) {
  const [scrolled, setScrolled] = useState(false);
  const [navOpen, setNavOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = navOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [navOpen]);

  return (
    <>
      <motion.header
        initial={false}
        animate={{
          backgroundColor: scrolled ? "rgba(10,10,10,0.92)" : "rgba(10,10,10,0)",
          borderBottomColor: scrolled ? "rgba(225,6,0,0.25)" : "rgba(225,6,0,0)",
        }}
        transition={{ duration: 0.3 }}
        className="fixed top-0 z-50 w-full border-b backdrop-blur-sm"
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 md:px-10">
          <Link href="/" className="font-heading text-xl font-bold tracking-tight text-textprimary">
            {logoUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={logoUrl} alt={agencyName} className="h-8 w-auto" />
            ) : (
              agencyName
            )}
          </Link>

          <nav className="hidden items-center gap-8 md:flex">
            <Link href="/" className="text-sm font-medium text-textprimary/90 hover:text-textprimary transition-colors">
              Home
            </Link>
            <MegaMenu creativeThumb={creativeThumb} growthTechThumb={growthTechThumb} />
            <Link
              href="/portfolio"
              className="text-sm font-medium text-textprimary/90 hover:text-textprimary transition-colors"
            >
              Portfolio
            </Link>
            <Link href="/about" className="text-sm font-medium text-textprimary/90 hover:text-textprimary transition-colors">
              About
            </Link>
            <Link
              href="/contact"
              className="text-sm font-medium text-textprimary/90 hover:text-textprimary transition-colors"
            >
              Contact
            </Link>
          </nav>

          <div className="flex items-center gap-4">
            <Link
              href="/contact"
              className="hidden rounded-full bg-redprimary px-5 py-2.5 text-sm font-semibold text-white transition-all hover:bg-redglow hover:shadow-lg hover:shadow-redprimary/30 md:inline-block"
            >
              {navCtaText}
            </Link>
            <button
              type="button"
              onClick={() => setNavOpen(true)}
              aria-label="Open menu"
              className="rounded-full border border-bordercustom p-2 text-textprimary hover:border-redprimary hover:text-redprimary transition-colors"
            >
              <Menu size={20} />
            </button>
          </div>
        </div>
      </motion.header>

      <FullScreenNav
        open={navOpen}
        onClose={() => setNavOpen(false)}
        agencyName={agencyName}
        email={email}
        phone={phone}
      />
    </>
  );
}
