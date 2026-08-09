"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";

const HOVER_SELECTOR =
  'a, button, input, textarea, select, [role="button"], [data-cursor-hover]';
const TEXT_SELECTOR = "[data-cursor-text]";

export default function CustomCursor() {
  const prefersReducedMotion = useReducedMotion();
  // Starts false to match the server-rendered (window-less) output exactly —
  // matchMedia is unknowable during SSR, so this can only be decided after
  // mount. Flipping it inside an effect is the correct, hydration-safe
  // pattern here (a lazy useState initializer that reads `window` caused a
  // real hydration mismatch: the client's first render ran before mount and
  // disagreed with the server-rendered null).
  const [enabled, setEnabled] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [label, setLabel] = useState<string | null>(null);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const ringX = useSpring(x, { stiffness: 300, damping: 30, mass: 0.5 });
  const ringY = useSpring(y, { stiffness: 300, damping: 30, mass: 0.5 });

  useEffect(() => {
    const isFinePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (!isFinePointer || prefersReducedMotion) return;

    // eslint-disable-next-line react-hooks/set-state-in-effect -- see comment above the `enabled` state
    setEnabled(true);

    function handleMove(e: PointerEvent) {
      x.set(e.clientX);
      y.set(e.clientY);
    }

    function handleOver(e: PointerEvent) {
      const target = e.target as HTMLElement;
      const textEl = target.closest(TEXT_SELECTOR) as HTMLElement | null;
      const hoverEl = target.closest(HOVER_SELECTOR);
      setHovering(Boolean(hoverEl || textEl));
      setLabel(textEl?.dataset.cursorText ?? null);
    }

    window.addEventListener("pointermove", handleMove);
    document.addEventListener("pointerover", handleOver);
    document.body.classList.add("custom-cursor-active");

    return () => {
      window.removeEventListener("pointermove", handleMove);
      document.removeEventListener("pointerover", handleOver);
      document.body.classList.remove("custom-cursor-active");
    };
  }, [x, y, prefersReducedMotion]);

  if (!enabled) return null;

  return (
    <>
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-999 h-1.5 w-1.5 rounded-full bg-redprimary"
        style={{ x, y, translateX: "-50%", translateY: "-50%" }}
        animate={{ opacity: hovering ? 0 : 1 }}
        transition={{ duration: 0.15 }}
      />
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-999 flex items-center justify-center rounded-full border border-redprimary/70"
        style={{ x: ringX, y: ringY, translateX: "-50%", translateY: "-50%" }}
        animate={{
          width: hovering ? (label ? 96 : 56) : 28,
          height: hovering ? (label ? 96 : 56) : 28,
          backgroundColor: hovering ? "rgba(225,6,0,0.12)" : "rgba(225,6,0,0)",
        }}
        transition={{ duration: 0.25, ease: "easeOut" }}
      >
        {label && (
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="font-heading text-[11px] font-semibold text-textprimary"
          >
            {label}
          </motion.span>
        )}
      </motion.div>
    </>
  );
}
