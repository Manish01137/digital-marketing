import Image from "next/image";
import { Check } from "lucide-react";
import type { Service } from "@/lib/types";
import ScrollReveal from "./ScrollReveal";

interface ServiceBlockProps {
  service: Service;
  reverse?: boolean;
}

export default function ServiceBlock({ service, reverse = false }: ServiceBlockProps) {
  return (
    <ScrollReveal
      as="section"
      className={`grid items-center gap-10 md:grid-cols-2 md:gap-16 ${
        reverse ? "md:[&>*:first-child]:order-2" : ""
      }`}
    >
      <div className="relative aspect-4/3 overflow-hidden rounded-2xl border border-bordercustom bg-bgcard">
        {service.image_url && (
          <Image
            src={service.image_url}
            alt={service.name}
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover"
          />
        )}
      </div>
      <div>
        <h3 className="font-heading text-2xl font-bold text-textprimary md:text-3xl">
          {service.name}
        </h3>
        {service.description && (
          <p className="mt-4 text-textsecondary">{service.description}</p>
        )}
        {service.bullets && service.bullets.length > 0 && (
          <ul className="mt-6 space-y-3">
            {service.bullets.map((bullet) => (
              <li key={bullet} className="flex items-start gap-3 text-sm text-textprimary/90">
                <Check size={18} className="mt-0.5 shrink-0 text-redprimary" />
                {bullet}
              </li>
            ))}
          </ul>
        )}
      </div>
    </ScrollReveal>
  );
}
