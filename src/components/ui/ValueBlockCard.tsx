import DynamicIcon from "./DynamicIcon";

interface ValueBlockCardProps {
  icon: string;
  title: string;
  description?: string | null;
  accent?: "red" | "yellow";
  size?: "default" | "lg";
}

export default function ValueBlockCard({
  icon,
  title,
  description,
  accent = "red",
  size = "default",
}: ValueBlockCardProps) {
  const isRed = accent === "red";
  const isLarge = size === "lg";

  return (
    <div
      className={`group relative overflow-hidden rounded-2xl border border-bordercustom bg-bgcard transition-all duration-400 ease-out hover:-translate-y-1.5 ${
        isLarge ? "p-8" : "p-6"
      } ${
        isRed
          ? "hover:border-redprimary hover:shadow-xl hover:shadow-redprimary/15"
          : "hover:border-yellowaccent hover:shadow-xl hover:shadow-yellow-500/15"
      }`}
    >
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -top-6 -right-6 h-20 w-20 rounded-full opacity-0 blur-2xl transition-opacity duration-400 group-hover:opacity-100 ${
          isRed ? "bg-redprimary/30" : "bg-yellowaccent/30"
        }`}
      />
      <div
        className={`relative inline-flex items-center justify-center rounded-xl transition-transform duration-400 ease-out group-hover:-rotate-6 group-hover:scale-110 ${
          isLarge ? "h-12 w-12" : "h-11 w-11"
        } ${isRed ? "bg-redprimary/10 text-redprimary" : "bg-yellowaccent/10 text-yellowaccent"}`}
      >
        <DynamicIcon name={icon} size={isLarge ? 22 : 20} />
      </div>
      <h3
        className={`relative mt-4 font-heading font-bold text-textprimary ${
          isLarge ? "text-xl" : "text-base font-semibold"
        }`}
      >
        {title}
      </h3>
      {description && (
        <p className={`relative mt-2 text-textsecondary ${isLarge ? "text-base" : "text-sm"}`}>
          {description}
        </p>
      )}
    </div>
  );
}
