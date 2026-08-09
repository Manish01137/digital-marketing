"use client";

import { useRef } from "react";
import { motion, useScroll } from "framer-motion";
import DynamicIcon from "./DynamicIcon";
import type { ProcessStep } from "@/lib/types";

export default function ProcessTimeline({ steps }: { steps: ProcessStep[] }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.8", "end 0.6"],
  });

  return (
    <div ref={containerRef} className="relative mx-auto mt-14 max-w-3xl">
      <div
        aria-hidden="true"
        className="absolute top-2 bottom-2 left-[27px] w-px bg-bordercustom"
      />
      <motion.div
        aria-hidden="true"
        className="absolute top-2 bottom-2 left-[27px] w-px origin-top bg-linear-to-b from-redprimary via-redprimary to-yellowaccent"
        style={{ scaleY: scrollYProgress }}
      />

      <div className="space-y-14">
        {steps.map((step) => (
          <div key={step.id} className="relative flex gap-7">
            <motion.div
              initial={{ scale: 0.7, opacity: 0.5 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true, amount: 0.7 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-full border-2 border-redprimary bg-bgprimary text-redprimary shadow-lg shadow-redprimary/20"
            >
              <DynamicIcon name={step.icon_name ?? "Sparkles"} size={22} />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="group flex-1 rounded-2xl border border-bordercustom bg-bgcard p-6 transition-all duration-400 ease-out hover:-translate-y-1 hover:border-redprimary hover:shadow-xl hover:shadow-redprimary/15"
            >
              <span className="font-heading text-xs font-bold tracking-wide text-yellowaccent">
                STEP {String(step.step_number).padStart(2, "0")}
              </span>
              <h3 className="mt-1.5 font-heading text-xl font-bold text-textprimary">
                {step.title}
              </h3>
              {step.description && (
                <p className="mt-2 text-textsecondary">{step.description}</p>
              )}
            </motion.div>
          </div>
        ))}
      </div>
    </div>
  );
}
