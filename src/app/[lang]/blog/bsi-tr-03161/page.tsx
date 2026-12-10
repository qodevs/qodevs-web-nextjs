import Link from "next/link";
import { ArrowRight, ArrowUpRight, ShieldCheck } from "lucide-react";
import { getDictionary } from "@/dictionaries";

type Block =
  | { type: "h2"; id: string; text: string }
  | { type: "p"; text: string }
  | { type: "list"; items: string[] }
  | { type: "table"; head: string[]; rows: string[][] }
  | { type: "callout"; tag: string; text: string }
  | { type: "objectives"; items: { id: string; title: string; desc: string }[] };

function ArticleBlock({ block }: { block: Block }) {
  switch (block.type) {
    case "h2":
      return (
        <div id={block.id} className="flex items-center gap-3 pt-6 scroll-mt-28">
          <span className="w-2.5 h-2.5 bg-primary rounded-none shrink-0"></span>
          <h2 className="text-xl min-[360px]:text-2xl md:text-[28px] font-bold text-foreground tracking-tight">{block.text}</h2>
        </div>
      );
    case "p":
      return <p className="text-base md:text-[17px] text-secondary leading-relaxed">{block.text}</p>;
    case "list":
      return (
        <ul className="flex flex-col gap-4">
          {block.items.map((item) => (
            <li key={item} className="flex items-start gap-4 text-base md:text-[17px] text-secondary leading-relaxed">
              <span className="w-1.5 h-1.5 bg-primary shrink-0 mt-[11px]"></span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      );
    case "table":
      return (
        <div className="w-full overflow-x-auto">
          <table className="w-full bg-white dark:bg-[#111111] text-left border-collapse min-w-[640px] border-x border-border/40">
            <thead>
              <tr className="border-t border-b border-border/40 text-[10px] text-secondary tracking-widest uppercase font-bold">
                {block.head.map((h) => <th key={h} className="py-5 px-4 font-bold">{h}</th>)}
              </tr>
            </thead>
            <tbody className="text-sm">
              {block.rows.map((row) => (
                <tr key={row[0]} className="border-b border-border/40">
                  {row.map((cell, i) => (
                    <td key={i} className={`py-5 px-4 align-top ${i === 0 ? 'font-bold text-foreground w-[30%]' : 'text-secondary'}`}>{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case "callout":
      return (
        <div className="p-6 md:p-8 bg-surface-container-low shadow-[inset_3px_0_0_var(--primary)] flex flex-col gap-2">
          <span className="text-[10px] font-bold tracking-widest uppercase text-primary">{block.tag}</span>
          <p className="text-base md:text-[17px] text-foreground font-medium leading-relaxed">{block.text}</p>
        </div>
      );
    case "objectives":
      return (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-border/60 border border-border/60">
          {block.items.map((o) => (
            <div key={o.id} className="bg-white dark:bg-[#111111] p-6 flex gap-4">
              <span className="text-[11px] font-bold font-mono text-primary pt-1">{o.id}</span>
              <div className="flex flex-col gap-1.5">
                <h3 className="text-base font-bold text-foreground">{o.title}</h3>
                <p className="text-sm text-secondary leading-relaxed">{o.desc}</p>
              </div>
            </div>
          ))}
          {/* Keep the two-column grid closed when the count is odd */}
          {block.items.length % 2 === 1 && <div className="hidden sm:block bg-white dark:bg-[#111111]" />}
        </div>
      );
  }
}

export default async function Tr03161ArticlePage(props: { params: Promise<{ lang: string }> }) {
  const { lang } = await props.params;
  const dict = await getDictionary(lang as 'en' | 'de');
  const t = dict.tr_article;
  const blocks = t.blocks as unknown as Block[];
  const toc = blocks.filter((b): b is Extract<Block, { type: "h2" }> => b.type === "h2");

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: t.title,
    description: dict.meta.tr_desc,
    datePublished: "2026-12-03",
    dateModified: "2026-12-03",
    inLanguage: lang,
    author: { "@type": "Organization", name: "QODEVS" },
    publisher: { "@type": "Organization", name: "QODEVS", logo: { "@type": "ImageObject", url: "https://qodevs.com/logo-final.png" } },
    mainEntityOfPage: `https://qodevs.com/${lang}/blog/bsi-tr-03161`,
    about: "BSI TR-03161",
  };

  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "QODEVS", item: `https://qodevs.com/${lang}` },
      { "@type": "ListItem", position: 2, name: dict.meta.blog_title, item: `https://qodevs.com/${lang}/blog` },
      { "@type": "ListItem", position: 3, name: t.title, item: `https://qodevs.com/${lang}/blog/bsi-tr-03161` },
    ],
  };

  return (
    <main className="w-full pt-20 bg-background min-h-screen">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify([jsonLd, breadcrumb]) }} />

      {/* Article Header */}
      <section className="w-full bg-background py-12 md:py-20">
        <div className="max-w-4xl mx-auto px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-3 mb-6">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary text-white font-label-regulatory text-label-regulatory uppercase tracking-widest font-semibold">
              <ShieldCheck className="w-3.5 h-3.5" />
              {t.tag}
            </span>
            <span className="text-muted-foreground font-label-sm text-label-sm">{t.meta}</span>
          </div>
          <h1 lang={lang} className="font-headline-lg text-[26px] min-[360px]:text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground tracking-tight mb-8 leading-[1.1]">
            {t.title}
          </h1>
          <div className="p-6 md:p-8 rounded-none bg-surface-container-low">
            <p className="font-body-lg text-lg text-foreground font-medium leading-relaxed">{t.standfirst}</p>
          </div>

          {/* Key facts */}
          <div className="grid grid-cols-[repeat(2,minmax(0,1fr))] md:grid-cols-[repeat(4,minmax(0,1fr))] gap-4 pt-6">
            {t.facts.map((fact) => (
              <div key={fact.label} className="p-4 sm:p-5 bg-surface-container-low flex flex-col gap-1 min-w-0">
                <span className="text-xl min-[400px]:text-2xl sm:text-3xl font-bold text-primary whitespace-nowrap">{fact.num}</span>
                <span className="text-xs font-semibold text-foreground uppercase tracking-wider mt-2">{fact.label}</span>
                <span className="text-xs text-secondary">{fact.desc}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Body with table of contents */}
      <article className="w-full bg-surface-container-lowest py-12 md:py-16">
        <div className="max-w-6xl mx-auto px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-[220px_minmax(0,1fr)] gap-12">
          <aside className="hidden lg:block">
            <nav className="sticky top-28 flex flex-col gap-3">
              <span className="text-[10px] font-bold tracking-widest uppercase text-secondary mb-1">{t.toc_title}</span>
              {toc.map((h) => (
                <a key={h.id} href={`#${h.id}`} className="text-[13px] text-muted-foreground hover:text-primary transition-colors leading-snug">
                  {h.text}
                </a>
              ))}
            </nav>
          </aside>

          <div className="flex flex-col gap-6 max-w-3xl">
            {blocks.map((block, i) => <ArticleBlock key={i} block={block} />)}

            {/* Sources */}
            <div className="mt-10 pt-8 border-t border-border flex flex-col gap-4">
              <span className="text-[10px] font-bold tracking-widest uppercase text-secondary">{t.sources_title}</span>
              {t.sources.map((source) => (
                <a key={source.url} href={source.url} target="_blank" rel="noopener noreferrer" className="group inline-flex items-start gap-2 text-sm font-medium text-foreground hover:text-primary transition-colors">
                  <ArrowUpRight className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                  {source.label}
                </a>
              ))}
              <p className="text-xs text-muted-foreground leading-relaxed pt-2">{t.disclaimer}</p>
            </div>

            {/* Signature */}
            <div className="pt-8 border-t border-border flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center">
                  <span className="text-xs font-bold text-primary">QD</span>
                </div>
                <div>
                  <div className="text-sm font-semibold text-foreground">{t.author_title}</div>
                  <div className="text-xs text-secondary">{t.author_subtitle}</div>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs uppercase tracking-widest text-muted-foreground font-bold mr-2">{t.tagged}</span>
                {t.tags.map((tag: string) => (
                  <span key={tag} className="px-2.5 py-1 rounded bg-surface-container-low text-xs text-foreground font-semibold">{tag}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </article>

      {/* CTA */}
      <section className="relative w-full bg-[#eef5f4] dark:bg-[#0a0a0a] text-foreground border-t border-border dark:border-transparent overflow-hidden">
        <div className="absolute -bottom-40 -left-40 w-[560px] h-[560px] rounded-full bg-[radial-gradient(circle,color-mix(in_srgb,var(--color-primary)_15%,transparent)_0%,transparent_70%)] dark:bg-[radial-gradient(circle,color-mix(in_srgb,var(--color-primary)_20%,transparent)_0%,transparent_70%)] pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-6 lg:px-12 py-24 lg:py-32 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <h2 className="lg:col-span-8 text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.1]">{t.cta_title}</h2>
          <div className="lg:col-span-4 flex flex-col gap-8">
            <p className="text-lg text-muted-foreground leading-relaxed font-medium">{t.cta_desc}</p>
            <Link href={`/${lang}/contact`} className="group inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-primary text-white text-[13px] font-semibold hover:opacity-90 hover:scale-105 transition-all duration-300 w-fit">
              {t.cta_btn}
              <ArrowRight strokeWidth={1.5} className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
