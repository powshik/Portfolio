"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/data/content";
import { clamp } from "@/lib/utils";

const COLOR_MAP: Record<Project["color"], string> = {
  blue: "var(--signal-blue)",
  violet: "var(--signal-violet)",
  cyan: "var(--signal-cyan)",
};

export function ProjectCard({ project, index }: { project: Project; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, mx: 50, my: 50 });
  const accent = COLOR_MAP[project.color];

  const handleMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = clamp((e.clientX - rect.left) / rect.width, 0, 1);
    const py = clamp((e.clientY - rect.top) / rect.height, 0, 1);
    setTilt({
      rx: (0.5 - py) * 14,
      ry: (px - 0.5) * 16,
      mx: px * 100,
      my: py * 100,
    });
  };

  const reset = () => setTilt({ rx: 0, ry: 0, mx: 50, my: 50 });

  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10%" }}
      transition={{ duration: 0.8, delay: (index % 3) * 0.1, ease: [0.16, 1, 0.3, 1] }}
      className="group [perspective:1200px]"
    >
      <div
        ref={ref}
        onMouseMove={handleMove}
        onMouseLeave={reset}
        style={{
          transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
          transformStyle: "preserve-3d",
        }}
        className="glass relative h-full overflow-hidden rounded-2xl p-7 transition-transform duration-300 ease-out"
      >
        {/* animated border glow that follows cursor */}
        <div
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background: `radial-gradient(320px circle at ${tilt.mx}% ${tilt.my}%, ${accent}22, transparent 65%)`,
          }}
        />
        <div
          className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            boxShadow: `inset 0 0 0 1px ${accent}55, 0 0 40px -12px ${accent}66`,
          }}
        />

        <div style={{ transform: "translateZ(40px)" }} className="relative flex h-full flex-col">
          <div className="mb-6 flex items-start justify-between">
            <span className="eyebrow">{String(index + 1).padStart(2, "0")}</span>
            <ArrowUpRight
              size={18}
              className="text-[var(--ink-faint)] transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              style={{ color: accent }}
            />
          </div>

          <h3 className="font-sans text-2xl font-semibold text-[var(--ink)]">
            {project.title}
          </h3>
          <p className="mt-3 flex-1 text-sm leading-relaxed text-[var(--ink-dim)]">
            {project.description}
          </p>

          <div className="mt-6 flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-[var(--line)] px-2.5 py-1 text-[10px] uppercase tracking-wider text-[var(--ink-dim)]"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
