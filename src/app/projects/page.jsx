import Nav from "@/components/site/Nav";
import Footer from "@/components/site/Footer";
import ScrollProgress from "@/components/site/ScrollProgress";
import Reveal from "@/components/site/Reveal";
import ProjectsExplorer from "@/components/projects/ProjectsExplorer";
import { projects } from "@/data/projects";

export const metadata = {
  title: "Projects | Devansh Sangule",
  description:
    "All projects by Devansh Sangule across software, vision, signal processing, games, tools, systems, and web products.",
};

export default function ProjectsPage() {
  return (
    <>
      <ScrollProgress />
      <Nav />
      <main className="mx-auto max-w-6xl px-6 pb-10 pt-36">
        <Reveal>
          <p className="mb-5 font-mono text-[0.66rem] uppercase tracking-[0.3em] text-faint">
            <span className="text-[var(--accent)]">/</span> Work index
          </p>
          <h1 className="font-serif text-6xl font-light tracking-tight text-fg sm:text-8xl">
            Projects
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">
            A full index of {projects.length} projects across vision, signal
            processing, web products, systems, tools, and games. Filter by
            domain, or dive straight into a case study.
          </p>
        </Reveal>

        <div className="mt-14">
          <ProjectsExplorer />
        </div>
      </main>
      <Footer />
    </>
  );
}
