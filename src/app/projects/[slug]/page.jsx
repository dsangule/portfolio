import Link from "next/link";
import { notFound } from "next/navigation";
import Nav from "@/components/site/Nav";
import Footer from "@/components/site/Footer";
import ScrollProgress from "@/components/site/ScrollProgress";
import Reveal from "@/components/site/Reveal";
import ProjectVisual from "@/components/site/ProjectVisual";
import { getProjectBySlug, projects } from "@/data/projects";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Project not found | Devansh Sangule" };
  return { title: `${project.title} | Devansh Sangule`, description: project.summary };
}

export default async function ProjectPage({ params }) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const idx = projects.findIndex((p) => p.slug === slug);
  const prev = projects[(idx - 1 + projects.length) % projects.length];
  const next = projects[(idx + 1) % projects.length];

  return (
    <>
      <ScrollProgress />
      <Nav />

      <main className="mx-auto max-w-6xl px-6 pt-36">
        <Link
          href="/projects"
          className="group inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-muted transition-colors hover:text-fg"
        >
          <span className="transition-transform duration-300 group-hover:-translate-x-0.5">←</span>
          All projects
        </Link>

        <header className="mt-10 grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <Reveal>
            <div className="flex flex-wrap items-center gap-2">
              {[project.category, project.status, project.year].map((m) => (
                <span
                  key={m}
                  className="rounded-full border border-[var(--line)] px-3 py-1 font-mono text-[0.6rem] uppercase tracking-[0.18em] text-muted"
                >
                  {m}
                </span>
              ))}
            </div>
            <h1 className="mt-6 font-serif text-5xl font-light leading-[0.98] tracking-tight text-fg sm:text-7xl">
              {project.title}
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
              {project.summary}
            </p>
            {project.links.length > 0 && (
              <div className="mt-8 flex flex-wrap gap-3">
                {project.links.map((link, i) => (
                  <a
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition-colors duration-300 ${
                      i === 0
                        ? "bg-fg text-[var(--bg)] hover:bg-white"
                        : "border border-[var(--line-2)] text-fg hover:bg-white/[0.04]"
                    }`}
                  >
                    {link.label}
                    <span className={i === 0 ? "" : "text-faint"}>↗</span>
                  </a>
                ))}
              </div>
            )}
          </Reveal>

          <Reveal delay={0.1} blur={false} y={34}>
            <div className="group hairline overflow-hidden rounded-2xl">
              <ProjectVisual
                project={project}
                rounded="rounded-2xl"
                className="aspect-[4/3] w-full"
                priority
              />
            </div>
          </Reveal>
        </header>

        <section className="mt-24 grid gap-12 lg:grid-cols-[1fr_300px] lg:items-start">
          <article>
            <Reveal>
              <h2 className="font-serif text-3xl font-light tracking-tight text-fg">
                What I built
              </h2>
              <p className="mt-5 text-[1.075rem] leading-[1.8] text-muted">
                {project.description}
              </p>
            </Reveal>

            <Reveal className="mt-14">
              <h2 className="font-serif text-3xl font-light tracking-tight text-fg">
                Technical highlights
              </h2>
              <ul className="mt-7 space-y-px overflow-hidden rounded-2xl">
                {project.highlights.map((h, i) => (
                  <li key={h} className="flex gap-5 bg-[var(--panel)] p-5">
                    <span className="font-mono text-xs tnum text-faint">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="text-[0.97rem] leading-relaxed text-muted">{h}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </article>

          <aside className="lg:sticky lg:top-28">
            <div className="hairline rounded-2xl bg-[var(--panel)] p-6">
              <h2 className="font-mono text-[0.6rem] uppercase tracking-[0.22em] text-faint">
                Project details
              </h2>
              <dl className="mt-5 space-y-5">
                <div>
                  <dt className="font-mono text-[0.58rem] uppercase tracking-wide text-faint">Role</dt>
                  <dd className="mt-1 text-sm text-fg">{project.role}</dd>
                </div>
                <div>
                  <dt className="font-mono text-[0.58rem] uppercase tracking-wide text-faint">Status</dt>
                  <dd className="mt-1 text-sm text-fg">{project.status}</dd>
                </div>
                <div>
                  <dt className="font-mono text-[0.58rem] uppercase tracking-wide text-faint">Year</dt>
                  <dd className="mt-1 text-sm text-fg">{project.year}</dd>
                </div>
                <div>
                  <dt className="font-mono text-[0.58rem] uppercase tracking-wide text-faint">Stack</dt>
                  <dd className="mt-2 flex flex-wrap gap-1.5">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-[var(--line)] px-2.5 py-1 font-mono text-[0.58rem] text-muted"
                      >
                        {tech}
                      </span>
                    ))}
                  </dd>
                </div>
              </dl>
            </div>
          </aside>
        </section>

        <nav className="mt-24 grid gap-4 border-t border-[var(--line)] pt-10 sm:grid-cols-2">
          <Link
            href={`/projects/${prev.slug}`}
            className="group lift hairline flex items-center gap-4 rounded-2xl bg-[var(--panel)] p-5"
          >
            <span className="font-mono text-lg text-muted transition-transform duration-300 group-hover:-translate-x-1">←</span>
            <span>
              <span className="block font-mono text-[0.56rem] uppercase tracking-widest text-faint">Previous</span>
              <span className="text-lg font-medium tracking-tight text-fg">{prev.title}</span>
            </span>
          </Link>
          <Link
            href={`/projects/${next.slug}`}
            className="group lift hairline flex items-center justify-end gap-4 rounded-2xl bg-[var(--panel)] p-5 text-right"
          >
            <span>
              <span className="block font-mono text-[0.56rem] uppercase tracking-widest text-faint">Next</span>
              <span className="text-lg font-medium tracking-tight text-fg">{next.title}</span>
            </span>
            <span className="font-mono text-lg text-muted transition-transform duration-300 group-hover:translate-x-1">→</span>
          </Link>
        </nav>
      </main>

      <Footer />
    </>
  );
}
