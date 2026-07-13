"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, useSpring } from "motion/react";

import Nav from "@/components/site/Nav";
import Footer from "@/components/site/Footer";
import Reveal from "@/components/site/Reveal";
import Magnetic from "@/components/site/Magnetic";
import ScrollProgress from "@/components/site/ScrollProgress";
import ProjectVisual from "@/components/site/ProjectVisual";

import {
  homeProjects,
  experiences,
  education,
  certifications,
  profileLinks,
  projects,
} from "@/data/projects";

const CHAPTERS = [
  { id: "intro", label: "Introduction" },
  { id: "ethos", label: "Ethos" },
  { id: "work", label: "Selected work" },
  { id: "capabilities", label: "Capabilities" },
  { id: "background", label: "Background" },
  { id: "contact", label: "Contact" },
];

/* ───────────────────────── Chapter rail ───────────────────────── */

function ChapterRail() {
  const [active, setActive] = useState("intro");

  useEffect(() => {
    const els = CHAPTERS.map((c) => document.getElementById(c.id)).filter(Boolean);
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-48% 0px -48% 0px", threshold: 0 }
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  return (
    <nav className="fixed left-8 top-1/2 z-40 hidden -translate-y-1/2 xl:block">
      <ul className="space-y-4">
        {CHAPTERS.map((c, i) => {
          const on = active === c.id;
          return (
            <li key={c.id}>
              <a href={`#${c.id}`} className="group flex items-center gap-3">
                <span
                  className={`h-px transition-all duration-500 ease-out-expo ${
                    on ? "w-8 bg-[var(--accent)]" : "w-4 bg-[var(--line-2)] group-hover:w-6"
                  }`}
                />
                <span
                  className={`font-mono text-[0.62rem] uppercase tracking-[0.18em] transition-colors duration-300 ${
                    on ? "text-fg" : "text-faint group-hover:text-muted"
                  }`}
                >
                  <span className="tnum mr-2 opacity-50">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {c.label}
                </span>
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

/* ───────────────────────── Hero (pinned) ───────────────────────── */

function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "-22%"]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.9]);
  const fade = useTransform(scrollYProgress, [0, 0.5, 1], [1, 1, 0]);
  const blur = useTransform(scrollYProgress, [0, 1], ["blur(0px)", "blur(6px)"]);
  const lineW = useTransform(scrollYProgress, [0, 0.6], ["0%", "100%"]);

  return (
    <section id="intro" ref={ref} className="relative h-[200vh]">
      <div className="sticky top-0 flex h-screen items-center overflow-hidden">
        <motion.div
          style={{ y, scale, opacity: fade, filter: blur }}
          className="mx-auto w-full max-w-6xl px-6"
        >
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.1 }}
            className="flex items-center gap-3 text-muted"
          >
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full rounded-full bg-[var(--accent)] [animation:pulse-soft_2.4s_ease-in-out_infinite]" />
            </span>
            <span className="font-mono text-[0.66rem] uppercase tracking-[0.3em]">
              Available for engineering roles &amp; collaborations
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="mt-7 font-serif font-light leading-[0.92] tracking-tighter2 text-fg"
            style={{ fontSize: "clamp(3.2rem, 11vw, 9.5rem)" }}
          >
            <span className="block overflow-hidden">
              <motion.span
                className="block"
                initial={{ y: "110%" }}
                animate={{ y: 0 }}
                transition={{ duration: 1, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
              >
                Devansh
              </motion.span>
            </span>
            <span className="block overflow-hidden">
              <motion.span
                className="block italic text-muted"
                initial={{ y: "110%" }}
                animate={{ y: 0 }}
                transition={{ duration: 1, delay: 0.37, ease: [0.16, 1, 0.3, 1] }}
              >
                Sangule
              </motion.span>
            </span>
          </motion.h1>

          <motion.div style={{ width: lineW }} className="mt-9 h-px bg-[var(--line-2)]" />

          <div className="mt-8 flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.5 }}
              className="max-w-md text-pretty text-base leading-relaxed text-muted sm:text-lg"
            >
              Electronics &amp; communication engineer working across applied ML,
              computer vision, signal processing, systems and games — turning
              hard signals into software you can open and run.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.62 }}
              className="flex shrink-0 gap-3"
            >
              <Magnetic>
                <Link
                  href="#work"
                  className="group inline-flex items-center gap-2 rounded-full bg-fg px-6 py-3 text-sm font-medium text-[var(--bg)] transition-colors duration-300 hover:bg-white"
                >
                  Selected work
                  <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                </Link>
              </Magnetic>
              <Magnetic>
                <Link
                  href="/articles"
                  className="inline-flex items-center rounded-full border border-[var(--line-2)] px-6 py-3 text-sm font-medium text-fg transition-colors duration-300 hover:bg-white/[0.04]"
                >
                  Writing
                </Link>
              </Magnetic>
            </motion.div>
          </div>
        </motion.div>

        <motion.div
          style={{ opacity: fade }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
        >
          <span className="font-mono text-[0.6rem] uppercase tracking-[0.3em] text-faint">
            Scroll
          </span>
          <span className="mx-auto mt-3 block h-8 w-px overflow-hidden bg-[var(--line)]">
            <span className="block h-3 w-px bg-[var(--accent)] [animation:scroll-hint_2s_ease-in-out_infinite]" />
          </span>
        </motion.div>
      </div>
    </section>
  );
}

/* ───────────────────────── Ethos (pinned word reveal) ───────────────────────── */

const ETHOS =
  "I prototype fast, measure honestly, and ship work you can open, run, and inspect — from a 238-feature respiratory classifier to a networked FPS to a custom game engine.";

function EthosWord({ word, progress, range }) {
  const opacity = useTransform(progress, range, [0.14, 1]);
  return (
    <motion.span style={{ opacity }} className="mr-[0.28em] inline-block">
      {word}
    </motion.span>
  );
}

function Ethos() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.85", "end 0.55"],
  });
  const words = ETHOS.split(" ");

  return (
    <section id="ethos" ref={ref} className="relative h-[170vh]">
      <div className="sticky top-0 flex h-screen items-center">
        <div className="mx-auto w-full max-w-5xl px-6">
          <p className="mb-10 font-mono text-[0.66rem] uppercase tracking-[0.3em] text-faint">
            <span className="text-[var(--accent)]">02</span> — Ethos
          </p>
          <p className="font-serif text-[8.5vw] font-light leading-[1.15] tracking-tight text-fg sm:text-[3.6rem] sm:leading-[1.25]">
            {words.map((w, i) => {
              const start = i / words.length;
              const end = start + 1 / words.length;
              return (
                <EthosWord
                  key={i}
                  word={w}
                  progress={scrollYProgress}
                  range={[start, Math.min(end + 0.08, 1)]}
                />
              );
            })}
          </p>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── Selected work (pinned horizontal) ───────────────────────── */

function WorkPanel({ project, index, total }) {
  return (
    <article className="flex h-screen w-screen shrink-0 items-center">
      <div className="mx-auto grid w-full max-w-6xl items-center gap-8 px-6 lg:grid-cols-2 lg:gap-16">
        <div className="order-2 lg:order-1">
          <div className="flex items-center gap-4 text-muted">
            <span className="font-serif text-2xl font-light tnum text-fg/40">
              {String(index + 1).padStart(2, "0")}
            </span>
            <span className="h-px w-8 bg-[var(--line-2)]" />
            <span className="font-mono text-[0.62rem] uppercase tracking-[0.2em]">
              {project.category}
            </span>
          </div>
          <h3 className="mt-5 font-serif text-4xl font-light leading-[0.98] tracking-tight text-fg sm:text-6xl">
            {project.title}
          </h3>
          <p className="mt-5 max-w-md text-[0.98rem] leading-relaxed text-muted">
            {project.summary}
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            {project.stack.slice(0, 5).map((s) => (
              <span
                key={s}
                className="rounded-full border border-[var(--line)] px-3 py-1 font-mono text-[0.62rem] uppercase tracking-wide text-muted"
              >
                {s}
              </span>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-5">
            <Link
              href={`/projects/${project.slug}`}
              className="group inline-flex items-center gap-2 text-sm font-medium text-fg"
            >
              <span className="link-underline pb-0.5">Read the case study</span>
              <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
            </Link>
            {project.links?.[0] && (
              <a
                href={project.links[0].href}
                target="_blank"
                rel="noreferrer"
                className="font-mono text-[0.7rem] uppercase tracking-widest text-faint transition-colors hover:text-muted"
              >
                {project.links[0].label} ↗
              </a>
            )}
          </div>
        </div>

        <div className="group order-1 lg:order-2">
          <div className="hairline overflow-hidden rounded-2xl">
            <ProjectVisual
              project={project}
              rounded="rounded-2xl"
              className="aspect-[4/3] w-full"
              priority={index === 0}
            />
          </div>
        </div>
      </div>
    </article>
  );
}

function SelectedWork() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });
  const n = homeProjects.length;
  const x = useTransform(scrollYProgress, [0, 1], ["0%", `-${((n - 1) / n) * 100}%`]);

  return (
    <section id="work" ref={ref} style={{ height: `${n * 100}vh` }} className="relative">
      <div className="sticky top-0 h-screen overflow-hidden">
        {/* header overlay */}
        <div className="pointer-events-none absolute left-0 right-0 top-0 z-10 mx-auto flex max-w-6xl items-center justify-between px-6 pt-28">
          <p className="font-mono text-[0.66rem] uppercase tracking-[0.3em] text-faint">
            <span className="text-[var(--accent)]">03</span> — Selected work
          </p>
          <Link
            href="/projects"
            className="pointer-events-auto font-mono text-[0.66rem] uppercase tracking-[0.2em] text-muted transition-colors hover:text-fg"
          >
            All {projects.length} →
          </Link>
        </div>

        <motion.div style={{ x }} className="flex h-full">
          {homeProjects.map((p, i) => (
            <WorkPanel key={p.slug} project={p} index={i} total={n} />
          ))}
        </motion.div>

        {/* horizontal progress */}
        <div className="absolute bottom-10 left-1/2 h-px w-40 -translate-x-1/2 overflow-hidden bg-[var(--line)]">
          <motion.div
            style={{ scaleX: scrollYProgress }}
            className="h-full w-full origin-left bg-[var(--accent)]"
          />
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── Capabilities ───────────────────────── */

const CAPABILITIES = [
  {
    title: "Applied ML & signal processing",
    blurb: "Feature engineering, gradient boosting, and Bayesian tuning on real signal data — HPSS branches, 238 features, balanced classes.",
    tags: ["Python", "XGBoost", "LightGBM", "HPSS", "Wavelets", "PyTorch"],
  },
  {
    title: "Computer vision",
    blurb: "Turning camera frames and pixels into interactive, usable tools — editors, gaze and gesture control, classification.",
    tags: ["OpenCV", "PyQt6", "NumPy", "ViT", "EfficientNet"],
  },
  {
    title: "Web & product engineering",
    blurb: "Full-stack products from upload to search to recommendation, with clean separation of model and product layers.",
    tags: ["Next.js", "React", "TypeScript", "Flask", "Firebase", "Meilisearch"],
  },
  {
    title: "Systems & game development",
    blurb: "Below the framework line — rendering loops, ECS, multiplayer networking, build tooling and shipped game-jam builds.",
    tags: ["C / C++", "OpenGL", "Unity", "Photon", "Godot", "Go", "Redis"],
  },
];

function Capabilities() {
  return (
    <section id="capabilities" className="scroll-mt-24 py-28 sm:py-40">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <p className="mb-5 font-mono text-[0.66rem] uppercase tracking-[0.3em] text-faint">
            <span className="text-[var(--accent)]">04</span> — Capabilities
          </p>
          <h2 className="font-serif text-4xl font-light leading-tight tracking-tight text-fg sm:text-5xl">
            One toolkit,
            <br />
            <span className="italic text-muted">five problem spaces.</span>
          </h2>
        </div>

        <div>
          {CAPABILITIES.map((cap, i) => (
            <Reveal
              key={cap.title}
              y={26}
              className="border-t border-[var(--line)] py-9 first:border-t-0 first:pt-0"
            >
              <div className="flex items-baseline gap-5">
                <span className="font-mono text-xs tnum text-faint">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="text-xl font-medium tracking-tight text-fg">
                    {cap.title}
                  </h3>
                  <p className="mt-3 max-w-xl text-[0.98rem] leading-relaxed text-muted">
                    {cap.blurb}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {cap.tags.map((t) => (
                      <span
                        key={t}
                        className="rounded-full border border-[var(--line)] px-2.5 py-1 font-mono text-[0.6rem] uppercase tracking-wide text-muted"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── Background (drawing timeline) ───────────────────────── */

function TimelineRow({ item }) {
  return (
    <Reveal y={22} className="relative grid gap-2 pb-12 pl-10 sm:grid-cols-[auto_1fr] sm:gap-8 sm:pl-12">
      <span className="absolute left-[7px] top-1.5 z-10 h-2.5 w-2.5 rounded-full border border-[var(--accent)] bg-[var(--bg)]" />
      <p className="font-mono text-[0.62rem] uppercase tracking-[0.18em] text-faint sm:w-40 sm:text-right">
        {item.meta}
      </p>
      <div>
        <h4 className="text-lg font-medium tracking-tight text-fg">{item.title}</h4>
        <p className="text-sm font-medium text-muted">{item.org}</p>
        <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted">{item.detail}</p>
      </div>
    </Reveal>
  );
}

function BackgroundSection() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.7", "end 0.85"],
  });
  const scaleY = useSpring(scrollYProgress, { stiffness: 90, damping: 28 });
  const rows = [...experiences, ...education];

  return (
    <section id="background" className="scroll-mt-24 py-28 sm:py-36">
      <div className="mx-auto max-w-6xl px-6">
        <p className="mb-5 font-mono text-[0.66rem] uppercase tracking-[0.3em] text-faint">
          <span className="text-[var(--accent)]">05</span> — Background
        </p>
        <h2 className="mb-16 font-serif text-4xl font-light tracking-tight text-fg sm:text-5xl">
          Experience &amp; education
        </h2>

        <div ref={ref} className="relative">
          <div className="absolute bottom-0 left-[12px] top-2 w-px bg-[var(--line)]" />
          <motion.div
            style={{ scaleY }}
            className="absolute bottom-0 left-[12px] top-2 w-px origin-top bg-[var(--accent)]/60"
          />
          {rows.map((item, i) => (
            <TimelineRow key={item.title + i} item={item} />
          ))}
        </div>

        <Reveal y={20} className="mt-10">
          <p className="mb-4 font-mono text-[0.62rem] uppercase tracking-[0.2em] text-faint">
            Courses &amp; certifications
          </p>
          <div className="flex flex-wrap gap-2">
            {certifications.map((c) => (
              <span
                key={c.title}
                className="rounded-full border border-[var(--line)] px-3.5 py-1.5 text-xs text-muted"
              >
                {c.title}
                <span className="ml-2 font-mono text-faint">{c.year}</span>
              </span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ───────────────────────── Contact ───────────────────────── */

function Contact() {
  return (
    <section id="contact" className="scroll-mt-24 py-28 sm:py-44">
      <div className="mx-auto max-w-5xl px-6">
        <p className="mb-7 font-mono text-[0.66rem] uppercase tracking-[0.3em] text-faint">
          <span className="text-[var(--accent)]">06</span> — Contact
        </p>
        <Reveal>
          <h2 className="max-w-4xl text-balance font-serif text-5xl font-light leading-[1.02] tracking-tight text-fg sm:text-7xl">
            Let&apos;s build something{" "}
            <span className="italic text-muted">worth inspecting.</span>
          </h2>
        </Reveal>
        <Reveal delay={0.1} className="mt-8 max-w-xl text-lg leading-relaxed text-muted">
          Open to roles and collaborations across applied ML, vision, systems
          and product engineering. The fastest way to reach me:
        </Reveal>

        <Reveal delay={0.15} className="mt-10">
          <Magnetic>
            <a
              href="mailto:dsangule@gmail.com"
              className="group inline-flex items-center gap-3 font-serif text-3xl font-light tracking-tight text-fg sm:text-5xl"
            >
              <span className="link-underline pb-1">dsangule@gmail.com</span>
              <span className="text-2xl text-faint transition-transform duration-300 group-hover:translate-x-1 group-hover:text-fg">
                ↗
              </span>
            </a>
          </Magnetic>
        </Reveal>

        <Reveal delay={0.2} className="mt-12 flex flex-wrap gap-x-10 gap-y-3 border-t border-[var(--line)] pt-8">
          {profileLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-2 font-mono text-[0.72rem] uppercase tracking-[0.18em] text-muted transition-colors hover:text-fg"
            >
              {l.label}
              <span className="text-faint transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
                ↗
              </span>
            </a>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

/* ───────────────────────── Root ───────────────────────── */

export default function Home() {
  return (
    <>
      <ScrollProgress />
      <Nav />
      <ChapterRail />
      <main>
        <Hero />
        <Ethos />
        <SelectedWork />
        <Capabilities />
        <BackgroundSection />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
