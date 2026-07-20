"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { SmoothScrollProvider } from "./SmoothScrollProvider";
import { Navigation } from "./Navigation";
import { Loader } from "@/components/ui/Loader";
import { CursorGlow } from "@/components/ui/CursorGlow";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
import { CommandPalette } from "@/components/ui/CommandPalette";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Education } from "@/components/sections/Education";
import { Experience } from "@/components/sections/Experience";
import { Skills } from "@/components/sections/Skills";
import { Projects } from "@/components/sections/Projects";
import { Journey } from "@/components/sections/Journey";
import { Contact } from "@/components/sections/Contact";
import { useCommandPaletteShortcut } from "@/hooks/useCommandPaletteShortcut";

// The 3D background is heavy (Three.js + postprocessing) and must never
// be part of the server-rendered bundle — load it client-only, after hydration.
const BackgroundScene = dynamic(
  () => import("@/components/canvas/BackgroundScene").then((m) => m.BackgroundScene),
  { ssr: false }
);

export function PortfolioExperience() {
  const [loading, setLoading] = useState(true);
  const [ready, setReady] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);

  useCommandPaletteShortcut(() => setPaletteOpen((v) => !v));

  return (
    <SmoothScrollProvider>
      {loading && (
        <Loader
          onComplete={() => {
            setLoading(false);
            setReady(true);
          }}
        />
      )}

      <BackgroundScene introComplete={ready} />

      <div className="noise-overlay" />
      <div className="vignette" />
      <CursorGlow />
      <ScrollProgress />
      <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} />

      <Navigation onOpenPalette={() => setPaletteOpen(true)} />

      <main className="relative z-10">
        <Hero ready={ready} />
        <About />
        <Education />
        <Experience />
        <Skills />
        <Projects />
        <Journey />
        <Contact />
      </main>
    </SmoothScrollProvider>
  );
}
