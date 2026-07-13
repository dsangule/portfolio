"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";

const TYPE_SPEED_MS = 20;
const ERASE_SPEED_MS = 12;
const LINE_PAUSE_MS = 110;
const LOOP_HOLD_MS = 1250;
const LOOP_RESTART_MS = 260;
const DEFAULT_LOOP_LINES = [
  "opening linked source",
  "checking live routes",
  "loading build notes",
  "keeping the proof close",
];

const INITIAL_TYPING_FRAME = {
  signature: "",
  phase: "waiting",
  lineIndex: 0,
  charIndex: 0,
  loopIndex: 0,
  loopCharIndex: 0,
  deleting: false,
};

function normalizeLine(line) {
  if (typeof line === "string") return { text: line, muted: false, output: false };
  return {
    text: String(line?.text ?? ""),
    muted: Boolean(line?.muted),
    output: Boolean(line?.output),
  };
}

function CodeTerminal({
  title = "devansh@work",
  lines = [],
  accent = "#a78bfa",
  prompt = "$",
  compact = false,
  loopLines = DEFAULT_LOOP_LINES,
  className = "",
}) {
  const terminalRef = useRef(null);
  const isInView = useInView(terminalRef, { once: true, margin: "-12% 0px" });
  const shouldReduceMotion = useReducedMotion();
  const terminalLines = useMemo(() => lines.map(normalizeLine), [lines]);
  const terminalLoopLines = useMemo(
    () => loopLines.map((l) => String(l)).filter(Boolean).slice(0, 4),
    [loopLines]
  );
  const terminalSignature = useMemo(
    () => [...terminalLines.map((l) => l.text), ...terminalLoopLines].join(""),
    [terminalLines, terminalLoopLines]
  );
  const [typingFrame, setTypingFrame] = useState(INITIAL_TYPING_FRAME);

  useEffect(() => {
    if (shouldReduceMotion) {
      setTypingFrame({
        ...INITIAL_TYPING_FRAME,
        signature: terminalSignature,
        phase: "done",
        lineIndex: terminalLines.length,
        loopCharIndex: terminalLoopLines[0]?.length ?? 0,
      });
      return undefined;
    }

    if (!isInView) { setTypingFrame(INITIAL_TYPING_FRAME); return undefined; }

    let timeoutId;
    let isCancelled = false;
    const frame = { ...INITIAL_TYPING_FRAME, signature: terminalSignature, phase: "typing" };

    function getCharDelay(ch) {
      if (ch === " ") return TYPE_SPEED_MS * 0.75;
      if (/[.,/+-]/.test(ch)) return TYPE_SPEED_MS * 1.45;
      return TYPE_SPEED_MS;
    }

    function setFrame(next) { Object.assign(frame, next); setTypingFrame({ ...frame }); }
    function schedule(fn, ms) { if (!isCancelled) timeoutId = window.setTimeout(fn, ms); }

    function startLoop() {
      if (!terminalLoopLines.length) { setFrame({ phase: "done", lineIndex: terminalLines.length, charIndex: 0 }); return; }
      setFrame({ phase: "loop", lineIndex: terminalLines.length, charIndex: 0, loopIndex: 0, loopCharIndex: 0, deleting: false });
      schedule(typeLoop, LOOP_RESTART_MS);
    }

    function typeScript() {
      if (isCancelled) return;
      if (frame.lineIndex >= terminalLines.length) { startLoop(); return; }
      const line = terminalLines[frame.lineIndex]?.text ?? "";
      if (frame.charIndex < line.length) {
        const next = frame.charIndex + 1;
        setFrame({ charIndex: next });
        schedule(typeScript, getCharDelay(line[next - 1] ?? ""));
        return;
      }
      setFrame({ lineIndex: frame.lineIndex + 1, charIndex: 0 });
      schedule(typeScript, LINE_PAUSE_MS);
    }

    function typeLoop() {
      if (isCancelled) return;
      const line = terminalLoopLines[frame.loopIndex] ?? "";
      if (!frame.deleting && frame.loopCharIndex < line.length) {
        const next = frame.loopCharIndex + 1;
        setFrame({ loopCharIndex: next });
        schedule(typeLoop, getCharDelay(line[next - 1] ?? ""));
        return;
      }
      if (!frame.deleting) { setFrame({ deleting: true }); schedule(typeLoop, LOOP_HOLD_MS); return; }
      if (frame.loopCharIndex > 0) { setFrame({ loopCharIndex: frame.loopCharIndex - 1 }); schedule(typeLoop, ERASE_SPEED_MS); return; }
      setFrame({ loopIndex: (frame.loopIndex + 1) % terminalLoopLines.length, deleting: false });
      schedule(typeLoop, LOOP_RESTART_MS);
    }

    setFrame({ phase: "typing" });
    schedule(typeScript, compact ? 80 : 140);
    return () => { isCancelled = true; window.clearTimeout(timeoutId); };
  }, [compact, isInView, shouldReduceMotion, terminalLines, terminalLoopLines, terminalSignature]);

  const stateMatchesContent = typingFrame.signature === terminalSignature;
  const isTypingScript = stateMatchesContent && typingFrame.phase === "typing";
  const isLooping = stateMatchesContent && typingFrame.phase === "loop";
  const showStaticCursor = shouldReduceMotion || (stateMatchesContent && typingFrame.phase === "done");

  function getVisibleText(index, text) {
    if (!stateMatchesContent && !shouldReduceMotion) return "";
    if (showStaticCursor || isLooping) return text;
    if (!isInView || typingFrame.phase === "waiting") return "";
    if (index < typingFrame.lineIndex) return text;
    if (index === typingFrame.lineIndex) return text.slice(0, typingFrame.charIndex);
    return "";
  }

  const loopText =
    isLooping && terminalLoopLines.length > 0
      ? terminalLoopLines[typingFrame.loopIndex].slice(0, typingFrame.loopCharIndex)
      : "";

  return (
    <div
      ref={terminalRef}
      className={`overflow-hidden border border-neutral-800 bg-neutral-950 ${className}`}
      style={{ "--terminal-accent": accent }}
    >
      {/* Title bar */}
      <div className="flex items-center justify-between border-b border-neutral-800 bg-neutral-900/60 px-4 py-2.5">
        <div className="flex gap-1.5">
          <span className="h-3 w-3 rounded-full bg-rose-500/60" />
          <span className="h-3 w-3 rounded-full bg-amber-400/60" />
          <span className="h-3 w-3 rounded-full bg-emerald-500/60" />
        </div>
        <p className="font-mono text-xs text-neutral-600">{title}</p>
      </div>

      {/* Lines */}
      <div className={`font-mono text-sm ${compact ? "space-y-2 p-4" : "space-y-3 p-5"}`}>
        {terminalLines.map(({ text, muted, output }, index) => {
          const isActive = isTypingScript && typingFrame.lineIndex === index && isInView && !shouldReduceMotion;
          const visible = getVisibleText(index, text);
          return (
            <div key={`${text}-${index}`} className="flex min-h-5 gap-3">
              <span className="select-none text-neutral-800">{output ? ">" : prompt}</span>
              <span className={muted ? "text-neutral-600" : output ? "text-emerald-400/75" : "text-[var(--terminal-accent)]"}>
                {visible}
                {isActive && (
                  <motion.span
                    className="ml-0.5 inline-block h-[14px] w-1.5 translate-y-0.5 bg-[var(--terminal-accent)]"
                    animate={{ opacity: [0, 1, 0] }}
                    transition={{ repeat: Infinity, duration: 0.9 }}
                    aria-hidden="true"
                  />
                )}
              </span>
            </div>
          );
        })}

        {terminalLoopLines.length > 0 && !shouldReduceMotion && (
          <div
            className={`flex min-h-5 gap-3 transition-opacity duration-200 ${isLooping ? "opacity-100" : "opacity-0"}`}
            aria-hidden={!isLooping}
          >
            <span className="select-none text-neutral-800">{prompt}</span>
            <span className="text-emerald-400/75">
              {loopText}
              {isLooping && (
                <motion.span
                  className="ml-0.5 inline-block h-[14px] w-1.5 translate-y-0.5 bg-emerald-400/75"
                  animate={{ opacity: [0, 1, 0] }}
                  transition={{ repeat: Infinity, duration: 0.9 }}
                  aria-hidden="true"
                />
              )}
            </span>
          </div>
        )}

        {showStaticCursor && (
          <motion.span
            className="ml-6 inline-block h-5 w-2 bg-[var(--terminal-accent)] align-middle opacity-70"
            animate={{ opacity: [0, 1, 0] }}
            transition={{ repeat: Infinity, duration: 1.1 }}
            aria-hidden="true"
          />
        )}
      </div>
    </div>
  );
}

export default CodeTerminal;
