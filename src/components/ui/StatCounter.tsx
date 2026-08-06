"use client";

import { useEffect, useRef, useState } from "react";
import { animate, useInView } from "framer-motion";

interface StatCounterProps {
  target: number;
  suffix?: string;
  prefix?: string;
  label: string;
}

export default function StatCounter({ target, suffix = "", prefix = "", label }: StatCounterProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.4 });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!isInView) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const controls = animate(0, target, {
      duration: prefersReducedMotion ? 0 : 1.6,
      ease: "easeOut",
      onUpdate: (value) => setDisplay(Math.round(value)),
    });

    return () => controls.stop();
  }, [isInView, target]);

  return (
    <div ref={ref} className="text-center">
      <div className="font-heading text-4xl md:text-5xl font-black text-textprimary">
        {prefix}
        {display.toLocaleString()}
        <span className="text-yellowaccent">{suffix}</span>
      </div>
      <p className="mt-2 text-sm md:text-base text-textsecondary">{label}</p>
    </div>
  );
}
