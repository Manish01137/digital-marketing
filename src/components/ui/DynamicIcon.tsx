import { Sparkles, type LucideIcon, icons } from "lucide-react";

interface DynamicIconProps {
  name: string;
  size?: number;
  className?: string;
}

export default function DynamicIcon({ name, size = 24, className }: DynamicIconProps) {
  const Icon: LucideIcon = (icons as Record<string, LucideIcon>)[name] ?? Sparkles;
  return <Icon size={size} className={className} />;
}
