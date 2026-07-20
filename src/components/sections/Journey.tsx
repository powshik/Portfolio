"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { journey } from "@/data/content";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function Journey() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 80%", "end 40%"],
  });
  const pathLength = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="journey" className="relative mx-auto max-w-5xl px-6 py-32 lg:py-44">
      <SectionHeader eyebrow={journey.eyebrow} title="The road so far." align="center" />

      <div ref={ref} className="relative mt-20 pl-8">
        <svg className="absolute left-0 top-0 h-full w-2 overflow-visible" preserveAspectRatio="none">
          <line x1="1" y1="0" x2="1" y2="100%" stroke="var(--line)" strokeWidth="2" />
          <motion.line
            x1="1"
            y1="0"
            x2="1"
            y2="100%"
            stroke="url(#journey-gradient)"
            strokeWidth="2"
            style={{ pathLength }}
          />
          <defs>
            <linearGradient id="journey-gradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#5eead4" />
              <stop offset="100%" stopColor="#8b5cf6" />
            </linearGradient>
          </defs>
        </svg>

        <div className="flex flex-col gap-16">
          {journey.milestones.map((m) => (
            <motion.div
              key={m.label}
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-20%" }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="relative"
            >
              <span className="absolute -left-8 top-1 h-3 w-3 -translate-x-1/2 rounded-full bg-signal-cyan shadow-[0_0_16px_var(--signal-cyan)]" />
              <span className="eyebrow">{m.year}</span>
              <h3 className="mt-2 font-sans text-2xl font-semibold text-ink">
                {m.label}
              </h3>
              <p className="mt-1 max-w-md text-sm text-ink-dim">{m.detail}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
