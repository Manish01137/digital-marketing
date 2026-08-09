"use client";

import { useEffect } from "react";
import Image from "next/image";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";

interface AccentConfig {
  src: string;
  className: string;
  depth: number;
  zoomTo: number;
  duration: number;
  delay: number;
}

const accents: AccentConfig[] = [
  {
    src: "/images/hero-poster.jpg",
    className:
      "hidden lg:block absolute right-[8%] top-[16%] w-52 aspect-3/4 -rotate-3",
    depth: 22,
    zoomTo: 1.07,
    duration: 26,
    delay: 0.35,
  },
  {
    src: "/images/hero-accent-shoot.jpg",
    className:
      "hidden lg:block absolute right-[22%] bottom-[8%] w-44 aspect-3/4 rotate-6",
    depth: 36,
    zoomTo: 1.09,
    duration: 30,
    delay: 0.5,
  },
];

function AccentPanel({
  accent,
  springX,
  springY,
  reduced,
}: {
  accent: AccentConfig;
  springX: MotionValue<number>;
  springY: MotionValue<number>;
  reduced: boolean;
}) {
  const x = useTransform(springX, (v) => v * accent.depth);
  const y = useTransform(springY, (v) => v * accent.depth);

  return (
    <motion.div className={accent.className} style={{ x, y }}>
      <motion.div
        initial={{ opacity: 0, scale: 0.92, y: 24 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.9, delay: accent.delay, ease: "easeOut" }}
        className="relative h-full w-full overflow-hidden rounded-2xl border border-white/10 shadow-2xl shadow-black/70"
      >
        <motion.div
          className="h-full w-full"
          initial={{ scale: 1 }}
          animate={{ scale: reduced ? 1 : accent.zoomTo }}
          transition={{ duration: accent.duration, ease: "easeOut" }}
        >
          <Image src={accent.src} alt="" fill sizes="220px" className="object-cover" />
        </motion.div>
        <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-redprimary/25" />
      </motion.div>
    </motion.div>
  );
}

export default function HeroLayeredBackground({ baseSrc }: { baseSrc: string }) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const springX = useSpring(mx, { stiffness: 50, damping: 20, mass: 0.6 });
  const springY = useSpring(my, { stiffness: 50, damping: 20, mass: 0.6 });

  useEffect(() => {
    if (prefersReducedMotion) return;
    function handlePointerMove(e: PointerEvent) {
      mx.set((e.clientX / window.innerWidth) * 2 - 1);
      my.set((e.clientY / window.innerHeight) * 2 - 1);
    }
    window.addEventListener("pointermove", handlePointerMove);
    return () => window.removeEventListener("pointermove", handlePointerMove);
  }, [mx, my, prefersReducedMotion]);

  return (
    <div className="absolute inset-0 overflow-hidden">
      <motion.div
        className="absolute inset-0"
        initial={{ scale: 1 }}
        animate={{ scale: prefersReducedMotion ? 1 : 1.08 }}
        transition={{ duration: 22, ease: "easeOut" }}
      >
        <Image
          src={baseSrc}
          alt=""
          aria-hidden="true"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      </motion.div>

      {accents.map((accent) => (
        <AccentPanel
          key={accent.src}
          accent={accent}
          springX={springX}
          springY={springY}
          reduced={prefersReducedMotion}
        />
      ))}

      <div className="absolute inset-0 bg-linear-to-t from-bgprimary via-bgprimary/55 to-bgprimary/20" />
      <div className="absolute inset-0 bg-linear-to-r from-bgprimary/55 via-transparent to-bgprimary/35" />
    </div>
  );
}
