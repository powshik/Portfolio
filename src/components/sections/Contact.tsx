"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Link2, MapPin, Send, Check } from "lucide-react";
import { contact, profile } from "@/data/content";
import { MagneticButton } from "@/components/ui/MagneticButton";

const EarthCanvas = dynamic(
  () => import("@/components/canvas/EarthCanvas").then((m) => m.EarthCanvas),
  { ssr: false }
);

export function Contact() {
  const [status, setStatus] = useState<"idle" | "sent">("idle");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // No backend wired up — this is a static portfolio. Swap this for
    // a real endpoint (Resend, Formspree, an API route, etc).
    setStatus("sent");
  };

  return (
    <section id="contact" className="relative mx-auto max-w-6xl px-6 py-32 lg:py-44">
      <div className="glass-strong relative overflow-hidden rounded-3xl p-8 lg:p-16">
        <div className="pointer-events-none absolute inset-0 -z-0 opacity-70">
          <EarthCanvas />
        </div>

        <div className="relative grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <span className="eyebrow mb-4 block">{contact.eyebrow}</span>
              <h2 className="font-sans text-4xl font-semibold tracking-tight text-[var(--ink)] sm:text-5xl">
                {contact.title}
              </h2>
              <p className="mt-5 max-w-sm text-[var(--ink-dim)]">{contact.subtitle}</p>
            </motion.div>

            <div className="mt-10 flex flex-col gap-4">
              <a
                href={`mailto:${profile.email}`}
                className="flex items-center gap-3 text-sm text-[var(--ink)] transition-colors hover:text-[var(--signal-cyan)]"
              >
                <Mail size={16} /> {profile.email}
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 text-sm text-[var(--ink)] transition-colors hover:text-[var(--signal-cyan)]"
              >
                <Link2 size={16} /> LinkedIn
              </a>
              <span className="flex items-center gap-3 text-sm text-[var(--ink-dim)]">
                <MapPin size={16} /> {profile.location}
              </span>
            </div>
          </div>

          <motion.form
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
            onSubmit={handleSubmit}
            className="glass flex flex-col gap-4 rounded-2xl p-6"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <input
                required
                placeholder="Name"
                className="rounded-lg border border-[var(--line)] bg-white/5 px-4 py-3 text-sm text-[var(--ink)] outline-none transition-colors placeholder:text-[var(--ink-faint)] focus:border-[var(--signal-cyan)]/60"
              />
              <input
                required
                type="email"
                placeholder="Email"
                className="rounded-lg border border-[var(--line)] bg-white/5 px-4 py-3 text-sm text-[var(--ink)] outline-none transition-colors placeholder:text-[var(--ink-faint)] focus:border-[var(--signal-cyan)]/60"
              />
            </div>
            <textarea
              required
              rows={4}
              placeholder="Message"
              className="resize-none rounded-lg border border-[var(--line)] bg-white/5 px-4 py-3 text-sm text-[var(--ink)] outline-none transition-colors placeholder:text-[var(--ink-faint)] focus:border-[var(--signal-cyan)]/60"
            />
            <MagneticButton className="mt-1 w-full justify-center">
              {status === "sent" ? (
                <>
                  <Check size={15} /> Sent
                </>
              ) : (
                <>
                  <Send size={15} /> Send Message
                </>
              )}
            </MagneticButton>
          </motion.form>
        </div>
      </div>

      <footer className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-[var(--line)] pt-8 text-xs text-[var(--ink-faint)] sm:flex-row">
        <span>© {new Date().getFullYear()} {profile.fullName}</span>
        <span className="font-mono">Built with Next.js, R3F & Lenis</span>
      </footer>
    </section>
  );
}
