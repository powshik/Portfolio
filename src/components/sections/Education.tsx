"use client";

import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";
import { education } from "@/data/content";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function Education() {
  return (
    <section id="education" className="relative mx-auto max-w-6xl px-6 py-32 lg:py-44">
      <SectionHeader eyebrow={education.eyebrow} title="The path that led here." />

      <div className="relative">
        <div className="absolute left-6 top-2 h-full w-px bg-linear-to-b from-signal-cyan via-signal-blue to-transparent lg:left-1/2" />

        {education.items.map((item) => (
          <motion.div
            key={item.institution}
            initial={{ opacity: 0, y: 60, rotateX: 12 }}
            whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
            viewport={{ once: true, margin: "-15%" }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            style={{ transformStyle: "preserve-3d", perspective: 1000 }}
            className="relative mb-10 pl-16 lg:mb-0 lg:grid lg:grid-cols-2 lg:gap-16 lg:pl-0"
          >
            <div className="absolute left-3 top-2 flex h-7 w-7 items-center justify-center rounded-full bg-void ring-2 ring-signal-cyan lg:left-1/2 lg:-translate-x-1/2">
              <GraduationCap size={13} className="text-signal-cyan" />
            </div>

            <div className="glass-strong glow-blue hover:-translate-y-1 rounded-2xl p-8 transition-transform duration-500 lg:col-start-1">
              <span className="eyebrow">{item.period}</span>
              <h3 className="mt-3 font-sans text-2xl font-semibold text-ink">
                {item.degree}
              </h3>
              <p className="mt-1 text-signal-cyan">{item.field}</p>
              <p className="mt-4 text-sm text-ink-dim">{item.institution}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
