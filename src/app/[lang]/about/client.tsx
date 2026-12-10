"use client";

import type { Dictionary } from "@/dictionaries";
import Link from "next/link";
import { motion } from "framer-motion";
import Image from "next/image";
import { ArrowRight, Brain, CircleCheck, Eye, Globe, Heart, Leaf, Quote } from "lucide-react";

const VALUE_ICONS = [CircleCheck, Brain, Leaf, Heart, Eye, Globe];

export default function AboutClient({ dict, lang }: { dict: Dictionary, lang: string }) {
  const t = dict.about_page;
  return (
<main className="w-full pt-20 bg-background min-h-screen"><div className="flex flex-col w-full">
{/*  SECTION 1: Hero & Mission Section  */}
<section className="relative w-full pt-16 pb-20 lg:pt-24 lg:pb-28 flex flex-col items-center overflow-hidden border-b border-border/40">
<div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:32px_32px] [mask-image:radial-gradient(ellipse_80%_60%_at_50%_0%,#000_70%,transparent_100%)]"></div>

<div className="relative z-10 flex flex-col items-center gap-8 w-full min-w-0 max-w-5xl mx-auto px-6 lg:px-12 text-center">
<motion.h1 
  initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.1 }}
  lang={lang} className="font-headline-lg text-headline-lg-mobile sm:text-headline-lg text-on-surface tracking-tight max-w-3xl text-balance">
{t.hero_title.split("\n").map((line: string, i: number) => <span key={i}>{line}<br/></span>)}
</motion.h1>
<p className="font-body-lg text-body-lg text-secondary leading-relaxed max-w-3xl text-balance">
{t.hero_desc}
</p>
<motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.3 }} className="flex flex-wrap items-center justify-center gap-3 pt-4">
{t.tags.map((tag: string, i: number) => i === 0 ? (
<Link key={tag} href={`/${lang}/blog/bsi-tr-03161`} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary text-white font-label-md text-label-md font-medium border border-primary hover:opacity-90 transition-opacity">
<span className="w-1.5 h-1.5 rounded-none bg-white"></span>
<span className="">{tag}</span>
</Link>
) : (
<div key={tag} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white text-slate-900 font-label-md text-label-md font-medium border border-slate-200/80">
<span className="w-1.5 h-1.5 rounded-none bg-primary-container"></span>
<span className="">{tag}</span>
</div>
))}
</motion.div>
</div>
</section>

{/*  SECTION 2: Regulatory Engineering Principles & Trust Bar  */}

{/*  SECTION 3: Leadership & Vision Section  */}
<section className="w-full max-w-7xl mx-auto px-6 lg:px-12 py-24 lg:py-32">
<div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
{/*  Portrait Column  */}
<motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: "-100px" }} transition={{ duration: 0.6 }} className="lg:col-span-5 relative">
<div className="flex flex-col items-center gap-1">
  <h3 className="text-sm font-medium tracking-wide text-foreground">{t.quote_author}</h3>
  <p className="text-[11px] font-medium tracking-widest uppercase text-muted-foreground">{dict.about_values.leadership_tag}</p>
  <a href="https://www.linkedin.com/in/%C3%B6mer-mutluel-4828ab183/" target="_blank" rel="noopener noreferrer" aria-label={`${t.quote_author} – LinkedIn`} className="mt-2 inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:opacity-80 transition-opacity">
    <svg aria-hidden="true" viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor"><path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.36V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z"/></svg>
    LinkedIn
  </a>
</div>
{/*  Decorative Ambient Underlay  */}
<div className="absolute -bottom-6 -left-6 w-48 h-48 bg-primary-container/20 rounded-full blur-3xl -z-10"></div>
</motion.div>
{/*  Text & Vision Column  */}
<div className="lg:col-span-7 flex flex-col items-start gap-6">
<h3 className="font-label-regulatory text-label-regulatory tracking-widest uppercase text-secondary font-bold mb-1">{dict.about_values.leadership_title}</h3>
<h2 lang={lang} className="font-headline-lg text-headline-lg-mobile sm:text-headline-lg text-on-surface tracking-tight">
          {dict.about_values.leadership_main_title}
        </h2>
<div className="relative p-6 lg:p-8 bg-white rounded-sm">
<Quote aria-hidden="true" className="w-12 h-12 text-primary/20 absolute -top-4 -left-2 select-none pointer-events-none" fill="currentColor" strokeWidth={0} />
<p className="font-body-lg text-body-lg text-on-surface-variant leading-relaxed relative z-10 font-medium">
            {dict.about_values.leadership_quote}
          </p>
</div>

