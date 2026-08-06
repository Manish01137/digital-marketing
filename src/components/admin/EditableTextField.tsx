"use client";

import { useState } from "react";
import { Check, Loader2 } from "lucide-react";

interface EditableTextFieldProps {
  label: string;
  initialValue: string;
  onSave: (value: string) => Promise<void>;
  multiline?: boolean;
  placeholder?: string;
}

export default function EditableTextField({
  label,
  initialValue,
  onSave,
  multiline = false,
  placeholder,
}: EditableTextFieldProps) {
  const [value, setValue] = useState(initialValue);
  const [savedValue, setSavedValue] = useState(initialValue);
  const [status, setStatus] = useState<"idle" | "saving" | "saved" | "error">("idle");

  const dirty = value !== savedValue;

  async function handleSave() {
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
      <div className="flex items-start gap-3">
        {multiline ? (
          <textarea
            value={value}
            placeholder={placeholder}
            onChange={(e) => setValue(e.target.value)}
            rows={4}
            className="w-full flex-1 rounded-lg border border-bordercustom bg-bgcard px-4 py-2.5 text-sm text-textprimary outline-none focus:border-redprimary"
          />
        ) : (
          <input
            value={value}
            placeholder={placeholder}
            onChange={(e) => setValue(e.target.value)}
            className="w-full flex-1 rounded-lg border border-bordercustom bg-bgcard px-4 py-2.5 text-sm text-textprimary outline-none focus:border-redprimary"
          />
        )}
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
        <p className="mt-1.5 text-xs text-redglow">Couldn&rsquo;t save. Try again.</p>
      )}
    </div>
  );
}
