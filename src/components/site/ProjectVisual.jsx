import Image from "next/image";

/* deterministic seed from a string so SSR == client */
function seedFrom(str = "") {
  let h = 1779033703 ^ str.length;
  for (let i = 0; i < str.length; i++) {
    h = Math.imul(h ^ str.charCodeAt(i), 3432918353);
    h = (h << 13) | (h >>> 19);
  }
  return () => {
    h = Math.imul(h ^ (h >>> 16), 2246822507);
    h = Math.imul(h ^ (h >>> 13), 3266489909);
    h = (h ^= h >>> 16) >>> 0;
    return h / 4294967296;
  };
}

/* a quiet signal-like polyline unique to each project */
function signaturePath(slug, w = 360, h = 120) {
  const rand = seedFrom(slug);
  const pts = 30;
  let d = "";
  for (let i = 0; i <= pts; i++) {
    const x = (i / pts) * w;
    const base = h / 2;
    const amp = (0.2 + rand() * 0.34) * h;
    const y = base + Math.sin(i * (0.45 + rand() * 0.55)) * amp * (rand() > 0.5 ? 1 : -1) * 0.5;
    d += i === 0 ? `M0 ${base.toFixed(1)}` : ` L${x.toFixed(1)} ${y.toFixed(1)}`;
  }
  return d;
}

/**
 * Project preview. Real screenshot if present (subtle desaturation, brightens
 * on hover via the parent .group); otherwise a refined monochrome editorial
 * panel — no colour, no gradient monogram.
 */
export default function ProjectVisual({
  project,
  className = "",
  rounded = "rounded-xl",
  priority = false,
}) {
  if (project.image) {
    return (
      <div className={`relative overflow-hidden bg-[var(--bg-2)] ${rounded} ${className}`}>
        <Image
          src={project.image}
          alt={`${project.title} preview`}
          width={1280}
          height={800}
          priority={priority}
          sizes="(min-width: 1024px) 55vw, 92vw"
          className="h-full w-full object-cover opacity-90 grayscale-[0.25] transition-all duration-700 ease-out group-hover:scale-[1.03] group-hover:opacity-100 group-hover:grayscale-0"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
        <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/[0.06]" />
      </div>
    );
  }

  const path = signaturePath(project.slug);
  return (
    <div
      className={`relative flex flex-col justify-between overflow-hidden bg-[var(--bg-2)] ${rounded} ${className}`}
    >
      {/* fine ruled texture */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.5]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px)",
          backgroundSize: "100% 34px",
          maskImage: "linear-gradient(to bottom, transparent, #000 30%, #000 70%, transparent)",
          WebkitMaskImage:
            "linear-gradient(to bottom, transparent, #000 30%, #000 70%, transparent)",
        }}
      />

      <div className="relative flex items-start justify-between p-6">
        <span className="font-mono text-[0.6rem] uppercase tracking-[0.24em] text-muted">
          {project.category}
        </span>
        <span className="font-mono text-[0.6rem] tracking-wide text-faint">
          {project.year}
        </span>
      </div>

      <div className="relative px-6">
        <span className="font-serif text-[3.4rem] font-light leading-[0.9] tracking-tight text-fg/90 sm:text-6xl">
          {project.shortCode ?? project.title.slice(0, 2).toUpperCase()}
        </span>
        <span className="mt-2 block max-w-[80%] text-sm leading-snug text-faint">
          {project.title}
        </span>
      </div>

      <svg
        viewBox="0 0 360 120"
        preserveAspectRatio="none"
        className="relative mt-5 h-[34%] w-full"
        aria-hidden="true"
      >
        <path
          d={path}
          fill="none"
          stroke="rgba(255,255,255,0.16)"
          strokeWidth="1"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}
