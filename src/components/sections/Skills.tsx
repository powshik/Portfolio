"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { skillsMeta, skills, type Skill } from "@/data/content";
import { SectionHeader } from "@/components/ui/SectionHeader";

const SkillsGalaxyCanvas = dynamic(
  () => import("@/components/canvas/SkillsGalaxyCanvas").then((m) => m.SkillsGalaxyCanvas),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-[70vh] w-full items-center justify-center">
        <span className="eyebrow animate-pulse">Rendering galaxy…</span>
      </div>
    ),
  }
);

const CATEGORY_COLOR: Record<Skill["category"], string> = {
  Language: "#4c7cff",
  Web: "#5eead4",
  AI: "#8b5cf6",
  Tooling: "#f0abfc",
  Core: "#fbbf24",
};

export function Skills() {
  const categories = Array.from(new Set(skills.map((s) => s.category)));

  return (
    <section id="skills" className="relative mx-auto max-w-6xl px-6 py-32 lg:py-44">
      <SectionHeader eyebrow={skillsMeta.eyebrow} title={skillsMeta.title} />
      <p className="-mt-8 mb-4 max-w-md text-sm text-ink-dim">
        {skillsMeta.subtitle}
      </p>

      <div className="relative">
        <SkillsGalaxyCanvas />
        <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-void via-transparent to-(--void)/20" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="mt-6 flex flex-wrap justify-center gap-x-6 gap-y-2"
      >
        {categories.map((cat) => (
          <span key={cat} className="flex items-center gap-2 text-xs text-ink-dim">
            <span
              className="h-2 w-2 rounded-full"
              style={{ background: CATEGORY_COLOR[cat] }}
            />
            {cat}
          </span>
        ))}
      </motion.div>
    </section>
  );
}
