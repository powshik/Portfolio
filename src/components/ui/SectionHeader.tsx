"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  eyebrow: string;
  title: React.ReactNode;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeader({
  eyebrow,
  title,
  align = "left",
  className,
}: SectionHeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-15%" }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className={cn(
        "mb-14",
        align === "center" && "text-center",
        className
      )}
    >
      <span className="eyebrow mb-4 block">{eyebrow}</span>
      <h2 className="font-sans text-4xl font-semibold tracking-tight text-[var(--ink)] sm:text-5xl lg:text-6xl">
        {title}
      </h2>
    </motion.div>
  );
}
