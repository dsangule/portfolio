"use client";

import { motion } from "motion/react";

const HAND_JOINTS = [
  [32, 72],
  [28, 55],
  [25, 38],
  [33, 26],
  [43, 54],
  [44, 33],
  [45, 18],
  [54, 56],
  [57, 36],
  [59, 22],
  [64, 62],
  [70, 48],
  [75, 36],
];

const HAND_BONES = [
  [0, 1],
  [1, 2],
  [2, 3],
  [0, 4],
  [4, 5],
  [5, 6],
  [0, 7],
  [7, 8],
  [8, 9],
  [0, 10],
  [10, 11],
  [11, 12],
];

export function DeepTechCube({ accent = "#22d3ee", secondary = "#84cc16", className = "" }) {
  const faces = [
    ["translateZ(72px)", accent],
    ["rotateY(180deg) translateZ(72px)", secondary],
    ["rotateY(90deg) translateZ(72px)", accent],
    ["rotateY(-90deg) translateZ(72px)", secondary],
    ["rotateX(90deg) translateZ(72px)", accent],
    ["rotateX(-90deg) translateZ(72px)", secondary],
  ];

  return (
    <div className={`project-media-frame flex min-h-72 items-center justify-center bg-black/25 [perspective:900px] ${className}`}>
      <motion.div
        className="relative h-36 w-36 [transform-style:preserve-3d]"
        animate={{ rotateX: [15, 375], rotateY: [35, 395] }}
        transition={{ repeat: Infinity, duration: 11, ease: "linear" }}
      >
        {faces.map(([transform, color]) => (
          <div
            key={transform}
            className="absolute inset-0 border bg-[#020617]/60"
            style={{
              transform,
              borderColor: color,
              boxShadow: `inset 0 0 36px ${color}38, 0 0 22px ${color}20`,
            }}
          />
        ))}
      </motion.div>
    </div>
  );
}

