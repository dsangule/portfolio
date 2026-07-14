"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import CodeTerminal from "@/components/CodeTerminal";
import Navbar from "@/components/Navbar";
import {
  certifications,
  education,
  experiences,
  homeProjects,
  profileLinks,
} from "@/data/projects";

/* ─── Shared ───────────────────────────────────────────── */

function SectionLabel({ number, label }) {
  return (
    <p className="mb-10 font-mono text-[0.6rem] uppercase tracking-[0.25em] text-neutral-700">
      <span className="text-violet-500">{number}</span>
      {" / "}
      {label}
    </p>
  );
}

/* ─── Experience entry (expandable) ───────────────────── */

function ExperienceEntry({ item }) {
  const [open, setOpen] = useState(false);
  return (
    <div
      className="cursor-pointer select-none border-t border-white/[0.06] py-4"
      onClick={() => setOpen((o) => !o)}
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="font-mono text-sm text-neutral-200">{item.title}</p>
          <p className="mt-0.5 font-mono text-[0.58rem] uppercase tracking-[0.2em] text-neutral-600">
            {item.org}
          </p>
        </div>
        <div className="flex shrink-0 items-center gap-3">
          <span className="font-mono text-[0.58rem] text-neutral-700">{item.meta}</span>
          <span className="font-mono text-sm leading-none text-neutral-800 transition-colors duration-150">
            {open ? "−" : "+"}
          </span>
        </div>
      </div>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="detail"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <p className="mt-3 pb-0.5 font-akshar text-sm leading-relaxed text-neutral-500">
              {item.detail}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ─── Project preview (terminal or image) ─────────────── */

function ProjectPreview({ project, compact = false }) {
  if (project.image) {
    return (
      <div className="overflow-hidden border border-white/[0.07]">
        <Image
          src={project.image}
          alt={`${project.title} screenshot`}
          height={620}
          width={980}
          priority={!compact}
          sizes={compact ? "(min-width: 1024px) 30vw, 90vw" : "(min-width: 1024px) 46vw, 90vw"}
          className={`aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-[1.01] ${
            compact ? "max-h-48" : "max-h-[22rem]"
          }`}
        />
      </div>
    );
  }

  return (
    <CodeTerminal
      title={`${project.shortCode ?? "project"}@work`}
      lines={(
        project.terminalLines ?? [
          `inspect ${project.slug}`,
          `stack ${project.stack.slice(0, 2).join(" + ")}`,
          { text: `${project.shortCode ?? project.slug} loaded`, output: true },
        ]
      ).slice(0, compact ? 3 : 4)}
      loopLines={project.terminalLoopLines ?? project.stack.slice(0, 4)}
      accent={project.accent ?? "#a78bfa"}
      compact
    />
  );
}

/* ─── Featured project card ────────────────────────────── */

function FeaturedCard({ project }) {
  return (
    <motion.article
      className="group overflow-hidden border border-white/[0.07] bg-neutral-900 p-6 transition-colors duration-200 hover:border-white/[0.13] sm:p-8"
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45 }}
    >
      <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
        <div>
          <div className="mb-5 flex items-center gap-3">
            <span
              className="font-mono text-[0.56rem] uppercase tracking-[0.22em]"
              style={{ color: project.accent ?? "#a78bfa" }}
            >
              {project.category}
            </span>
            <span className="flex-1 border-t border-white/[0.07]" />
            <span className="font-mono text-[0.56rem] text-neutral-700">{project.year}</span>
          </div>
          <h3 className="font-oswald text-4xl font-bold uppercase leading-[0.95] tracking-tight text-neutral-100 sm:text-5xl">
            {project.title}
          </h3>
          <p className="mt-4 font-akshar text-base leading-relaxed text-neutral-400">
            {project.summary}
          </p>
          <div className="mt-4 flex flex-wrap gap-1.5">
            {project.stack.slice(0, 5).map((item) => (
              <span
                key={item}
                className="border border-white/[0.07] px-2.5 py-1 font-mono text-[0.55rem] uppercase tracking-wide text-neutral-600"
              >
                {item}
              </span>
            ))}
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href={`/projects/${project.slug}`}
              className="border border-violet-500 bg-violet-500 px-4 py-2 font-mono text-xs font-semibold uppercase tracking-widest text-black transition-all duration-200 hover:bg-transparent hover:text-violet-400"
            >
              Case study
            </Link>
            {project.links?.[0] && (
              <Link
                href={project.links[0].href}
                target="_blank"
                rel="noreferrer"
                className="border border-white/[0.1] px-4 py-2 font-mono text-xs font-semibold uppercase tracking-widest text-neutral-400 transition-all duration-200 hover:border-white/20 hover:text-neutral-100"
              >
                {project.links[0].label}
              </Link>
            )}
          </div>
        </div>
        <ProjectPreview project={project} />
      </div>
    </motion.article>
  );
}

/* ─── Compact project card ─────────────────────────────── */

