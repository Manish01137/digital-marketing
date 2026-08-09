"use client";

import { useState } from "react";
import { Check, Loader2 } from "lucide-react";

interface EditableColorFieldProps {
  label: string;
  initialValue: string;
  onSave: (value: string) => Promise<void>;
  description?: string;
}

const HEX_RE = /^#[0-9a-fA-F]{6}$/;

export default function EditableColorField({
  label,
  initialValue,
  onSave,
  description,
}: EditableColorFieldProps) {
  const [value, setValue] = useState(initialValue);
  const [savedValue, setSavedValue] = useState(initialValue);
  const [status, setStatus] = useState<"idle" | "saving" | "saved" | "error">("idle");

  const dirty = value !== savedValue;
  const valid = HEX_RE.test(value);

  async function handleSave() {
    if (!valid) {
      setStatus("error");
      return;
    }
    setStatus("saving");
    try {
      await onSave(value);
      setSavedValue(value);
      setStatus("saved");
      setTimeout(() => setStatus("idle"), 1500);
    } catch {
      setStatus("error");
    }
  }

  return (
    <div>
      <label className="mb-2 block text-sm font-medium text-textprimary">{label}</label>
      {description && <p className="mb-2 text-xs text-textsecondary">{description}</p>}
      <div className="flex items-center gap-3">
        <input
          type="color"
          value={valid ? value : "#000000"}
          onChange={(e) => setValue(e.target.value)}
          aria-label={`${label} color swatch`}
          className="h-11 w-14 shrink-0 cursor-pointer rounded-lg border border-bordercustom bg-bgcard p-1"
        />
        <input
          type="text"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          spellCheck={false}
          className="w-32 rounded-lg border border-bordercustom bg-bgcard px-3 py-2.5 font-mono text-sm text-textprimary outline-none focus:border-redprimary"
        />
        <button
          type="button"
          onClick={handleSave}
          disabled={!dirty || status === "saving"}
          className="flex shrink-0 items-center gap-1.5 rounded-lg border border-bordercustom px-4 py-2.5 text-sm font-medium text-textprimary transition-colors enabled:hover:border-redprimary enabled:hover:text-redprimary disabled:cursor-not-allowed disabled:opacity-40"
        >
          {status === "saving" && <Loader2 size={14} className="animate-spin" />}
          {status === "saved" && <Check size={14} className="text-redprimary" />}
          {status === "saved" ? "Saved" : "Save"}
        </button>
      </div>
      {status === "error" && (
        <p className="mt-1.5 text-xs text-redprimary">
          {valid ? "Couldn't save. Try again." : "Enter a valid hex color, e.g. #E10600."}
        </p>
      )}
    </div>
  );
}
