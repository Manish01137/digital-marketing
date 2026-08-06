import type { ReactNode } from "react";

interface AdminSectionProps {
  title: string;
  description?: string;
  children: ReactNode;
}

export default function AdminSection({ title, description, children }: AdminSectionProps) {
  return (
    <section className="mb-10 rounded-2xl border border-bordercustom bg-bgsecondary p-6 md:p-8">
      <h2 className="font-heading text-lg font-semibold text-textprimary">{title}</h2>
      {description && <p className="mt-1 text-sm text-textsecondary">{description}</p>}
      <div className="mt-6 space-y-6">{children}</div>
    </section>
  );
}
