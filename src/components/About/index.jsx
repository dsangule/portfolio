import Link from "next/link";
import CodeTerminal from "@/components/CodeTerminal";
import { aboutTerminalLines, profileLinks } from "@/data/projects";

function About() {
  const focusItems = [
    "Applied ML pipelines",
    "Computer vision interfaces",
    "Signal-processing research",
    "Recommendation systems",
    "Full-stack products",
    "Production-minded delivery",
  ];

  return (
    <section id="about" className="relative overflow-hidden bg-[#020617] px-[5vw] py-16 text-white sm:py-24">
      <div className="absolute inset-0 terminal-grid opacity-40" />
      <div className="relative mx-auto grid max-w-6xl gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
        <div>
          <p className="mb-3 font-mono text-xs font-semibold uppercase tracking-[0.28em] text-[#7dd3fc]">
            03 / About
          </p>
          <h2 className="font-mono text-4xl font-semibold text-white sm:text-5xl">How I work</h2>
          <p className="mt-4 font-akshar text-xl leading-relaxed text-slate-300">
            I like projects where the technical layer becomes something people can use.
          </p>
        </div>
        <div className="grid gap-6 font-akshar text-lg leading-relaxed text-slate-300">
          <div className="rounded-md border border-white/10 bg-[#08111f]/80 p-6">
            <p>
              The projects here cover respiratory audio classification, OpenCV image tooling, vision-based input systems, recommendation-product architecture, games, and web interfaces.
            </p>
            <p className="mt-4">
              The through-line is practical: understand the data or system, build the core logic, then wrap it in an interface people can inspect, test, and use.
            </p>
          </div>
          <CodeTerminal
            title="pipeline@devansh"
            lines={aboutTerminalLines}
            accent="#a7f3d0"
          />
          <div className="flex flex-wrap gap-2">
            {focusItems.map((item) => (
              <span key={item} className="rounded-none border border-[#7dd3fc]/30 bg-[#7dd3fc]/10 px-3 py-2 font-mono text-xs font-semibold text-[#d8f3dc]">
                {item}
              </span>
            ))}
          </div>
          <div className="flex flex-wrap gap-3">
            {profileLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noreferrer"
                className="rounded-none border border-white/10 bg-white/5 px-4 py-2 font-mono text-xs font-semibold text-slate-200 hover:border-[#D8F3DC] hover:text-[#D8F3DC]"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
