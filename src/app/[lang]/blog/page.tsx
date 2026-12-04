import Link from "next/link";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { getDictionary } from "@/dictionaries";

export default async function BlogPage(props: { params: Promise<{ lang: string }> }) {
  const { lang } = await props.params;
  const dict = await getDictionary(lang as 'en' | 'de');
  const t = dict.blog;
  const [featured, ...rest] = t.posts;

  return (
    <main className="w-full pt-20 bg-background min-h-screen">
      {/* Header */}
      <section className="relative w-full pt-16 pb-16 lg:pt-24 lg:pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:32px_32px] [mask-image:radial-gradient(ellipse_80%_60%_at_50%_0%,#000_70%,transparent_100%)]"></div>
        <div className="relative max-w-7xl mx-auto px-6 lg:px-12 flex flex-col gap-6">
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 bg-primary" />
            <span className="text-[10px] font-bold tracking-[0.2em] text-muted-foreground uppercase">{t.tag}</span>
          </div>
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-8">
            <h1 className="text-4xl sm:text-5xl lg:text-[56px] font-bold tracking-tight text-foreground leading-[1.1] max-w-3xl">
              {t.title}
            </h1>
            <p className="text-base text-secondary leading-relaxed max-w-sm lg:pb-2">
              {t.desc}
            </p>
          </div>
        </div>
      </section>

      {/* Featured post */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 pb-6">
        <Link href={`/${lang}${featured.href}`} className="group relative block overflow-hidden bg-[#eef5f4] dark:bg-[#0a0a0a] text-foreground p-8 md:p-14 border border-border dark:border-white/10">
          <div className="absolute -top-32 -right-32 w-[480px] h-[480px] rounded-full bg-[radial-gradient(circle,color-mix(in_srgb,var(--color-primary)_15%,transparent)_0%,transparent_70%)] dark:bg-[radial-gradient(circle,color-mix(in_srgb,var(--color-primary)_25%,transparent)_0%,transparent_70%)] pointer-events-none" />
          <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-8 flex flex-col gap-6">
              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-2 px-3 py-1 bg-primary text-white text-[10px] font-bold tracking-widest uppercase">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  {t.featured}
                </span>
                <span className="text-[10px] font-bold tracking-widest uppercase text-muted-foreground">{featured.tag}</span>
              </div>
              <h2 className="text-3xl md:text-[44px] font-bold tracking-tight leading-[1.1] group-hover:text-primary transition-colors">
                {featured.title}
              </h2>
              <p className="text-[15px] text-muted-foreground leading-relaxed max-w-2xl">{featured.excerpt}</p>
            </div>
            <div className="lg:col-span-4 flex flex-col items-start lg:items-end gap-4">
              <span className="font-mono text-[11px] tracking-wider uppercase text-muted-foreground">{featured.meta}</span>
              <span className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-primary text-white text-[13px] font-semibold">
                {t.read_more}
                <ArrowRight strokeWidth={1.5} className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </span>
            </div>
          </div>
        </Link>
      </section>

      {/* Other posts */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 pb-24 lg:pb-32">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {rest.map((post) => (
            <Link key={post.href} href={`/${lang}${post.href}`} className="group bg-white dark:bg-[#111111] border border-transparent hover:border-primary/60 hover:shadow-[0_8px_30px_rgb(0,130,122,0.08)] p-8 md:p-10 flex flex-col gap-4 transition-all duration-300">
              <span className="text-[10px] font-bold text-primary tracking-widest uppercase">{post.tag}</span>
              <h3 className="text-2xl font-bold text-foreground tracking-tight group-hover:text-primary transition-colors">{post.title}</h3>
              <p className="text-sm text-secondary leading-relaxed flex-grow">{post.excerpt}</p>
              <div className="pt-6 border-t border-border/40 flex items-center justify-between">
                <span className="text-[10px] font-bold text-secondary tracking-widest uppercase">{post.meta}</span>
                <ArrowRight strokeWidth={1.5} className="w-4 h-4 text-primary group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
