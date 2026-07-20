"use client";

import { projects } from "@/data/content";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ProjectCard } from "@/components/ui/ProjectCard";

export function Projects() {
  return (
    <section id="projects" className="relative mx-auto max-w-6xl px-6 py-32 lg:py-44">
      <SectionHeader eyebrow="Signal 04.5 — Projects" title="Things I've shipped and broken." />
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, i) => (
          <ProjectCard key={project.slug} project={project} index={i} />
        ))}
      </div>
    </section>
  );
}
