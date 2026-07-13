import SignalField from "./SignalField";

/**
 * Restrained, premium backdrop: a single faint overhead light, a whisper-quiet
 * monochrome signal field, and a soft vignette. No colour, no glow.
 */
export default function Background() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[var(--bg)]"
    >
      {/* faint overhead light */}
      <div className="absolute inset-x-0 top-0 h-[70vh] bg-[radial-gradient(ellipse_70%_100%_at_50%_0%,rgba(255,255,255,0.05),transparent_70%)]" />

      {/* subtle monochrome constellation */}
      <SignalField />

      {/* base grounding + vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_130%_90%_at_50%_-10%,transparent_55%,rgba(0,0,0,0.55)_100%)]" />
      <div className="absolute inset-x-0 bottom-0 h-[30vh] bg-gradient-to-t from-[var(--bg)] to-transparent" />
    </div>
  );
}
