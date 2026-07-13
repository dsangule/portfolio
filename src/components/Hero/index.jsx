"use client";

import Link from "next/link";
import { motion } from "motion/react";
import CodeTerminal from "@/components/CodeTerminal";
import { heroTerminalLines, profileLinks } from "@/data/projects";
import Navbar from "../Navbar";

const homeFlow = [
  { label: "01 Work",       href: "#projects"   },
  { label: "02 Stack",      href: "#skills"     },
  { label: "03 About",      href: "#about"      },
  { label: "04 Background", href: "#experience" },
  { label: "05 Contact",    href: "#contact"    },
];

function Hero() {
  return (
    <section className="min-h-screen bg-black">
      <Navbar />
      <div className="mx-auto grid min-h-[calc(100vh-64px)] max-w-5xl gap-10 px-6 py-16 lg:grid-cols-[0.72fr_1.28fr] lg:items-center">
        <div>
          <motion.h1
            className="font-oswald text-5xl font-bold uppercase leading-[0.9] tracking-tight text-neutral-100 sm:text-6xl lg:text-7xl"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
          >
            Devansh Sangule
          </motion.h1>
          <motion.p
            className="mt-5 max-w-sm font-akshar text-lg leading-relaxed text-neutral-500"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.12, duration: 0.55 }}
          >
            I build software that turns signals, images, games, and web ideas into usable products.
          </motion.p>
          <motion.div
            className="mt-7 flex flex-wrap gap-3"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.22, duration: 0.55 }}
          >
            <Link
              href="#projects"
              className="border border-violet-500 bg-violet-500 px-5 py-2.5 font-mono text-xs font-semibold uppercase tracking-widest text-black transition-all duration-200 hover:bg-transparent hover:text-violet-400"
            >
              View work
            </Link>
            <Link
              href="/articles"
              className="border border-white/[0.1] px-5 py-2.5 font-mono text-xs font-semibold uppercase tracking-widest text-neutral-400 transition-all duration-200 hover:border-white/20 hover:text-neutral-100"
            >
              Read writing
            </Link>
          </motion.div>
          <div className="mt-6 flex flex-wrap gap-2">
            {profileLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noreferrer"
                className="border border-white/[0.08] px-3 py-1.5 font-mono text-xs text-neutral-500 transition-all duration-200 hover:border-white/20 hover:text-neutral-200"
              >
                {link.label}
              </Link>
            ))}
          </div>
          <div className="mt-8">
            <p className="mb-3 font-mono text-[0.6rem] uppercase tracking-[0.22em] text-neutral-700">
              Page flow
            </p>
            <div className="flex flex-wrap gap-2">
              {homeFlow.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="border border-white/[0.08] px-3 py-2 font-mono text-[0.65rem] uppercase tracking-wide text-neutral-500 transition-all duration-200 hover:border-violet-500/50 hover:text-violet-400"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
        <CodeTerminal title="devansh@work" lines={heroTerminalLines} accent="#a78bfa" />
      </div>
    </section>
  );
}

export default Hero;
