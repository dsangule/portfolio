"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import ProjectVisual from "@/components/site/ProjectVisual";
import { projects, projectCategories } from "@/data/projects";

function matches(project, category) {
  if (category === "All") return true;
  if (category === "Featured") return project.featured;
  return project.category === category;
}

function ProjectCard({ project }) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.97 }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
    >
      <Link
        href={`/projects/${project.slug}`}
        className="group lift hairline flex h-full flex-col overflow-hidden rounded-2xl bg-[var(--panel)]"
      >
        <div className="relative aspect-[16/10] overflow-hidden">
          <ProjectVisual
            project={project}
            rounded="rounded-none"
            className="absolute inset-0 h-full w-full"
          />
          <span className="absolute left-3 top-3 rounded-full border border-[var(--line)] bg-black/30 px-2.5 py-1 font-mono text-[0.56rem] uppercase tracking-wide text-muted backdrop-blur">
            {project.status}
          </span>
        </div>

        <div className="flex flex-1 flex-col p-6">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[0.6rem] uppercase tracking-[0.2em] text-muted">
              {project.category}
            </span>
            <span className="font-mono text-[0.6rem] text-faint">{project.year}</span>
          </div>

          <h3 className="mt-3 text-xl font-medium tracking-tight text-fg transition-colors duration-300 group-hover:text-white">
            {project.title}
          </h3>
          <p className="mt-2 flex-1 text-sm leading-relaxed text-muted line-clamp-3">
            {project.summary}
          </p>

          <div className="mt-4 flex flex-wrap gap-1.5">
            {project.stack.slice(0, 3).map((s) => (
              <span
                key={s}
                className="rounded-full border border-[var(--line)] px-2.5 py-0.5 font-mono text-[0.56rem] uppercase tracking-wide text-muted"
              >
                {s}
              </span>
            ))}
            {project.stack.length > 3 && (
              <span className="px-1 py-0.5 font-mono text-[0.56rem] text-faint">
                +{project.stack.length - 3}
              </span>
            )}
          </div>

          <div className="mt-5 flex items-center gap-2 border-t border-[var(--line)] pt-4 font-mono text-[0.6rem] uppercase tracking-[0.18em] text-muted transition-colors group-hover:text-fg">
            Read case study
            <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
          </div>
        </div>
      </Link>
    </motion.article>
  );
}

export default function ProjectsExplorer() {
  const [category, setCategory] = useState("All");
  const filtered = useMemo(
    () => projects.filter((p) => matches(p, category)),
    [category]
  );

  return (
    <div>
      <div className="no-scrollbar -mx-6 mb-8 flex gap-2 overflow-x-auto px-6 pb-1">
        {projectCategories.map((cat) => {
          const active = cat === category;
          return (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`relative shrink-0 rounded-full border px-4 py-2 text-sm transition-colors duration-200 ${
                active
                  ? "border-transparent text-[var(--bg)]"
                  : "border-[var(--line)] text-muted hover:text-fg"
              }`}
            >
              {active && (
                <motion.span
                  layoutId="filter-pill"
                  className="absolute inset-0 rounded-full bg-fg"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                />
              )}
              <span className="relative">{cat}</span>
            </button>
          );
        })}
      </div>

      <p className="mb-7 font-mono text-xs text-faint">
        {filtered.length} {filtered.length === 1 ? "project" : "projects"}
        {category !== "All" ? ` · ${category}` : ""}
      </p>

      <motion.div layout className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {filtered.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
