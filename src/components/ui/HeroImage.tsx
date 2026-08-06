"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";

interface HeroImageProps {
  src: string;
  alt?: string;
}

export default function HeroImage({ src, alt = "" }: HeroImageProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      className="absolute inset-0"
      initial={{ scale: 1 }}
      animate={{ scale: prefersReducedMotion ? 1 : 1.08 }}
      transition={{ duration: 22, ease: "easeOut" }}
    >
      <Image
        src={src}
        alt={alt}
        aria-hidden={alt === "" ? "true" : undefined}
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
    </motion.div>
  );
}
