"use client";

import Link from "next/link";
import { motion } from "motion/react";

const directions = [
  {
    id: "01",
    slug: "research-lab",
    name: "Research Lab",
    fit: "Best for research-heavy project work",
    mode: "Spectral evidence, calm lab UI, journal-like hierarchy",
    bg: "bg-[#06110d]",
    text: "text-[#eefcf2]",
    accent: "#a7f3d0",
    second: "#7dd3fc",
    tags: ["HPSS", "wavelets", "XGBoost"],
    proof: "Respiratory audio classification with feature families, balancing, and tuned boosting models.",
  },
  {
    id: "02",
    slug: "model-console",
    name: "Model Console",
    fit: "Best for applied ML product work",
    mode: "Terminal-first, CLI confidence, API surface emphasis",
    bg: "bg-[#050816]",
    text: "text-white",
    accent: "#7dd3fc",
    second: "#d8f3dc",
    tags: ["Flask API", "search", "recommendations"],
    proof: "Void Bot architecture connecting ingestion, retrieval, and grounded response workflows.",
  },
  {
    id: "03",
    slug: "vision-system",
    name: "Vision System",
    fit: "Best for computer vision projects",
    mode: "Camera HUD, detection boxes, visual input systems",
    bg: "bg-[#07121f]",
    text: "text-white",
    accent: "#38bdf8",
    second: "#facc15",
    tags: ["OpenCV", "filters", "gesture input"],
    proof: "PixNity, Eye Controlled Mouse, and Hand Gesture Mouse as one computer-vision story.",
  },
  {
    id: "04",
    slug: "clean-portfolio",
    name: "Clean Portfolio",
    fit: "Safest for fast scanning",
    mode: "Bright, direct, fast to scan, resume-adjacent",
    bg: "bg-[#f8fafc]",
    text: "text-[#0f172a]",
    accent: "#2563eb",
    second: "#059669",
    tags: ["Applied ML", "Computer Vision", "Product"],
    proof: "A direct landing page where the strongest projects and links are immediately obvious.",
  },
  {
    id: "05",
    slug: "systems-graph",
    name: "Systems Graph",
    fit: "Best for systems + infra signal",
    mode: "Dependency graph, flows, product architecture",
    bg: "bg-[#080b16]",
    text: "text-white",
    accent: "#c084fc",
    second: "#60a5fa",
    tags: ["data flow", "APIs", "interfaces"],
    proof: "Connects models, backends, UI, and deployment into one visible system map.",
  },
  {
    id: "06",
    slug: "paper-to-product",
    name: "Paper to Product",
    fit: "Best for research-minded product teams",
    mode: "Paper layout, method/results/product bridge",
    bg: "bg-[#fcfbf7]",
    text: "text-[#171717]",
    accent: "#0f766e",
    second: "#b45309",
    tags: ["method", "results", "interface"],
    proof: "Research depth presented as implementable product work instead of only academic language.",
  },
  {
    id: "07",
    slug: "neural-studio",
    name: "Neural Studio",
    fit: "Most visually distinctive",
    mode: "Creative studio, diagonal layout, expressive motion",
    bg: "bg-[#10091f]",
    text: "text-white",
    accent: "#f472b6",
    second: "#a78bfa",
    tags: ["experiments", "models", "creative systems"],
    proof: "Balances modeling work with games, interaction, and creative tooling.",
  },
  {
    id: "08",
    slug: "data-product",
    name: "Data Product",
    fit: "Best for startup product teams",
    mode: "Dashboard shell, metrics, user workflows",
    bg: "bg-[#091314]",
    text: "text-white",
    accent: "#2dd4bf",
    second: "#fde68a",
    tags: ["metrics", "workflow", "ship"],
    proof: "Shows technical work as product surfaces with measurable workflows.",
  },
  {
    id: "09",
    slug: "minimal-proof",
    name: "Minimal Proof",
    fit: "Best for serious, senior tone",
    mode: "Stark typography, no decoration, project proof first",
    bg: "bg-white",
    text: "text-[#111827]",
    accent: "#111827",
    second: "#64748b",
    tags: ["ML", "CV", "Signals"],
    proof: "Quiet typography-first page where the project list does the persuasion.",
  },
  {
    id: "10",
    slug: "deep-tech",
    name: "Deep Tech",
    fit: "Best for technical founders and R&D teams",
    mode: "CSS 3D engine room, circuits, low-level systems",
    bg: "bg-[#020617]",
    text: "text-white",
    accent: "#22d3ee",
    second: "#84cc16",
    tags: ["feature extraction", "equalization", "engine internals"],
    proof: "Leans into signal-processing, LTE simulation, and systems/game-engine depth.",
  },
];

