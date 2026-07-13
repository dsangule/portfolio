import Link from "next/link";
import CodeTerminal from "@/components/CodeTerminal";
import { contactTerminalLines, profileLinks } from "@/data/projects";

function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden bg-[#07111f] px-[5vw] py-16 text-white sm:py-24">
      <div className="absolute inset-0 terminal-grid opacity-35" />
      <div className="relative mx-auto max-w-6xl">
        <div className="grid gap-8 rounded-md border border-white/10 bg-[#020617]/85 p-6 shadow-sm sm:p-8 lg:grid-cols-[1fr_1.1fr] lg:items-center">
          <div>
            <p className="mb-3 font-mono text-xs font-semibold uppercase tracking-[0.28em] text-[#7dd3fc]">
              05 / Contact
            </p>
            <h2 className="font-mono text-4xl font-semibold text-white sm:text-5xl">Contact</h2>
            <p className="mt-4 font-akshar text-lg leading-relaxed text-slate-300">
              LinkedIn and GitHub are the best places to reach me and inspect the work.
            </p>
          </div>
          <div className="grid gap-4">
            <CodeTerminal title="contact@public" lines={contactTerminalLines} accent="#7dd3fc" compact />
            <div className="flex flex-wrap gap-3 lg:justify-end">
              {profileLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-none border border-white/10 bg-white/5 px-4 py-3 font-mono text-xs font-semibold text-slate-100 hover:border-[#D8F3DC] hover:text-[#D8F3DC]"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
