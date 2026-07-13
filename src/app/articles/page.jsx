import Link from "next/link";
import Reveal from "@/components/site/Reveal";
import { articles } from "@/data/articles";

export const metadata = {
  title: "Writing | Devansh Sangule",
  description: "Short notes on how Devansh Sangule's projects were built.",
};

export default function ArticlesPage() {
  return (
    <main className="mx-auto max-w-4xl px-6 pb-10 pt-36">
      <Reveal>
        <p className="mb-5 font-mono text-[0.66rem] uppercase tracking-[0.3em] text-faint">
          <span className="text-[var(--accent)]">/</span> Writing
        </p>
        <h1 className="font-serif text-6xl font-light tracking-tight text-fg sm:text-8xl">
          Writing
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
          Short, practical notes on how the projects were actually built — the
          decisions, the trade-offs, and what I&apos;d change next time.
        </p>
      </Reveal>

      <div className="mt-16 border-t border-[var(--line)]">
        {articles.map((article, index) => (
          <Reveal key={article.id} delay={index * 0.05} y={20}>
            <Link
              href={`/articles/${article.slug}`}
              className="group flex items-start gap-6 border-b border-[var(--line)] py-8 transition-colors duration-300 hover:bg-white/[0.015]"
            >
              <span className="mt-1 font-serif text-2xl font-light tnum text-fg/30">
                {String(index + 1).padStart(2, "0")}
              </span>

              <div className="min-w-0 flex-1">
                <div className="mb-2 flex flex-wrap gap-4 font-mono text-[0.6rem] uppercase tracking-[0.2em] text-faint">
                  <span>{article.date}</span>
                  <span>{article.readTime}</span>
                </div>
                <h2 className="text-xl font-medium tracking-tight text-fg transition-colors duration-300 group-hover:text-white sm:text-2xl">
                  {article.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {article.excerpt}
                </p>
              </div>

              <span className="mt-1 hidden shrink-0 items-center gap-1.5 self-center font-mono text-[0.6rem] uppercase tracking-widest text-muted transition-colors group-hover:text-fg sm:inline-flex">
                Read
                <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
              </span>
            </Link>
          </Reveal>
        ))}
      </div>
    </main>
  );
}
