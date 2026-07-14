import Link from "next/link";
import { profileLinks } from "@/data/projects";

const NAV = [
  { label: "Work", href: "/#work" },
  { label: "Projects", href: "/projects" },
  { label: "Writing", href: "/articles" },
  { label: "Contact", href: "/#contact" },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-[var(--line)]">
      <div className="mx-auto max-w-6xl px-6 pb-8 pt-16">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <Link href="/" className="flex items-center gap-2.5">
              <span className="grid h-8 w-8 place-items-center rounded-full border border-[var(--line-2)] font-mono text-[0.62rem] text-fg">
                DS
              </span>
              <span className="text-base font-medium tracking-tight text-fg">
                Devansh Sangule
              </span>
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              AI-focused software engineer building inspectable systems across
              vision, systems, and web products. Open to challenging problems.
            </p>
            <a
              href="mailto:dsangule@gmail.com"
              className="link-underline mt-4 inline-block font-mono text-sm text-fg"
            >
              dsangule@gmail.com
            </a>
          </div>

          <div className="flex gap-14">
            <div>
              <p className="mb-4 font-mono text-[0.6rem] uppercase tracking-[0.22em] text-faint">
                Navigate
              </p>
              <ul className="space-y-2.5">
                {NAV.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="text-sm text-muted transition-colors hover:text-fg">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="mb-4 font-mono text-[0.6rem] uppercase tracking-[0.22em] text-faint">
                Elsewhere
              </p>
              <ul className="space-y-2.5">
                {profileLinks.map((l) => (
                  <li key={l.href}>
                    <a
                      href={l.href}
                      target="_blank"
                      rel="noreferrer"
                      className="group inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-fg"
                    >
                      {l.label}
                      <span className="text-faint transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
                        ↗
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-3 border-t border-[var(--line)] pt-6 text-xs text-faint sm:flex-row">
          <span>© {new Date().getFullYear()} Devansh Sangule</span>
          <span className="font-mono">B.Tech, JNU · New Delhi</span>
        </div>
      </div>

      <div
        className="pointer-events-none select-none px-6 pb-2 text-center font-serif text-[18vw] font-light leading-[0.8] tracking-tightest text-white/[0.022]"
        aria-hidden="true"
      >
        Sangule
      </div>
    </footer>
  );
}
