"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { about } from "@/data/content";
import { SectionHeader } from "@/components/ui/SectionHeader";

function HologramCard({
  children,
  className,
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const handleMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: py * -10, ry: px * 12 });
  };

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40, rotateX: 10 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
      viewport={{ once: true, margin: "-10%" }}
      transition={{ duration: 0.9, delay, ease: [0.16, 1, 0.3, 1] }}
      onMouseMove={handleMove}
      onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
      style={{
        transform: `perspective(900px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
        transformStyle: "preserve-3d",
      }}
      className={`glass rounded-2xl p-6 transition-transform duration-300 ease-out ${className ?? ""}`}
    >
      {children}
    </motion.div>
  );
}

export function About() {
  return (
    <section id="about" className="relative mx-auto max-w-6xl px-6 py-32 lg:py-44">
      <SectionHeader eyebrow={about.eyebrow} title="A brief signal from the source." />

      <div className="grid gap-6 lg:grid-cols-5">
        <HologramCard className="lg:col-span-3">
          <div className="flex flex-col gap-5">
            {about.paragraphs.map((p, i) => (
              <p
                key={i}
                className="text-balance text-lg leading-relaxed text-ink-dim first:text-xl first:text-ink"
              >
                {p}
              </p>
            ))}
          </div>
        </HologramCard>

        <div className="flex flex-col gap-6 lg:col-span-2">
          {about.stats.map((stat, i) => (
            <HologramCard key={stat.label} delay={0.1 * (i + 1)}>
              <span className="eyebrow">{stat.label}</span>
              <p className="mt-3 font-sans text-2xl font-medium text-ink">
                {stat.value}
              </p>
            </HologramCard>
          ))}
        </div>
      </div>
    </section>
  );
}
