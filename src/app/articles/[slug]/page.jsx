import Link from "next/link";
import { notFound } from "next/navigation";
import Reveal from "@/components/site/Reveal";
import { articles } from "@/data/articles";

export function generateStaticParams() {
  return articles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const article = articles.find((a) => a.slug === slug);
  if (!article) return { title: "Article not found | Devansh Sangule" };
  return { title: `${article.title} | Devansh Sangule`, description: article.excerpt };
}

export default async function ArticlePage({ params }) {
  const { slug } = await params;
  const article = articles.find((a) => a.slug === slug);
  if (!article) notFound();

  const idx = articles.findIndex((a) => a.slug === slug);
  const next = articles[(idx + 1) % articles.length];

  return (
    <main className="mx-auto max-w-3xl px-6 pt-32">
      <Link
        href="/articles"
        className="group inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-muted transition-colors hover:text-fg"
      >
        <span className="transition-transform duration-200 group-hover:-translate-x-0.5">←</span>
        Back to writing
      </Link>

      <Reveal className="mt-10">
        <div className="h-px w-12 bg-[var(--accent)]" />
        <div className="mt-6 flex flex-wrap gap-4 font-mono text-[0.62rem] uppercase tracking-[0.22em] text-faint">
          <span>{article.date}</span>
          <span>{article.readTime}</span>
        </div>
        <h1 className="mt-5 font-serif text-4xl font-light leading-[1.08] tracking-tight text-fg sm:text-6xl">
          {article.title}
        </h1>
        <p className="mt-5 text-lg leading-relaxed text-muted">
          {article.excerpt}
        </p>
      </Reveal>

      <Reveal delay={0.1} className="mt-12 border-t border-[var(--line)] pt-10">
        <div
          className="article-body"
          dangerouslySetInnerHTML={{ __html: article.content }}
        />
      </Reveal>

      <nav className="mt-20 border-t border-[var(--line)] pt-8">
        <Link
          href={`/articles/${next.slug}`}
          className="group lift hairline flex items-center justify-between gap-4 rounded-2xl bg-[var(--panel)] p-6"
        >
          <span>
            <span className="block font-mono text-[0.58rem] uppercase tracking-widest text-faint">
              Next up
            </span>
            <span className="text-lg font-medium tracking-tight text-fg">
              {next.title}
            </span>
          </span>
          <span className="font-mono text-lg text-muted transition-transform duration-200 group-hover:translate-x-1">
            →
          </span>
        </Link>
      </nav>
    </main>
  );
}
