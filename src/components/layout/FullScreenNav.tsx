"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Mail, Phone, X } from "lucide-react";

interface FullScreenNavProps {
  open: boolean;
  onClose: () => void;
  agencyName: string;
  email: string | null;
  phone: string | null;
}

const navLinks = [
  { number: "01", label: "Home", href: "/" },
  { number: "02", label: "Services", href: "/services/creative" },
  { number: "03", label: "Portfolio", href: "/portfolio" },
  { number: "04", label: "About", href: "/about" },
  { number: "05", label: "Contact", href: "/contact" },
];

export default function FullScreenNav({
  open,
  onClose,
  agencyName,
  email,
  phone,
}: FullScreenNavProps) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-100 flex flex-col bg-bgprimary"
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
        >
          <div className="flex items-center justify-between px-6 py-6 md:px-12 md:py-8">
            <span className="font-heading text-xl font-bold text-textprimary">
              {agencyName}
            </span>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close menu"
              className="rounded-full border border-bordercustom p-2 text-textprimary hover:border-redprimary hover:text-redprimary transition-colors"
            >
              <X size={22} />
            </button>
          </div>

          <nav className="flex flex-1 flex-col justify-center gap-2 px-6 md:px-12">
            {navLinks.map((link, i) => (
              <motion.div
                key={link.href}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 24 }}
                transition={{ duration: 0.4, delay: open ? i * 0.08 : 0, ease: "easeOut" }}
              >
                <Link
                  href={link.href}
                  onClick={onClose}
                  className="group flex items-baseline gap-4 py-3 md:py-4"
                >
                  <span className="font-heading text-sm text-redprimary">{link.number}</span>
                  <span className="font-heading text-4xl md:text-6xl font-bold text-textprimary transition-colors group-hover:text-redprimary">
                    {link.label}
                  </span>
                </Link>
              </motion.div>
            ))}
          </nav>

          {(email || phone) && (
            <div className="flex flex-col gap-3 border-t border-bordercustom px-6 py-6 sm:flex-row sm:items-center sm:gap-8 md:px-12 md:py-8">
              {email && (
                <a
                  href={`mailto:${email}`}
                  className="flex items-center gap-2 text-sm text-textsecondary hover:text-redprimary transition-colors"
                >
                  <Mail size={16} /> {email}
                </a>
              )}
              {phone && (
                <a
                  href={`tel:${phone.replace(/\s+/g, "")}`}
                  className="flex items-center gap-2 text-sm text-textsecondary hover:text-redprimary transition-colors"
                >
                  <Phone size={16} /> {phone}
                </a>
              )}
            </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
