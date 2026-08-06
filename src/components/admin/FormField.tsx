"use client";

interface FieldProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

export function TextField({ label, value, onChange, placeholder }: FieldProps) {
  return (
    <div>
      <label className="mb-1.5 block text-xs font-medium text-textsecondary">{label}</label>
      <input
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-lg border border-bordercustom bg-bgprimary px-3.5 py-2 text-sm text-textprimary outline-none focus:border-redprimary"
      />
    </div>
  );
}

export function TextAreaField({ label, value, onChange, placeholder }: FieldProps) {
  return (
    <div>
      <label className="mb-1.5 block text-xs font-medium text-textsecondary">{label}</label>
      <textarea
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        rows={3}
        className="w-full rounded-lg border border-bordercustom bg-bgprimary px-3.5 py-2 text-sm text-textprimary outline-none focus:border-redprimary"
      />
    </div>
  );
}

interface NumberFieldProps {
  label: string;
  value: number;
  onChange: (value: number) => void;
}

export function NumberField({ label, value, onChange }: NumberFieldProps) {
  return (
    <div>
      <label className="mb-1.5 block text-xs font-medium text-textsecondary">{label}</label>
      <input
        type="number"
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full rounded-lg border border-bordercustom bg-bgprimary px-3.5 py-2 text-sm text-textprimary outline-none focus:border-redprimary"
      />
    </div>
  );
}

interface SelectFieldProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: { value: string; label: string }[];
}

export function SelectField({ label, value, onChange, options }: SelectFieldProps) {
  return (
    <div>
      <label className="mb-1.5 block text-xs font-medium text-textsecondary">{label}</label>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-lg border border-bordercustom bg-bgprimary px-3.5 py-2 text-sm text-textprimary outline-none focus:border-redprimary"
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  );
}

interface CheckboxFieldProps {
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
}

export function CheckboxField({ label, checked, onChange }: CheckboxFieldProps) {
  return (
    <label className="flex items-center gap-2 text-sm text-textprimary">
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="h-4 w-4 rounded border-bordercustom bg-bgprimary accent-redprimary"
      />
      {label}
    </label>
  );
}
