"use client";

import { motion } from "motion/react";

const skillBranches = [
  {
    title: "Web + Product",
    accent: "#7dd3fc",
    line: [50, 50, 19, 18],
    position: "left-0 top-6",
    skills: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Responsive UI",
    ],
  },
  {
    title: "Backend + Data",
    accent: "#a7f3d0",
    line: [50, 50, 81, 18],
    position: "right-0 top-6",
    skills: [
      "Python",
      "Flask",
      "Node.js",
      "Firebase",
      "MySQL",
    ],
  },
  {
    title: "Models + Signals",
    accent: "#facc15",
    line: [50, 50, 19, 45],
    position: "left-0 top-[34%]",
    skills: [
      "XGBoost",
      "LightGBM",
      "HPSS",
      "SMOTE",
      "Signal Processing",
      "MATLAB",
    ],
  },
  {
    title: "Vision + Input",
    accent: "#38bdf8",
    line: [50, 50, 81, 45],
    position: "right-0 top-[34%]",
    skills: [
      "OpenCV",
      "NumPy",
      "PyQt6",
      "Computer Vision",
      "Input Systems",
    ],
  },
  {
    title: "Systems + Tools",
    accent: "#fb7185",
    line: [50, 50, 19, 70],
    position: "bottom-52 left-0",
    skills: [
      "C",
      "C++",
      "OpenGL",
      "Game Engine",
      "Git",
      "Debugging",
    ],
  },
  {
    title: "Games + Worlds",
    accent: "#c084fc",
    line: [50, 50, 81, 70],
    position: "bottom-52 right-0",
    skills: [
      "Unity",
      "C#",
      "Photon PUN",
      "Godot",
      "Game Design",
    ],
  },
  {
    title: "Project Habits",
    accent: "#34d399",
    line: [50, 50, 50, 91],
    position: "bottom-4 left-1/2 w-[28rem] -translate-x-1/2",
    skills: [
      "Feature Extraction",
      "Maps + Geolocation",
      "Search + Recommendations",
      "Multiplayer Networking",
      "Rapid Shipping",
    ],
  },
];

function SkillPill({ skill }) {
  return (
    <span className="border border-[#29415c] bg-[#0b1626] px-2.5 py-1.5 font-mono text-[0.68rem] font-semibold leading-none text-slate-200 sm:text-xs">
      {skill}
    </span>
  );
}

function DesktopBranch({ branch, index }) {
  return (
    <article
      className={`absolute w-80 border border-[#1d3148] bg-[#07111f] p-4 shadow-2xl shadow-black/25 ${branch.position}`}
      style={{ "--branch-accent": branch.accent }}
    >
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ delay: 0.08 * index, duration: 0.45 }}
      >
        <div className="mb-3 flex items-center gap-3">
          <span className="h-2.5 w-2.5 bg-[var(--branch-accent)] shadow-[0_0_20px_var(--branch-accent)]" />
          <h3 className="font-mono text-sm font-semibold uppercase tracking-[0.18em] text-white">
            {branch.title}
          </h3>
        </div>
        <div className="flex flex-wrap gap-2">
          {branch.skills.map((skill) => (
            <SkillPill key={skill} skill={skill} />
          ))}
        </div>
      </motion.div>
    </article>
  );
}

function DesktopSkillMap() {
  return (
    <div className="relative hidden min-h-[820px] lg:block">
      <svg className="absolute inset-0 h-full w-full" aria-hidden="true">
        <defs>
          <filter id="skills-glow">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        {skillBranches.map((branch, index) => {
          const [x1, y1, x2, y2] = branch.line;

          return (
            <motion.line
              key={branch.title}
              x1={`${x1}%`}
              y1={`${y1}%`}
              x2={`${x2}%`}
              y2={`${y2}%`}
              stroke={branch.accent}
              strokeWidth="1.5"
              strokeDasharray="7 9"
              filter="url(#skills-glow)"
              initial={{ pathLength: 0, opacity: 0 }}
              whileInView={{ pathLength: 1, opacity: 0.72 }}
              viewport={{ once: true, amount: 0.45 }}
              transition={{ delay: 0.08 * index, duration: 0.7 }}
            />
          );
        })}
      </svg>

      <div className="absolute left-1/2 top-1/2 z-10 h-48 w-48 -translate-x-1/2 -translate-y-1/2">
        <motion.div
          className="grid h-full w-full place-items-center border border-cyan-200/40 bg-[#07111f]/90 text-center shadow-[0_0_60px_rgba(125,211,252,0.22)]"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.5 }}
        >
          <div>
            <h2 id="skills-heading" className="font-mono text-4xl font-semibold text-white">
              Skills
            </h2>
            <p className="mt-3 font-mono text-xs uppercase tracking-[0.22em] text-cyan-200/75">
              used in projects
            </p>
          </div>
        </motion.div>
      </div>

      {skillBranches.map((branch, index) => (
        <DesktopBranch key={branch.title} branch={branch} index={index} />
      ))}
    </div>
  );
}

function MobileSkillMap() {
  return (
    <div className="lg:hidden">
      <div className="mx-auto mb-8 grid h-36 w-36 place-items-center border border-cyan-200/40 bg-[#07111f]/90 text-center shadow-[0_0_50px_rgba(125,211,252,0.2)]">
        <div>
          <h2 className="font-mono text-3xl font-semibold text-white">
            Skills
          </h2>
          <p className="mt-2 font-mono text-[0.65rem] uppercase tracking-[0.18em] text-cyan-200/75">
            project stack
          </p>
        </div>
      </div>

      <div className="relative grid gap-4 pl-5">
        <div className="absolute bottom-0 left-1 top-0 w-px bg-gradient-to-b from-cyan-200/0 via-cyan-200/40 to-cyan-200/0" />
        {skillBranches.map((branch, index) => (
          <motion.article
            key={branch.title}
            className="relative border border-white/10 bg-[#020617]/82 p-4"
            style={{ "--branch-accent": branch.accent }}
            initial={{ opacity: 0, x: -10 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ delay: 0.04 * index, duration: 0.35 }}
          >
            <span className="absolute -left-[1.55rem] top-5 h-3 w-3 bg-[var(--branch-accent)] shadow-[0_0_18px_var(--branch-accent)]" />
            <h3 className="mb-3 font-mono text-sm font-semibold uppercase tracking-[0.16em] text-white">
              {branch.title}
            </h3>
            <div className="flex flex-wrap gap-2">
              {branch.skills.map((skill) => (
                <SkillPill key={skill} skill={skill} />
              ))}
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  );
}

function Skills() {
  return (
    <section
      className="relative scroll-mt-20 overflow-hidden bg-[#07111f] px-[5vw] py-16 text-white sm:py-20"
      id="skills"
      aria-labelledby="skills-heading"
    >
      <div className="absolute inset-0 terminal-grid opacity-35" />
      <div className="absolute left-1/2 top-1/2 h-[34rem] w-[34rem] -translate-x-1/2 -translate-y-1/2 border border-cyan-200/10 opacity-60" />
      <div className="absolute left-1/2 top-1/2 h-[48rem] w-[48rem] -translate-x-1/2 -translate-y-1/2 border border-emerald-200/10 opacity-40" />

      <div className="relative mx-auto max-w-7xl">
        <p className="mb-6 font-mono text-xs font-semibold uppercase tracking-[0.28em] text-[#7dd3fc] lg:absolute lg:left-0 lg:top-0 lg:z-20 lg:mb-0">
          02 / Stack
        </p>
        <DesktopSkillMap />
        <MobileSkillMap />
      </div>
    </section>
  );
}

export default Skills;
