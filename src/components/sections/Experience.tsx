"use client";

import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";
import { experience } from "@/data/content";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function Experience() {
  return (
    <section id="experience" className="relative mx-auto max-w-6xl px-6 py-32 lg:py-44">
      <SectionHeader eyebrow={experience.eyebrow} title="Where the work happened." />

      <div className="grid gap-6 md:grid-cols-2">
        {experience.items.map((item, i) => (
          <motion.div
            key={item.company}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 0.8, delay: i * 0.12, ease: [0.16, 1, 0.3, 1] }}
            whileHover={{ y: -8, rotateX: 4, rotateY: -4 }}
            style={{ transformStyle: "preserve-3d", perspective: 1000 }}
            className="glass group relative overflow-hidden rounded-2xl p-8"
          >
            <div
              className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full opacity-20 blur-3xl transition-opacity duration-500 group-hover:opacity-40"
              style={{
                background:
                  i % 2 === 0 ? "var(--signal-blue)" : "var(--signal-violet)",
              }}
            />

            <div className="relative flex items-start justify-between">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-(--line-strong) bg-white/5">
                <Briefcase size={18} className="text-signal-cyan" />
              </div>
              <span className="eyebrow">{item.period}</span>
            </div>

            <h3 className="relative mt-6 font-sans text-2xl font-semibold text-ink">
              {item.role}
            </h3>
            <p className="relative mt-1 text-signal-cyan">{item.company}</p>
            <p className="relative mt-4 text-sm leading-relaxed text-ink-dim">
              {item.description}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