export function SignalBars({ accent = "#a7f3d0", secondary = "#7dd3fc", className = "" }) {
  return (
    <div className={`project-media-frame relative min-h-64 overflow-hidden bg-black/20 ${className}`}>
      <div className="absolute inset-0 style-matrix opacity-40" />
      {[28, 52, 74, 44, 62].map((height, index) => (
        <motion.div
          key={`${height}-${index}`}
          className="absolute bottom-8 w-8 rounded-t-sm"
          style={{
            left: `${16 + index * 14}%`,
            height: `${height}%`,
            backgroundColor: index % 2 ? secondary : accent,
            boxShadow: `0 0 28px ${index % 2 ? secondary : accent}66`,
          }}
          animate={{ scaleY: [0.55, 1, 0.7, 0.92] }}
          transition={{ duration: 2.5 + index * 0.18, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}
      <div className="absolute right-5 top-5 rounded-full border border-white/15 px-3 py-2 font-mono text-xs text-white/70">
        validation: live
      </div>
    </div>
  );
}

export function HandTrackingVisual({ accent = "#facc15", secondary = "#7dd3fc", className = "" }) {
  return (
    <div className={`project-media-frame relative aspect-[4/3] overflow-hidden bg-black/25 ${className}`}>
      <div className="absolute inset-0 style-scanlines opacity-35" />
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" aria-hidden="true">
        <motion.rect
          x="18"
          y="12"
          width="62"
          height="76"
          fill="none"
          stroke={accent}
          strokeWidth="0.8"
          opacity="0.55"
          animate={{ opacity: [0.32, 0.72, 0.45] }}
          transition={{ repeat: Infinity, duration: 3.8, ease: "easeInOut" }}
        />
        <motion.rect
          x="38"
          y="13"
          width="15"
          height="24"
          fill="none"
          stroke={secondary}
          strokeWidth="0.9"
          opacity="0.7"
          animate={{ x: [38, 40, 37, 38], y: [13, 11, 15, 13] }}
          transition={{ repeat: Infinity, duration: 3.2, ease: "easeInOut" }}
        />
        {HAND_BONES.map(([from, to]) => (
          <line
            key={`${from}-${to}`}
            x1={HAND_JOINTS[from][0]}
            y1={HAND_JOINTS[from][1]}
            x2={HAND_JOINTS[to][0]}
            y2={HAND_JOINTS[to][1]}
            stroke={accent}
            strokeWidth="1.2"
            opacity="0.65"
          />
        ))}
        {HAND_JOINTS.map(([x, y], index) => (
          <motion.circle
            key={`${x}-${y}`}
            cx={x}
            cy={y}
            r={index === 6 ? 2.4 : 1.7}
            fill={index === 6 ? secondary : accent}
            animate={{ opacity: [0.55, 1, 0.7], scale: [0.9, 1.18, 0.95] }}
            transition={{ repeat: Infinity, duration: 2.4 + index * 0.04, ease: "easeInOut" }}
          />
        ))}
        <motion.path
          d="M74 66 L90 76 L82 80 L88 92 L82 95 L76 83 L70 89 Z"
          fill={secondary}
          opacity="0.9"
          animate={{ x: [0, 4, -2, 0], y: [0, -5, 2, 0] }}
          transition={{ repeat: Infinity, duration: 3.6, ease: "easeInOut" }}
        />
      </svg>
      <div className="absolute left-5 top-5 rounded-full bg-[#facc15] px-3 py-1 font-mono text-xs text-black">
        gesture input
      </div>
      <div className="absolute bottom-5 right-5 font-mono text-xs text-white/70">cursor mapped</div>
    </div>
  );
}

export function EyeTrackingVisual({ accent = "#f472b6", secondary = "#7dd3fc", className = "" }) {
  return (
    <div className={`project-media-frame relative aspect-[4/3] overflow-hidden bg-black/25 ${className}`}>
      <div className="absolute inset-0 style-scanlines opacity-35" />
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" aria-hidden="true">
        <motion.rect
          x="14"
          y="28"
          width="45"
          height="28"
          fill="none"
          stroke={accent}
          strokeWidth="0.9"
          opacity="0.62"
          animate={{ opacity: [0.35, 0.78, 0.5] }}
          transition={{ repeat: Infinity, duration: 3.4, ease: "easeInOut" }}
        />
        <path
          d="M18 42 C28 28, 45 28, 56 42 C45 57, 29 57, 18 42 Z"
          fill="none"
          stroke={accent}
          strokeWidth="1.5"
          opacity="0.75"
        />
        <motion.circle
          cx="39"
          cy="42"
          r="7"
          fill="none"
          stroke={secondary}
          strokeWidth="1.2"
          animate={{ x: [-1, 3, -3, 0], y: [0, -2, 2, 0] }}
          transition={{ repeat: Infinity, duration: 3.1, ease: "easeInOut" }}
        />
        <motion.circle
          cx="39"
          cy="42"
          r="2.4"
          fill={secondary}
          animate={{ x: [-1, 3, -3, 0], y: [0, -2, 2, 0] }}
          transition={{ repeat: Infinity, duration: 3.1, ease: "easeInOut" }}
        />
        <motion.line
          x1="44"
          y1="41"
          x2="78"
          y2="32"
          stroke={secondary}
          strokeWidth="1"
          strokeDasharray="3 3"
          animate={{ opacity: [0.25, 0.9, 0.45] }}
          transition={{ repeat: Infinity, duration: 2.8, ease: "easeInOut" }}
        />
        <motion.rect
          x="70"
          y="20"
          width="16"
          height="16"
          fill="none"
          stroke={secondary}
          strokeWidth="1.2"
          animate={{ x: [70, 76, 72, 70], y: [20, 27, 23, 20] }}
          transition={{ repeat: Infinity, duration: 3.4, ease: "easeInOut" }}
        />
        <motion.path
          d="M74 61 L90 71 L82 75 L88 88 L82 91 L76 79 L70 85 Z"
          fill={accent}
          opacity="0.88"
          animate={{ x: [0, 5, -2, 0], y: [0, -4, 3, 0] }}
          transition={{ repeat: Infinity, duration: 3.4, ease: "easeInOut" }}
        />
      </svg>
      <div className="absolute left-5 top-5 rounded-full bg-[#f472b6] px-3 py-1 font-mono text-xs text-black">
        gaze input
      </div>
      <div className="absolute bottom-5 right-5 font-mono text-xs text-white/70">cursor target</div>
    </div>
  );
}
