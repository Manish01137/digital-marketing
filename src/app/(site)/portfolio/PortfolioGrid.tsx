"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ExternalLink, X } from "lucide-react";
import PortfolioCard from "@/components/ui/PortfolioCard";
import ScrollReveal from "@/components/ui/ScrollReveal";
import type { PortfolioItem, ServiceCategory } from "@/lib/types";

type FilterValue = "all" | ServiceCategory;

const filters: { value: FilterValue; label: string }[] = [
  { value: "all", label: "All" },
  { value: "creative", label: "Creative" },
  { value: "growth-tech", label: "Growth & Tech" },
];

export default function PortfolioGrid({ items }: { items: PortfolioItem[] }) {
  const [filter, setFilter] = useState<FilterValue>("all");
  const [activeItem, setActiveItem] = useState<PortfolioItem | null>(null);

  const filteredItems = useMemo(
    () => (filter === "all" ? items : items.filter((item) => item.category === filter)),
    [items, filter]
  );

  return (
    <>
      <div className="flex flex-wrap gap-2">
        {filters.map((f) => (
          <button
            key={f.value}
            type="button"
            onClick={() => setFilter(f.value)}
            className={`rounded-full border px-5 py-2 text-sm font-medium transition-colors ${
              filter === f.value
                ? "border-redprimary text-redprimary"
                : "border-bordercustom text-textsecondary hover:text-textprimary"
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      <ScrollReveal
        stagger
        className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
      >
        {filteredItems.map((item) => (
          <PortfolioCard key={item.id} item={item} onClick={() => setActiveItem(item)} />
        ))}
      </ScrollReveal>

      {filteredItems.length === 0 && (
        <p className="mt-10 text-sm text-textsecondary">No projects in this category yet.</p>
      )}

      <AnimatePresence>
        {activeItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-100 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.title}
            onClick={() => setActiveItem(null)}
          >
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 24, scale: 0.98 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl overflow-hidden rounded-2xl border border-bordercustom bg-bgsecondary"
            >
              <button
                type="button"
                onClick={() => setActiveItem(null)}
                aria-label="Close"
                className="absolute top-4 right-4 z-10 rounded-full bg-bgprimary/80 p-2 text-textprimary hover:text-redprimary"
              >
                <X size={18} />
              </button>
              {activeItem.thumbnail_url && (
                <div className="relative aspect-video w-full">
                  <Image
                    src={activeItem.thumbnail_url}
                    alt={activeItem.title}
                    fill
                    sizes="(min-width: 768px) 640px, 100vw"
                    className="object-cover"
                  />
                </div>
              )}
              <div className="p-6 md:p-8">
                <span className="inline-block rounded-full border border-redprimary/50 bg-redprimary/10 px-3 py-1 text-xs font-medium uppercase tracking-wide text-redprimary">
                  {activeItem.category === "creative" ? "Creative" : "Growth & Tech"}
                </span>
                <h3 className="mt-3 font-heading text-2xl font-bold text-textprimary">
                  {activeItem.title}
                </h3>
                {activeItem.description && (
                  <p className="mt-3 text-sm text-textsecondary">{activeItem.description}</p>
                )}
                {activeItem.external_link && (
                  <a
                    href={activeItem.external_link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex items-center gap-1 text-sm font-medium text-redprimary hover:text-redglow"
                  >
                    Visit project <ExternalLink size={14} />
                  </a>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
