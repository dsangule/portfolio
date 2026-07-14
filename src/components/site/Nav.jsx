"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

const LINKS = [
  { label: "Work", href: "/#work" },
  { label: "Projects", href: "/projects" },
  { label: "Writing", href: "/articles" },
  { label: "Contact", href: "/#contact" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-4">
      <motion.nav
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className={`flex w-full max-w-6xl items-center gap-4 rounded-full py-2.5 pl-5 pr-2.5 transition-all duration-500 ${
          scrolled ? "panel" : "border border-transparent"
        }`}
      >
        <Link href="/" className="flex items-center gap-2.5" onClick={() => setOpen(false)}>
          <span className="grid h-7 w-7 place-items-center rounded-full border border-[var(--line-2)] font-mono text-[0.62rem] font-medium tracking-tight text-fg">
            DS
          </span>
          <span className="hidden text-sm font-medium tracking-tight text-fg sm:block">
            Devansh Sangule
          </span>
        </Link>

        <div className="ml-auto hidden items-center gap-1 md:flex">
          {LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="rounded-full px-3.5 py-2 text-[0.82rem] text-muted transition-colors duration-200 hover:text-fg"
            >
              {l.label}
            </Link>
          ))}
          <Link
            href="https://in.linkedin.com/in/dsangule"
            className="ml-1 rounded-full border border-[var(--line-2)] px-4 py-2 text-[0.82rem] font-medium text-fg transition-colors duration-300 hover:bg-fg hover:text-[var(--bg)]"
            target="_blank"
            rel="noreferrer"
          >
            Get in touch
          </Link>
        </div>

        <button
          onClick={() => setOpen((o) => !o)}
          aria-label="Toggle menu"
          aria-expanded={open}
          className="ml-auto grid h-9 w-9 place-items-center rounded-full text-fg transition-colors hover:bg-white/[0.05] md:hidden"
        >
          <div className="relative h-3.5 w-5">
            <span className={`absolute left-0 h-px w-5 bg-current transition-all duration-300 ${open ? "top-1.5 rotate-45" : "top-0"}`} />
            <span className={`absolute left-0 top-1.5 h-px w-5 bg-current transition-all duration-200 ${open ? "opacity-0" : "opacity-100"}`} />
            <span className={`absolute left-0 h-px w-5 bg-current transition-all duration-300 ${open ? "top-1.5 -rotate-45" : "top-3"}`} />
          </div>
        </button>
      </motion.nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
            className="panel absolute top-[4.75rem] mx-4 w-[calc(100%-2rem)] max-w-6xl overflow-hidden rounded-3xl p-2 md:hidden"
          >
            {LINKS.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="flex items-center justify-between rounded-2xl px-4 py-3.5 text-base text-fg transition-colors hover:bg-white/[0.05]"
              >
                {l.label}
                <span className="text-faint">→</span>
              </Link>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
