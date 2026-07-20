"use client";

import { useEffect, useRef, useState } from "react";
import { motion, type Variants } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { profile } from "@/data/content";
import { MagneticButton } from "@/components/ui/MagneticButton";

export function Hero({ ready }: { ready: boolean }) {
  const sectionRef = useRef<HTMLElement>(null);
  const [mouse, setMouse] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      const { innerWidth, innerHeight } = window;
      setMouse({
        x: (e.clientX / innerWidth - 0.5) * 2,
        y: (e.clientY / innerHeight - 0.5) * 2,
      });
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  const container: Variants = {
    hidden: {},
    show: {
      transition: { staggerChildren: 0.09, delayChildren: 0.15 },
    },
  };
  const rise: Variants = {
    hidden: { opacity: 0, y: 40, filter: "blur(8px)" },
    show: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: { duration: 1, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative flex min-h-svh flex-col items-center justify-center overflow-hidden px-6"
    >
      <motion.div
        variants={container}
        initial="hidden"
        animate={ready ? "show" : "hidden"}
        style={{
          transform: `translate3d(${mouse.x * -10}px, ${mouse.y * -6}px, 0)`,
        }}
        className="relative z-10 flex flex-col items-center text-center transition-transform duration-300 ease-out"
      >
        <motion.span variants={rise} className="eyebrow mb-6">
          {profile.headline.join("  ·  ")}
        </motion.span>

        <motion.h1
          variants={rise}
          className="font-sans text-[13vw] font-semibold leading-[0.92] tracking-tight text-ink sm:text-[9vw] lg:text-[7.2vw]"
        >
          <span className="block">{profile.lastName.toUpperCase()}</span>
          <span className="text-gradient-signal block">
            {profile.firstName.toUpperCase()}
          </span>
        </motion.h1>

        <motion.p
          variants={rise}
          className="mt-8 max-w-xl text-balance text-lg text-ink-dim sm:text-xl"
        >
          {profile.tagline}
          <br />
          with{" "}
          {profile.taglineWords.map((w, i) => (
            <span key={w}>
              <span className="text-ink">{w}</span>
              {i < profile.taglineWords.length - 1 ? ", " : "."}
            </span>
          ))}
        </motion.p>

        <motion.div variants={rise} className="mt-12 flex flex-wrap items-center justify-center gap-4">
          <MagneticButton href="#about">Explore</MagneticButton>
          <MagneticButton href={profile.resumeUrl} variant="ghost">
            Resume
          </MagneticButton>
          <MagneticButton href="#contact" variant="ghost">
            Contact
          </MagneticButton>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: ready ? 1 : 0 }}
        transition={{ delay: 1.4, duration: 1 }}
        className="absolute bottom-10 z-10 flex flex-col items-center gap-2"
      >
        <span className="eyebrow">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
        >
          <ChevronDown size={16} className="text-ink-dim" />
        </motion.div>
      </motion.div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-linear-to-t from-void to-transparent" />
    </section>
  );
}
