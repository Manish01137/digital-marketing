"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Star } from "lucide-react";
import type { Testimonial } from "@/lib/types";
import styles from "./TestimonialSlider.module.css";

export default function TestimonialSlider({ testimonials }: { testimonials: Testimonial[] }) {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  if (testimonials.length === 0) return null;
  const current = testimonials[index];

  function go(next: number) {
    setDirection(next > index ? 1 : -1);
    setIndex((next + testimonials.length) % testimonials.length);
  }

  return (
    <div className={styles.wrapper}>
      <div className={styles.track}>
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={current.id}
            custom={direction}
            initial={{ opacity: 0, x: 40 * direction }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -40 * direction }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className={styles.card}
          >
            <div className={styles.stars}>
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  size={16}
                  fill={i < current.rating ? "var(--yellow-accent)" : "none"}
                  stroke="var(--yellow-accent)"
                />
              ))}
            </div>
            <p className={styles.quote}>&ldquo;{current.quote}&rdquo;</p>
            <div className={styles.person}>
              <div className={styles.avatar}>{current.name.charAt(0)}</div>
              <div>
                <p className={styles.name}>{current.name}</p>
                <p className={styles.role}>
                  {current.role}
                  {current.company && (
                    <>
                      {" "}
                      at <span className={styles.company}>{current.company}</span>
                    </>
                  )}
                </p>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {testimonials.length > 1 && (
        <div className={styles.nav}>
          <button
            type="button"
            className={styles.navButton}
            aria-label="Previous testimonial"
            onClick={() => go(index - 1)}
          >
            <ArrowLeft size={18} />
          </button>
          <button
            type="button"
            className={styles.navButton}
            aria-label="Next testimonial"
            onClick={() => go(index + 1)}
          >
            <ArrowRight size={18} />
          </button>
        </div>
      )}
    </div>
  );
}