function ButtonSet({ direction, variant = "solid" }) {
  const base = "inline-flex min-h-11 items-center justify-center px-5 text-sm font-semibold transition";
  const solid =
    variant === "underline"
      ? "border-b-2 bg-transparent px-0"
      : variant === "pill"
        ? "rounded-full"
        : variant === "sharp"
          ? "rounded-none border"
          : "rounded-sm border";

  return (
    <div className="flex flex-wrap gap-3">
      <a
        href="#research-lab"
        className={`${base} ${solid}`}
        style={{
          backgroundColor: variant === "solid" || variant === "pill" ? direction.accent : "transparent",
          borderColor: direction.accent,
          color: variant === "solid" || variant === "pill" ? "#050816" : direction.accent,
        }}
      >
        View projects
      </a>
      <a className={`${base} ${solid} border-current/30 bg-transparent text-current`} href="#clean-portfolio">
        Compare styles
      </a>
    </div>
  );
}

function LabVisual({ direction }) {
  return (
    <div className="relative min-h-[340px] overflow-hidden rounded-md border border-white/10 bg-black/20 p-6">
      <div className="absolute inset-0 opacity-40 style-matrix" />
      {[28, 48, 66, 38, 58].map((height, index) => (
        <motion.div
          key={height + index}
          className="absolute bottom-8 w-8 rounded-t-sm"
          style={{
            left: `${18 + index * 13}%`,
            height: `${height}%`,
            backgroundColor: index % 2 ? direction.second : direction.accent,
            boxShadow: `0 0 28px ${index % 2 ? direction.second : direction.accent}66`,
          }}
          animate={{ scaleY: [0.55, 1, 0.7, 0.9] }}
          transition={{ duration: 2.4 + index * 0.2, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}
      <div className="absolute right-6 top-6 rounded-sm border border-white/15 px-3 py-2 font-mono text-xs text-white/70">
        validation: 92.35%
      </div>
    </div>
  );
}

function ConsoleVisual({ direction }) {
  const lines = [
    "load respiratory_audio.csv",
    "extract mfcc gtcc wavelet chroma",
    "balance classes --smote",
    "fit xgboost lightgbm --bayes",
    "ship product interface",
  ];

  return (
    <div className="rounded-md border border-[#7dd3fc]/30 bg-black/70 p-5 font-mono text-sm shadow-2xl shadow-[#7dd3fc]/10">
      <div className="mb-5 flex gap-2">
        <span className="h-3 w-3 rounded-full bg-red-400" />
        <span className="h-3 w-3 rounded-full bg-yellow-300" />
        <span className="h-3 w-3 rounded-full bg-green-400" />
      </div>
      {lines.map((line, index) => (
        <motion.p
          key={line}
          className="mb-3"
          style={{ color: index === lines.length - 1 ? direction.second : direction.accent }}
          initial={{ opacity: 0, x: -12 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: false, amount: 0.8 }}
          transition={{ delay: index * 0.12 }}
        >
          <span className="text-white/35">$ </span>
          {line}
        </motion.p>
      ))}
      <motion.span
        className="inline-block h-5 w-2"
        style={{ backgroundColor: direction.accent }}
        animate={{ opacity: [0, 1, 0] }}
        transition={{ repeat: Infinity, duration: 1 }}
      />
    </div>
  );
}

function VisionVisual({ direction }) {
  return (
    <div className="relative aspect-[4/3] overflow-hidden rounded-md border border-[#38bdf8]/40 bg-black/25">
      <div className="absolute inset-0 style-scanlines opacity-50" />
      <motion.div
        className="absolute left-[18%] top-[18%] h-[44%] w-[50%] border-2"
        style={{ borderColor: direction.accent }}
        animate={{ x: [0, 18, -8, 0], y: [0, -10, 12, 0] }}
        transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-[18%] right-[14%] h-[28%] w-[34%] border"
        style={{ borderColor: direction.second }}
        animate={{ scale: [1, 1.08, 0.92, 1] }}
        transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
      />
      <div className="absolute left-5 top-5 rounded-sm bg-[#38bdf8] px-2 py-1 font-mono text-xs text-black">tracking</div>
      <div className="absolute bottom-5 right-5 font-mono text-xs text-white/70">confidence 0.91</div>
    </div>
  );
}

function GraphVisual({ direction }) {
  const nodes = [
    [18, 28],
    [32, 66],
    [56, 38],
    [74, 70],
    [84, 28],
  ];

  return (
    <div className="relative aspect-[4/3] rounded-md border border-white/15 bg-black/20">
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" aria-hidden="true">
        <motion.path
          d="M18 28 L32 66 L56 38 L74 70 L84 28"
          fill="none"
          stroke="currentColor"
          strokeOpacity="0.45"
          strokeWidth="1.2"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: false, amount: 0.8 }}
          transition={{ duration: 1.4 }}
        />
      </svg>
      {nodes.map(([left, top], index) => (
        <motion.div
          key={`${left}-${top}`}
          className="absolute h-5 w-5 rounded-full"
          style={{
            left: `${left}%`,
            top: `${top}%`,
            backgroundColor: index % 2 ? direction.second : direction.accent,
            boxShadow: `0 0 28px ${index % 2 ? direction.second : direction.accent}`,
          }}
          animate={{ y: [0, -8, 0] }}
          transition={{ repeat: Infinity, duration: 2 + index * 0.25, ease: "easeInOut" }}
        />
      ))}
    </div>
  );
}

function PaperVisual({ direction }) {
  return (
    <div className="rounded-md border border-black/10 bg-white p-6 shadow-xl shadow-black/10">
      <div className="mb-5 flex items-center justify-between border-b border-black/10 pb-4">
        <p className="font-serif text-lg italic">Method → Model → Product</p>
        <p className="font-mono text-xs text-black/50">v2026</p>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        {["Signal", "Features", "Interface"].map((item, index) => (
          <motion.div
            key={item}
            className="min-h-28 border border-black/10 p-4"
            initial={{ y: 16, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: false, amount: 0.8 }}
            transition={{ delay: index * 0.12 }}
          >
            <p className="font-serif text-2xl">{item}</p>
            <div className="mt-4 h-1" style={{ backgroundColor: index % 2 ? direction.second : direction.accent }} />
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function DashboardVisual({ direction }) {
  return (
    <div className="rounded-md border border-white/10 bg-black/25 p-4">
      <div className="mb-4 flex gap-2">
        {["Live", "Models", "Data"].map((tab, index) => (
          <span
            key={tab}
            className="rounded-full px-3 py-1 font-mono text-xs"
            style={{ backgroundColor: index === 0 ? direction.accent : "rgba(255,255,255,0.08)", color: index === 0 ? "#041014" : "currentColor" }}
          >
            {tab}
          </span>
        ))}
      </div>
      <div className="grid gap-3 sm:grid-cols-3">
        {[74, 91, 38].map((value, index) => (
          <div key={value} className="rounded-sm border border-white/10 bg-white/[0.04] p-4">
            <p className="font-oswald text-4xl" style={{ color: index === 2 ? direction.second : direction.accent }}>{value}</p>
            <p className="mt-2 font-akshar text-sm text-current/60">signal {index + 1}</p>
          </div>
        ))}
      </div>
      <motion.div
        className="mt-4 h-2 rounded-full"
        style={{ backgroundColor: direction.accent }}
        animate={{ scaleX: [0.35, 1, 0.62] }}
        transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
      />
    </div>
  );
}

function StudioVisual({ direction }) {
  return (
    <div className="relative min-h-[340px] overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.04]">
      <motion.div
        className="absolute -left-16 top-8 h-56 w-56 rounded-full blur-3xl"
        style={{ backgroundColor: direction.accent }}
        animate={{ x: [0, 70, 20], y: [0, 30, -10] }}
        transition={{ repeat: Infinity, duration: 8, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-4 right-4 h-52 w-52 rounded-full blur-3xl"
        style={{ backgroundColor: direction.second }}
        animate={{ x: [0, -60, 0], y: [0, -30, 10] }}
        transition={{ repeat: Infinity, duration: 7, ease: "easeInOut" }}
      />
      <div className="absolute inset-8 rotate-[-7deg] rounded-2xl border border-white/20 bg-black/20" />
      <div className="absolute inset-14 rotate-[6deg] rounded-2xl border border-white/20 bg-black/20" />
    </div>
  );
}

function CubeVisual({ direction }) {
  return (
    <div className="flex min-h-[340px] items-center justify-center rounded-md border border-white/10 bg-black/25 [perspective:900px]">
      <motion.div
        className="relative h-40 w-40 [transform-style:preserve-3d]"
        animate={{ rotateX: [15, 375], rotateY: [35, 395] }}
        transition={{ repeat: Infinity, duration: 10, ease: "linear" }}
      >
        {[
          ["translateZ(80px)", direction.accent],
          ["rotateY(180deg) translateZ(80px)", direction.second],
          ["rotateY(90deg) translateZ(80px)", direction.accent],
          ["rotateY(-90deg) translateZ(80px)", direction.second],
          ["rotateX(90deg) translateZ(80px)", direction.accent],
          ["rotateX(-90deg) translateZ(80px)", direction.second],
        ].map(([transform, color]) => (
          <div
            key={transform}
            className="absolute inset-0 border bg-black/20"
            style={{ transform, borderColor: color, boxShadow: `inset 0 0 36px ${color}33` }}
          />
        ))}
      </motion.div>
    </div>
  );
}

function DirectionVisual({ direction }) {
  switch (direction.slug) {
    case "research-lab":
      return <LabVisual direction={direction} />;
    case "model-console":
      return <ConsoleVisual direction={direction} />;
    case "vision-system":
      return <VisionVisual direction={direction} />;
    case "clean-portfolio":
    case "minimal-proof":
      return <PaperVisual direction={direction} />;
    case "systems-graph":
      return <GraphVisual direction={direction} />;
    case "paper-to-product":
      return <PaperVisual direction={direction} />;
    case "neural-studio":
      return <StudioVisual direction={direction} />;
    case "data-product":
      return <DashboardVisual direction={direction} />;
    case "deep-tech":
      return <CubeVisual direction={direction} />;
    default:
      return <GraphVisual direction={direction} />;
  }
}

function DirectionSection({ direction, index }) {
  const isLight = direction.slug === "clean-portfolio" || direction.slug === "paper-to-product" || direction.slug === "minimal-proof";
  const buttonVariant =
    direction.slug === "minimal-proof"
      ? "underline"
      : direction.slug === "neural-studio"
        ? "pill"
        : direction.slug === "model-console" || direction.slug === "deep-tech"
          ? "sharp"
          : "solid";

  return (
    <section
      id={direction.slug}
      className={`relative min-h-screen snap-start overflow-hidden px-[5vw] py-10 ${direction.bg} ${direction.text}`}
    >
      <div className="absolute inset-0 pointer-events-none">
        <div className={`absolute inset-0 ${isLight ? "opacity-25" : "opacity-45"} style-grid`} />
      </div>
      <div className="relative mx-auto flex min-h-[calc(100vh-80px)] max-w-7xl flex-col">
        <header className="flex items-center justify-between gap-4">
          <Link href="/" className="font-oswald text-sm uppercase tracking-wide opacity-70 hover:opacity-100">
            Portfolio
          </Link>
          <div className="hidden gap-2 md:flex">
            {directions.map((item) => (
              <a
                key={item.slug}
                href={`#${item.slug}`}
                className="flex h-8 w-8 items-center justify-center rounded-full border border-current/15 font-oswald text-xs opacity-60 hover:opacity-100"
              >
                {item.id}
              </a>
            ))}
          </div>
        </header>

        <div
          className={`grid flex-1 gap-10 py-10 ${
            direction.slug === "minimal-proof"
              ? "items-start lg:grid-cols-[0.7fr_1.3fr]"
              : direction.slug === "paper-to-product"
                ? "items-center lg:grid-cols-[0.9fr_1.1fr]"
                : direction.slug === "data-product"
                  ? "items-center lg:grid-cols-[0.82fr_1.18fr]"
                  : "items-center lg:grid-cols-[1fr_0.92fr]"
          }`}
        >
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.55 }}
            transition={{ duration: 0.55 }}
            className={direction.slug === "minimal-proof" ? "lg:pt-24" : ""}
          >
            <p className="font-oswald text-sm uppercase tracking-[0.28em]" style={{ color: direction.accent }}>
              {direction.id} / {direction.name}
            </p>
            <h2
              className={`mt-5 max-w-4xl leading-none ${
                direction.slug === "paper-to-product"
                  ? "font-serif text-5xl sm:text-7xl"
                  : direction.slug === "model-console"
                    ? "font-mono text-4xl sm:text-6xl"
                    : direction.slug === "minimal-proof"
                      ? "font-sans text-5xl font-semibold tracking-tight sm:text-7xl"
                      : "font-akshar text-5xl sm:text-7xl"
              }`}
            >
              Projects, writing, and experiments.
            </h2>
            <p className="mt-6 max-w-2xl font-akshar text-xl leading-relaxed opacity-75">
              {direction.mode}
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {direction.tags.map((tag) => (
                <span
                  key={tag}
                  className={`border border-current/20 px-3 py-2 font-akshar text-sm font-semibold ${
                    direction.slug === "neural-studio" ? "rounded-full" : direction.slug === "minimal-proof" ? "border-x-0 border-t-0 px-0" : "rounded-sm"
                  }`}
                >
                  {tag}
                </span>
              ))}
            </div>
            <p className="mt-8 max-w-2xl border-l-4 pl-4 font-akshar text-base leading-relaxed opacity-75" style={{ borderColor: direction.accent }}>
              {direction.proof}
            </p>
            <div className="mt-8">
              <ButtonSet direction={direction} variant={buttonVariant} />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96, rotate: direction.slug === "neural-studio" ? 4 : 0 }}
            whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
            viewport={{ once: false, amount: 0.45 }}
            transition={{ duration: 0.65, delay: 0.1 }}
            className={direction.slug === "minimal-proof" ? "lg:pt-32" : ""}
          >
            <DirectionVisual direction={direction} />
          </motion.div>
        </div>

        <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-current/15 pt-5 font-akshar text-sm">
          <span style={{ color: direction.second }}>Recommendation: {direction.fit}</span>
          <span className="opacity-50">{String(index + 1).padStart(2, "0")} of {directions.length}</span>
        </footer>
      </div>
    </section>
  );
}

export default function StyleDirectionsClient() {
  return (
    <main className="h-screen snap-y snap-mandatory overflow-y-auto scroll-smooth bg-[#050816]">
      {directions.map((direction, index) => (
        <DirectionSection key={direction.slug} direction={direction} index={index} />
      ))}
    </main>
  );
}
