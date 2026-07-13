import Image from "next/image";
import Link from "next/link";
import CodeTerminal from "@/components/CodeTerminal";

function Project({ item }) {
  const primaryLinks = item.links?.slice(0, 2) ?? [];
  const accent = item.accent ?? "#a78bfa";
  const terminalLoopLines = item.terminalLoopLines ?? item.highlights?.slice(0, 4) ?? [];
  const terminalLines = item.terminalLines ?? [
    `inspect ${item.slug}`,
    `stack ${item.stack.slice(0, 2).join(" + ")}`,
    { text: `${item.shortCode ?? item.slug} project context loaded`, output: true },
  ];

  return (
    <article className="group flex h-full flex-col overflow-hidden border border-white/[0.07] bg-neutral-900 transition-colors duration-200 hover:border-white/[0.13]">
      {item.image ? (
        <div className="overflow-hidden">
          <Image
            src={item.image}
            alt={`${item.title} screenshot`}
            height={500}
            width={800}
            priority={item.slug === "pixnity"}
            className="aspect-video w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
          />
        </div>
      ) : (
        <div className="p-3">
          <CodeTerminal
            title={`${item.shortCode ?? item.title.slice(0, 2).toUpperCase()}@project`}
            lines={terminalLines.slice(0, 3)}
            loopLines={terminalLoopLines}
            accent={accent}
            compact
          />
        </div>
      )}

      <div className="flex h-full flex-col p-5">
        <div className="mb-2.5 flex flex-wrap gap-1.5 font-mono text-xs uppercase tracking-wide">
          <span style={{ color: accent }}>{item.category}</span>
          <span className="text-neutral-700">/</span>
          <span className="text-neutral-500">{item.status}</span>
          <span className="text-neutral-700">/</span>
          <span className="text-neutral-600">{item.year}</span>
        </div>

        <h3 className="font-oswald text-2xl font-bold uppercase leading-tight tracking-tight text-neutral-100">
          {item.title}
        </h3>
        <p className="mt-2 flex-1 font-akshar text-sm leading-relaxed text-neutral-500 line-clamp-4">
          {item.summary}
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {item.stack.slice(0, 4).map((tech) => (
            <span
              key={tech}
              className="border border-white/[0.07] px-2 py-0.5 font-mono text-[0.55rem] uppercase tracking-wide text-neutral-700"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-2">
          <Link
            href={`/projects/${item.slug}`}
            className="border border-violet-500 bg-violet-500 px-3.5 py-2 font-mono text-xs font-semibold uppercase tracking-wide text-black transition-all duration-200 hover:bg-transparent hover:text-violet-400"
          >
            View details
          </Link>
          {primaryLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-1.5 border border-white/[0.1] px-2.5 py-1.5 font-mono text-xs transition-all duration-200 hover:border-white/20"
            >
              <Image
                src={
                  link.type === "github"
                    ? "/GitHub.svg"
                    : link.type === "itch"
                      ? "/itch-io.svg"
                      : "/globe.svg"
                }
                alt=""
                height={15}
                width={15}
                className="rounded-full bg-white p-[1px]"
              />
              <span className="text-neutral-400">{link.label}</span>
            </Link>
          ))}
        </div>
      </div>
    </article>
  );
}

export default Project;
