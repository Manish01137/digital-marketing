"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

interface MegaMenuProps {
  creativeThumb: string | null;
  growthTechThumb: string | null;
}

const links = [
  {
    key: "creative" as const,
    href: "/services/creative",
    label: "Creative & Content",
    description: "Social, content production, design & more.",
  },
  {
    key: "growth-tech" as const,
    href: "/services/growth-tech",
    label: "Growth & Technology",
    description: "Performance ads, SEO, web & product.",
  },
];

export default function MegaMenu({ creativeThumb, growthTechThumb }: MegaMenuProps) {
  const [open, setOpen] = useState(false);
  const [hovered, setHovered] = useState<"creative" | "growth-tech">("creative");

  const thumb = hovered === "creative" ? creativeThumb : growthTechThumb;

  return (
    <div
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        type="button"
        className="flex items-center gap-1 text-sm font-medium text-textprimary/90 hover:text-textprimary transition-colors py-2"
        aria-haspopup="true"
        aria-expanded={open}
        onFocus={() => setOpen(true)}
      >
        Services
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="absolute left-1/2 top-full z-50 mt-2 w-[560px] -translate-x-1/2 overflow-hidden rounded-xl border border-bordercustom bg-bgsecondary shadow-2xl shadow-black/50"
          >
            <div className="flex">
              <ul className="flex-1 p-3">
                {links.map((link) => (
                  <li key={link.key}>
                    <Link
                      href={link.href}
                      onMouseEnter={() => setHovered(link.key)}
                      onFocus={() => setHovered(link.key)}
                      className="group flex items-start justify-between gap-3 rounded-lg px-4 py-3 hover:bg-bgcard transition-colors"
                    >
                      <span>
                        <span className="block font-heading font-semibold text-textprimary">
                          {link.label}
                        </span>
                        <span className="mt-1 block text-sm text-textsecondary">
                          {link.description}
                        </span>
                      </span>
                      <ArrowRight
                        size={18}
                        className="mt-1 shrink-0 text-redprimary opacity-0 -translate-x-1 transition-all duration-200 group-hover:opacity-100 group-hover:translate-x-0"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="relative hidden w-48 shrink-0 sm:block">
                {thumb && (
                  <Image
                    src={thumb}
                    alt=""
                    fill
                    sizes="192px"
                    className="object-cover"
                  />
                )}
                <div className="absolute inset-0 bg-linear-to-t from-bgprimary/60 to-transparent" />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
