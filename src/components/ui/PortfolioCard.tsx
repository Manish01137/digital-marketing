import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { PortfolioItem } from "@/lib/types";

interface PortfolioCardProps {
  item: PortfolioItem;
  onClick?: () => void;
  /** When provided, the card renders as a Link instead of a button (e.g. Home → /portfolio). */
  href?: string;
}

export default function PortfolioCard({ item, onClick, href }: PortfolioCardProps) {
  const content = (
    <>
      {item.thumbnail_url && (
        <Image
          src={item.thumbnail_url}
          alt={item.title}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />
      )}
      <div className="absolute inset-0 bg-linear-to-t from-black/85 via-black/20 to-transparent opacity-70 transition-opacity duration-300 group-hover:opacity-95" />

      <div className="absolute inset-x-0 bottom-0 p-5">
        <span className="inline-block rounded-full border border-redprimary/50 bg-redprimary/10 px-3 py-1 text-xs font-medium uppercase tracking-wide text-redprimary">
          {item.category === "creative" ? "Creative" : "Growth & Tech"}
        </span>
        <h3 className="mt-3 font-heading text-xl font-bold text-textprimary">{item.title}</h3>
        {item.tags && item.tags.length > 0 && (
          <div className="mt-2 flex flex-wrap gap-1.5">
            {item.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-bordercustom px-2 py-0.5 text-[11px] text-textsecondary"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
        <span className="mt-2 flex items-center gap-1 text-sm font-medium text-textprimary opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          View Case Study <ArrowRight size={14} />
        </span>
      </div>
    </>
  );

  const className =
    "group relative block aspect-4/5 w-full overflow-hidden rounded-2xl border border-bordercustom bg-bgcard text-left transition-all duration-400 ease-out hover:-translate-y-1.5 hover:border-redprimary hover:shadow-2xl hover:shadow-redprimary/20";

  if (href) {
    return (
      <Link href={href} className={className}>
        {content}
      </Link>
    );
  }

  return (
    <button type="button" onClick={onClick} className={className}>
      {content}
    </button>
  );
}
