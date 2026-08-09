"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Quote, Star } from "lucide-react";
import type { Testimonial } from "@/lib/types";
import styles from "./TestimonialSlider.module.css";

const AUTO_ADVANCE_MS = 6500;

export default function TestimonialSlider({ testimonials }: { testimonials: Testimonial[] }) {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || testimonials.length < 2) return;
    const id = setInterval(() => {
      setDirection(1);
      setIndex((i) => (i + 1) % testimonials.length);
    }, AUTO_ADVANCE_MS);
    return () => clearInterval(id);
  }, [paused, testimonials.length]);

  if (testimonials.length === 0) return null;
  const current = testimonials[index];

  function go(next: number) {
    setDirection(next > index ? 1 : -1);
    setIndex((next + testimonials.length) % testimonials.length);
  }

  return (
    <div
      className={styles.wrapper}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <Quote className={styles.watermark} aria-hidden="true" />

      <div className={styles.stackArea}>
        {testimonials.length > 1 && (
          <>
            <div className={styles.ghostCard} data-ghost="1" aria-hidden="true" />
            <div className={styles.ghostCard} data-ghost="2" aria-hidden="true" />
          </>
        )}

        <div className={styles.track}>
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={current.id}
              custom={direction}
              initial={{ opacity: 0, x: 50 * direction, rotate: direction * 2 }}
              animate={{ opacity: 1, x: 0, rotate: 0 }}
              exit={{ opacity: 0, x: -50 * direction, rotate: -direction * 2 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className={styles.card}
            >
              <div className={styles.stars}>
                {Array.from({ length: 5 }).map((_, i) => (
                  <motion.span
                    key={i}
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.25, delay: 0.15 + i * 0.05 }}
                  >
                    <Star
                      size={16}
                      fill={i < current.rating ? "var(--yellow-accent)" : "none"}
                      stroke="var(--yellow-accent)"
                    />
                  </motion.span>
                ))}
              </div>
              <p className={styles.quote}>&ldquo;{current.quote}&rdquo;</p>
              <div className={styles.person}>
                <div className={styles.avatar}>
                  {current.avatar_url ? (
                    <Image src={current.avatar_url} alt="" fill sizes="48px" className="object-cover" />
                  ) : (
                    current.name.charAt(0)
                  )}
                </div>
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
      </div>

      {testimonials.length > 1 && (
        <div className={styles.controls}>
          <div className={styles.dots}>
            {testimonials.map((t, i) => (
              <button
                key={t.id}
                type="button"
                aria-label={`Go to testimonial ${i + 1}`}
                data-active={i === index}
                className={styles.dot}
                onClick={() => go(i)}
              />
            ))}
          </div>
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
        </div>
      )}
    </div>
  );
}
