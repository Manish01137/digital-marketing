"use client";

import { useState, useTransition } from "react";
import { Check } from "lucide-react";
import { updateField } from "@/lib/admin/actions";
import type { PortfolioItem } from "@/lib/types";

interface FeaturedWorkSelectorProps {
  items: PortfolioItem[];
  helperText?: string;
}

export default function FeaturedWorkSelector({ items, helperText }: FeaturedWorkSelectorProps) {
  const [featured, setFeatured] = useState<Record<string, boolean>>(
    Object.fromEntries(items.map((item) => [item.id, item.featured]))
  );
  const [isPending, startTransition] = useTransition();

  function toggle(id: string, current: boolean) {
    setFeatured((f) => ({ ...f, [id]: !current }));
    startTransition(async () => {
      await updateField("portfolio_items", id, "featured", !current);
    });
  }

  return (
    <div className="space-y-2">
      <p className="text-xs text-textsecondary">
        {helperText ??
          'Toggle which projects appear in the Home page "Featured Work" section (max 6 shown).'}
      </p>
      {items.map((item) => {
        const isFeatured = featured[item.id];
        return (
          <button
            key={item.id}
            type="button"
            disabled={isPending}
            onClick={() => toggle(item.id, isFeatured)}
            className="flex w-full items-center justify-between rounded-lg border border-bordercustom bg-bgcard px-4 py-2.5 text-left text-sm transition-colors hover:border-redprimary/50 disabled:opacity-60"
          >
            <span className="text-textprimary">{item.title}</span>
            <span
              className={`flex h-5 w-5 items-center justify-center rounded border ${
                isFeatured
                  ? "border-redprimary bg-redprimary text-white"
                  : "border-bordercustom text-transparent"
              }`}
            >
              <Check size={12} />
            </span>
          </button>
        );
      })}
    </div>
  );
}