function CompactCard({ project, index }) {
  return (
    <motion.article
      className="group flex flex-col overflow-hidden border border-white/[0.07] bg-neutral-900 p-5 transition-colors duration-200 hover:border-white/[0.13]"
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ delay: index * 0.06, duration: 0.4 }}
    >
      <div className="mb-3 flex items-center justify-between">
        <span
          className="font-mono text-[0.55rem] uppercase tracking-[0.2em]"
          style={{ color: project.accent ?? "#a78bfa" }}
        >
          {project.category}
        </span>
        <span className="font-mono text-[0.55rem] text-neutral-800">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>
      <ProjectPreview project={project} compact />
      <h3 className="mt-4 font-oswald text-2xl font-bold uppercase leading-tight tracking-tight text-neutral-100">
        {project.title}
      </h3>
      <p className="mt-2 flex-1 font-akshar text-sm leading-relaxed text-neutral-500">
        {project.summary}
      </p>
      <div className="mt-4 flex flex-wrap gap-1.5">
        {project.stack.slice(0, 3).map((item) => (
          <span
            key={item}
            className="border border-white/[0.07] px-2 py-1 font-mono text-[0.52rem] uppercase tracking-wide text-neutral-600"
          >
            {item}
          </span>
        ))}
      </div>
      <div className="mt-5 border-t border-white/[0.06] pt-4">
        <Link
          href={`/projects/${project.slug}`}
          className="font-mono text-[0.58rem] uppercase tracking-widest text-neutral-700 transition-colors duration-200 hover:text-neutral-100"
        >
          View details →
        </Link>
      </div>
    </motion.article>
  );
}

/* ─── Sections ─────────────────────────────────────────── */

function IntroSection() {
  return (
    <section data-story-section="intro" className="min-h-screen bg-black">
      <Navbar />
      <div className="mx-auto flex min-h-[calc(100vh-64px)] max-w-5xl flex-col justify-center px-6 py-20">
        <motion.p
          className="mb-5 font-mono text-xs uppercase tracking-[0.3em] text-neutral-700"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7 }}
        >
          AI Engineering · Full-stack · Systems
        </motion.p>

        <motion.h1
          className="font-oswald font-bold uppercase leading-[0.9] tracking-tight text-neutral-100"
          style={{ fontSize: "clamp(3.5rem, 10vw, 7.5rem)" }}
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.08, duration: 0.6 }}
        >
          Devansh
          <br />
          Sangule
        </motion.h1>

        <motion.div
          className="mt-6 h-px w-12 bg-violet-500"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          style={{ transformOrigin: "0%" }}
          transition={{ delay: 0.3, duration: 0.5 }}
        />

        <motion.p
          className="mt-6 max-w-sm font-akshar text-lg leading-relaxed text-neutral-500"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.55 }}
        >
          I build software systems that turn signals, images, games, and web ideas
          into shipped AI-enabled products with practical deployment and testable outputs.
        </motion.p>

        <motion.div
          className="mt-8 flex flex-wrap gap-3"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.45 }}
        >
          <Link
            href="#projects"
            className="border border-violet-500 bg-violet-500 px-5 py-2.5 font-mono text-xs font-semibold uppercase tracking-widest text-black transition-all duration-200 hover:bg-transparent hover:text-violet-400"
          >
            View Work
          </Link>
          <Link
            href="/articles"
            className="border border-white/[0.1] px-5 py-2.5 font-mono text-xs font-semibold uppercase tracking-widest text-neutral-400 transition-all duration-200 hover:border-white/20 hover:text-neutral-100"
          >
            Writing
          </Link>
        </motion.div>

        <motion.p
          className="mt-10 font-mono text-[0.6rem] uppercase tracking-[0.2em] text-neutral-800"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.5 }}
        >
          B.Tech · Electronics and Communication Engineering · JNU
        </motion.p>
      </div>
    </section>
  );
}