</div>
</div>
</section>
{/*  SECTION 4: Core Values Grid ({dict.about_values.core_values_title})  */}
<section className="w-full bg-muted/40 py-24 lg:py-32">
<div className="max-w-7xl mx-auto px-6 lg:px-12 flex flex-col items-center gap-16">
{/*  Section Header  */}
<motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-100px" }} transition={{ duration: 0.5 }} className="flex flex-col items-center text-center max-w-2xl gap-4">
<div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-muted">
<span className="w-1.5 h-1.5 rounded-none bg-primary-container"></span>
<span className="font-label-regulatory text-label-regulatory uppercase tracking-widest text-secondary font-bold">{dict.about_values.core_values_tag}</span>
</div>
<h2 lang={lang} className="font-headline-lg text-headline-lg-mobile sm:text-headline-lg text-on-surface tracking-tight">
          {dict.about_values.core_values_title}
        </h2>
<p className="font-body-lg text-body-lg text-secondary">
          {dict.about_values.core_values_desc}
        </p>
</motion.div>
{/*  Values Grid  */}
<div className="w-full grid grid-cols-1 md:grid-cols-3 gap-8">
{dict.about_values.values.map((value, i) => {
const ValueIcon = VALUE_ICONS[i % VALUE_ICONS.length];
return (
<div key={value.title} className="bg-white dark:bg-[#111111] p-8 lg:p-10 rounded-lg shadow-xl shadow-on-surface/[0.02] hover:shadow-primary-container/10 transition-all flex flex-col items-start gap-5">
<div className="flex items-center justify-center text-primary">
<ValueIcon className="w-[26px] h-[26px]" strokeWidth={1.75} />
</div>
<div className="flex flex-col gap-2">
<div className="font-label-regulatory text-label-regulatory uppercase text-primary font-bold">{value.title}</div>
<h3 className="font-headline-sm text-headline-sm text-on-surface">{value.name}</h3>
</div>
<p className="font-body-md text-body-md text-secondary leading-relaxed">
              {value.desc}
            </p>
</div>
);
})}
</div>
</div>
</section>
{/*  SECTION 4.5: Client Logos  */}
<section className="w-full border-t border-b border-border/40 bg-white/30 dark:bg-[#111111]/30 py-16">
  <div className="max-w-5xl mx-auto px-6 lg:px-12 flex flex-col items-center gap-10">
    <p className="font-label-md text-label-md text-secondary uppercase tracking-widest font-semibold text-center">{dict.about_values.trusted_title}</p>
    <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-12 lg:gap-24 transition-all duration-500">
      <Image src="/ref-mementor.png" alt="Mementor" width={1024} height={256} className="h-8 sm:h-10 md:h-14 lg:h-16 w-auto object-contain" />
      <Image src="/ref-mobilehealth.png" alt="Mobile Health" width={800} height={160} className="h-8 sm:h-10 md:h-14 lg:h-16 w-auto object-contain" />
    </div>
  </div>
</section>

{/*  SECTION 5: Brutalist Typography CTA  */}
<section className="w-full mt-12 py-24 lg:py-32">
  <div className="max-w-7xl mx-auto px-6 lg:px-12">
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
      <motion.div 
        initial={{ opacity: 0, y: 20 }} 
        whileInView={{ opacity: 1, y: 0 }} 
        viewport={{ once: true, margin: "-100px" }} 
        transition={{ duration: 0.5 }}
        className="lg:col-span-8 flex flex-col gap-6"
      >
        
        <h2 lang={lang} className="text-3xl min-[400px]:text-4xl md:text-5xl lg:text-6xl font-display font-bold tracking-tight text-foreground leading-[1.1]">
          {t.cta_title.split("\n").map((line: string, i: number) => <span key={i}>{line}<br/></span>)}
        </h2>
      </motion.div>
      
      <motion.div 
        initial={{ opacity: 0, y: 20 }} 
        whileInView={{ opacity: 1, y: 0 }} 
        viewport={{ once: true, margin: "-100px" }} 
        transition={{ duration: 0.5, delay: 0.2 }}
        className="lg:col-span-4 flex flex-col gap-8"
      >
        <p className="text-lg text-secondary leading-relaxed font-medium">
          {t.cta_desc}
        </p>
        <Link href={`/${lang}/contact`} className="group inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-primary text-white text-[13px] font-semibold hover:opacity-90 hover:scale-105 transition-all duration-300 cursor-pointer w-fit">
          <span>{t.cta_btn}</span>
          <ArrowRight strokeWidth={1.5} className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </Link>
      </motion.div>
    </div>
  </div>
</section>
</div></main>
  );
}
