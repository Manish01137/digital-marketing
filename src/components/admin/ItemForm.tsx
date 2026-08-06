"use client";

import { useState, type ReactNode } from "react";
import { Check, Loader2 } from "lucide-react";

interface ItemFormProps<T extends object> {
  initial: T;
  onSave: (patch: Record<string, unknown>) => Promise<void>;
  children: (draft: Record<string, unknown>, setField: (key: string, value: unknown) => void) => ReactNode;
}

/** Shared local-state + Save button shell for a repeatable list item's edit
 * form. Image fields inside `children` should save independently via
 * ImageUploadField (immediate on upload); everything else batches into the
 * one Save button here. */
export default function ItemForm<T extends object>({ initial, onSave, children }: ItemFormProps<T>) {
  const [draft, setDraft] = useState<Record<string, unknown>>(initial as Record<string, unknown>);
  const [status, setStatus] = useState<"idle" | "saving" | "saved" | "error">("idle");

  const dirty = JSON.stringify(draft) !== JSON.stringify(initial);

  function setField(key: string, value: unknown) {
    setDraft((d) => ({ ...d, [key]: value }));
  }

  async function handleSave() {
    setStatus("saving");
    try {
      await onSave(draft);
      setStatus("saved");
      setTimeout(() => setStatus("idle"), 1500);
    } catch {
      setStatus("error");
    }
  }

  return (
    <div className="space-y-4">
      {children(draft, setField)}
      <div className="flex items-center gap-3 border-t border-bordercustom pt-4">
        <button
          type="button"
          onClick={handleSave}
          disabled={!dirty || status === "saving"}
          className="flex items-center gap-1.5 rounded-lg border border-bordercustom px-4 py-2 text-sm font-medium text-textprimary transition-colors enabled:hover:border-redprimary enabled:hover:text-redprimary disabled:cursor-not-allowed disabled:opacity-40"
        >
          {status === "saving" && <Loader2 size={14} className="animate-spin" />}
          {status === "saved" && <Check size={14} className="text-redprimary" />}
          {status === "saved" ? "Saved" : "Save"}
        </button>
        {status === "error" && <span className="text-xs text-redglow">Couldn&rsquo;t save.</span>}
      </div>
    </div>
  );
}