function SelectedWorkSection() {
  const [featuredProject, ...supportingProjects] = homeProjects;

  return (
    <section
      id="projects"
      data-story-section="work"
      className="border-t border-white/[0.06] bg-neutral-950 px-6 py-20"
    >
      <div className="mx-auto max-w-5xl">
        <div className="mb-10 flex items-start justify-between">
          <SectionLabel number="02" label="Work" />
          <Link
            href="/projects"
            className="font-mono text-xs uppercase tracking-widest text-neutral-700 transition-colors duration-200 hover:text-violet-400"
          >
            All projects →
          </Link>
        </div>
        {featuredProject ? <FeaturedCard project={featuredProject} /> : null}
        <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {supportingProjects.map((project, index) => (
            <CompactCard key={project.slug} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

function SkillsSection() {
  const groups = [
    ["Vision",    "OpenCV · PyQt6 · NumPy · HPSS"],
    ["Products",  "Next.js · React · Flask · Firebase"],
    ["Data",      "Python · XGBoost · LightGBM · Pandas"],
    ["Systems",   "C++ · OpenGL · Unity · Go · Redis"],
  ];

  return (
    <section
      id="skills"
      data-story-section="stack"
      className="border-t border-white/[0.06] bg-black px-6 py-20"
    >
      <div className="mx-auto max-w-5xl">
        <SectionLabel number="03" label="Skills" />
        <div>
          {groups.map(([label, items], index) => (
            <motion.div
              key={label}
              className="flex items-baseline gap-8 border-t border-white/[0.06] py-5 sm:gap-16"
              initial={{ opacity: 0, x: -12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ delay: index * 0.07, duration: 0.35 }}
            >
              <span className="w-20 shrink-0 font-mono text-xs uppercase tracking-widest text-violet-500">
                {label}
              </span>
              <span className="font-akshar text-sm text-neutral-500">{items}</span>
            </motion.div>
          ))}
          <div className="border-t border-white/[0.06]" />
        </div>
      </div>
    </section>
  );
}

function BackgroundSection() {
  const [certsOpen, setCertsOpen] = useState(false);

  return (
    <section
      id="experience"
      data-story-section="background"
      className="border-t border-white/[0.06] bg-neutral-950 px-6 py-20"
    >
      <div className="mx-auto max-w-5xl">
        <SectionLabel number="04" label="Background" />
        <div className="grid gap-12 lg:grid-cols-2 lg:items-start">

          <div>
            <p className="mb-1 font-mono text-[0.58rem] uppercase tracking-[0.22em] text-neutral-600">
              Experience
            </p>
            <div>
              {experiences.map((item, i) => (
                <ExperienceEntry key={i} item={item} />
              ))}
            </div>

            <div className="mt-8 border-t border-white/[0.06] pt-5">
              <button
                onClick={() => setCertsOpen((o) => !o)}
                className="flex w-full items-center justify-between font-mono text-[0.58rem] uppercase tracking-[0.22em] text-neutral-600 transition-colors duration-150 hover:text-neutral-200"
              >
                <span>Courses &amp; Certifications ({certifications.length})</span>
                <span className="text-base leading-none">{certsOpen ? "−" : "+"}</span>
              </button>
              <AnimatePresence initial={false}>
                {certsOpen && (
                  <motion.div
                    key="certs"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25, ease: "easeInOut" }}
                    className="overflow-hidden"
                  >
                    <div className="mt-3">
                      {certifications.map((cert, i) => (
                        <motion.div
                          key={cert.title}
                          className="flex items-center justify-between border-t border-white/[0.04] py-2.5"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ delay: i * 0.025, duration: 0.2 }}
                        >
                          <p className="font-akshar text-sm text-neutral-500">{cert.title}</p>
                          <p className="ml-4 shrink-0 font-mono text-[0.55rem] text-neutral-800">
                            {cert.year}
                          </p>
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          <div>
            <p className="mb-1 font-mono text-[0.58rem] uppercase tracking-[0.22em] text-neutral-600">
              Education
            </p>
            <div>
              {education.map((item, i) => (
                <ExperienceEntry key={i} item={item} />
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

function ContactSection() {
  return (
    <section
      id="contact"
      data-story-section="contact"
      className="border-t border-white/[0.06] bg-black px-6 py-20"
    >
      <div className="mx-auto max-w-5xl">
        <SectionLabel number="05" label="Contact" />
        <div className="grid gap-12 lg:grid-cols-2 lg:items-start">

          <div>
            <motion.h2
              className="font-oswald text-4xl font-bold uppercase leading-[0.95] tracking-tight text-neutral-100 sm:text-5xl"
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.4 }}
            >
              Get in touch.
            </motion.h2>
            <p className="mt-4 max-w-xs font-akshar text-base leading-relaxed text-neutral-500">
              LinkedIn and GitHub are the best places to reach me.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              {profileLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  className="border border-white/[0.1] px-4 py-2 font-mono text-xs uppercase tracking-widest text-neutral-400 transition-all duration-200 hover:border-white/20 hover:text-neutral-100"
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="/articles"
                className="border border-violet-500 bg-violet-500 px-4 py-2 font-mono text-xs uppercase tracking-widest text-black transition-all duration-200 hover:bg-transparent hover:text-violet-400"
              >
                Writing
              </Link>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ delay: 0.1, duration: 0.4 }}
          >
            {profileLinks.map((link, i) => (
              <Link
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center gap-4 border-t border-white/[0.06] py-4 font-mono text-sm text-neutral-500 transition-colors duration-200 hover:text-neutral-100"
              >
                <span className="text-[0.56rem] text-neutral-800">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="flex-1">{link.label}</span>
                <span className="text-[0.56rem] text-neutral-800 transition-colors duration-200 group-hover:text-violet-400">
                  ↗
                </span>
              </Link>
            ))}
            <div className="border-t border-white/[0.06]" />
          </motion.div>

        </div>
      </div>
    </section>
  );
}

/* ─── Root ──────────────────────────────────────────────── */

function ScrollNarrative() {
  return (
    <main>
      <IntroSection />
      <SelectedWorkSection />
      <SkillsSection />
      <BackgroundSection />
      <ContactSection />
    </main>
  );
}

export default ScrollNarrative;
