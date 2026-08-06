"use client";

import { Plus, X } from "lucide-react";

interface BulletsFieldProps {
  label: string;
  value: string[];
  onChange: (value: string[]) => void;
}

export default function BulletsField({ label, value, onChange }: BulletsFieldProps) {
  function updateBullet(index: number, text: string) {
    const next = [...value];
    next[index] = text;
    onChange(next);
  }

  function removeBullet(index: number) {
    onChange(value.filter((_, i) => i !== index));
  }

  return (
    <div>
      <label className="mb-1.5 block text-xs font-medium text-textsecondary">{label}</label>
      <div className="space-y-2">
        {value.map((bullet, index) => (
          <div key={index} className="flex items-center gap-2">
            <input
              value={bullet}
              onChange={(e) => updateBullet(index, e.target.value)}
              className="w-full rounded-lg border border-bordercustom bg-bgprimary px-3.5 py-2 text-sm text-textprimary outline-none focus:border-redprimary"
            />
            <button
              type="button"
              onClick={() => removeBullet(index)}
              aria-label="Remove"
              className="shrink-0 rounded p-1.5 text-textsecondary hover:text-redglow"
            >
              <X size={14} />
            </button>
          </div>
        ))}
        <button
          type="button"
          onClick={() => onChange([...value, ""])}
          className="flex items-center gap-1.5 text-xs font-medium text-textsecondary hover:text-redprimary"
        >
          <Plus size={12} /> Add bullet
        </button>
      </div>
    </div>
  );
}
