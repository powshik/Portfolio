"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Search, ArrowUpRight } from "lucide-react";
import { nav, profile } from "@/data/content";

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
}

export function CommandPalette({ open, onClose }: CommandPaletteProps) {
  const [query, setQuery] = useState("");

  const items = useMemo(
    () => [
      ...nav.map((n) => ({ label: n.label, href: n.href, type: "Section" })),
      { label: "Email me", href: `mailto:${profile.email}`, type: "Action" },
      { label: "LinkedIn", href: profile.linkedin, type: "Action" },
      { label: "Download Resume", href: profile.resumeUrl, type: "Action" },
    ],
    []
  );

  const filtered = items.filter((i) =>
    i.label.toLowerCase().includes(query.toLowerCase())
  );

  useEffect(() => {
    if (!open) setQuery("");
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[95] flex items-start justify-center bg-black/60 pt-[15vh] backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: -16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -16, scale: 0.98 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="glass-strong w-full max-w-lg overflow-hidden rounded-2xl"
          >
            <div className="flex items-center gap-3 border-b border-[var(--line)] px-5 py-4">
              <Search size={16} className="text-[var(--ink-dim)]" />
              <input
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to a section, or take an action…"
                className="w-full bg-transparent text-sm text-[var(--ink)] outline-none placeholder:text-[var(--ink-faint)]"
              />
              <kbd className="eyebrow rounded border border-[var(--line)] px-1.5 py-0.5 text-[9px]">
                ESC
              </kbd>
            </div>
            <div className="max-h-80 overflow-y-auto p-2">
              {filtered.length === 0 && (
                <p className="px-3 py-6 text-center text-sm text-[var(--ink-dim)]">
                  No results.
                </p>
              )}
              {filtered.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={onClose}
                  target={item.href.startsWith("http") ? "_blank" : undefined}
                  rel={item.href.startsWith("http") ? "noreferrer" : undefined}
                  className="group flex items-center justify-between rounded-xl px-3 py-3 text-sm text-[var(--ink)] transition-colors hover:bg-white/5"
                >
                  <span className="flex items-center gap-3">
                    <span className="eyebrow w-16 shrink-0 text-[9px]">{item.type}</span>
                    {item.label}
                  </span>
                  <ArrowUpRight
                    size={14}
                    className="text-[var(--ink-faint)] opacity-0 transition-opacity group-hover:opacity-100"
                  />
                </a>
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
