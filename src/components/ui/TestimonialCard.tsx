import { Star } from "lucide-react";
import type { Testimonial } from "@/lib/types";

export default function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  return (
    <div className="flex h-full flex-col rounded-2xl border border-bordercustom bg-bgcard p-6">
      <div className="flex gap-1">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            size={16}
            className={i < testimonial.rating ? "fill-redprimary text-redprimary" : "text-bordercustom"}
          />
        ))}
      </div>
      <p className="mt-4 flex-1 text-sm text-textprimary/90">&ldquo;{testimonial.quote}&rdquo;</p>
      <div className="mt-6 flex items-center gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-bgsecondary text-sm font-semibold text-textsecondary">
          {testimonial.name.charAt(0)}
        </div>
        <div>
          <p className="text-sm font-semibold text-textprimary">{testimonial.name}</p>
          {testimonial.role && <p className="text-xs text-textsecondary">{testimonial.role}</p>}
        </div>
      </div>
    </div>
  );
}
