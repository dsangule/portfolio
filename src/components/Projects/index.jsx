"use client";

import { useMemo, useState } from "react";
import CodeTerminal from "@/components/CodeTerminal";
import { featuredProjects, projectCategories, projects } from "@/data/projects";
import Project from "./Project";

function Projects({
  description = "Projects across vision, signal processing, web products, systems, tools, and games.",
  eyebrow = "01 / Work",
  heading = "Selected Work",
  initialCategory = "Featured",
  terminalTitle = "work@filter",
}) {
  const [activeCategory, setActiveCategory] = useState(initialCategory);

  const visibleProjects = useMemo(() => {
    if (activeCategory === "Featured") return featuredProjects;
    if (activeCategory === "All") return projects;
    return projects.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  const filterLoopLines = [
    `${activeCategory.toLowerCase()} view stays scannable`,
    `${visibleProjects.length} project cards in this set`,
    "filters group the work by signal",
    "open details for build notes",
  ];

  return (
    <section id="projects" className="px-6 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl">

        <div className="mb-10 grid gap-8 lg:grid-cols-[1fr_0.85fr] lg:items-end">
          <div>
            <p className="mb-3 font-mono text-xs uppercase tracking-[0.3em] text-violet-500">
              {eyebrow}
            </p>
            <h2 className="font-oswald text-4xl font-bold uppercase tracking-tight text-neutral-100 sm:text-5xl">
              {heading}
            </h2>
            <p className="mt-3 max-w-xl font-akshar text-lg leading-relaxed text-neutral-400">
              {description}
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {projectCategories.map((category) => (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`px-3.5 py-2 font-mono text-xs font-semibold uppercase tracking-wide transition-all duration-200 ${
                    activeCategory === category
                      ? "border border-violet-500 bg-violet-500 text-black"
                      : "border border-white/[0.1] text-neutral-500 hover:border-white/20 hover:text-neutral-200"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          <CodeTerminal
            title={terminalTitle}
            compact
            accent="#a78bfa"
            lines={[
              `select '${activeCategory}'`,
              `render ${visibleProjects.length} projects`,
              { text: "source and demos linked", output: true },
            ]}
            loopLines={filterLoopLines}
          />
        </div>

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {visibleProjects.map((project) => (
            <Project key={project.slug} item={project} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
