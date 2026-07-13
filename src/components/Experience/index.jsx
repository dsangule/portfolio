import { experiences } from "@/data/projects";
import CodeTerminal from "@/components/CodeTerminal";

function Experience() {
  return (
    <section id="experience" className="relative overflow-hidden bg-[#020617] px-[5vw] py-16 text-white sm:py-24">
      <div className="absolute inset-0 terminal-grid opacity-30" />
      <div className="relative mx-auto max-w-6xl">
        <div className="mb-10 grid gap-6 lg:grid-cols-[1fr_0.75fr] lg:items-end">
          <div>
            <p className="mb-3 font-mono text-xs font-semibold uppercase tracking-[0.28em] text-[#7dd3fc]">
              04 / Background
            </p>
            <h2 className="font-mono text-4xl font-semibold sm:text-5xl">Background</h2>
            <p className="mt-4 font-akshar text-lg leading-relaxed text-neutral-300">
              A concise snapshot of the background behind the projects: software exposure, engineering education, and research direction.
            </p>
          </div>
          <CodeTerminal
            title="background@profile"
            compact
            accent="#d8f3dc"
            lines={[
              "school = Jawaharlal Nehru University",
              "research = respiratory_signal_detection",
              "current = projects_and_writing",
              { text: "context loaded", output: true },
            ]}
          />
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {experiences.map((item) => (
            <article key={`${item.title}-${item.org}`} className="rounded-md border border-white/10 bg-[#07111f]/80 p-5">
              <p className="font-mono text-xs font-semibold uppercase tracking-wide text-[#D8F3DC]">{item.meta}</p>
              <h3 className="mt-3 font-oswald text-2xl">{item.title}</h3>
              <p className="mt-1 font-akshar text-lg text-neutral-300">{item.org}</p>
              <p className="mt-4 font-akshar leading-relaxed text-slate-400">{item.detail}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Experience;
