"use client";

import type { Dictionary } from "@/dictionaries";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ClipboardList, Database, Quote, Shield, ShieldCheck } from "lucide-react";

const PILLAR_ICONS = [Database, Shield, ClipboardList];

export default function DigaClient({ dict, lang }: { dict: Dictionary, lang: string }) {
  const t = dict.diga_page;
  const cta = dict.about_page;
  return (
    <main className="w-full pt-20 bg-background min-h-screen">
      <div className="flex flex-col w-full">
        {/* Article Header & Meta Area */}
        <section className="w-full bg-background py-12 md:py-20">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            {/* Category Label & Read Time */}
            <div className="flex flex-wrap items-center gap-3 mb-6">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface-container text-foreground font-label-regulatory text-label-regulatory uppercase tracking-widest font-semibold">
                <span className="w-2 h-2 rounded-full bg-primary"></span>
                {t.hero_tag}
              </span>
              <span className="text-muted-foreground font-label-sm text-label-sm">
                {t.hero_meta}
              </span>
            </div>
            {/* Main Title */}
            <h1 className="font-headline-lg text-4xl lg:text-5xl font-bold text-foreground tracking-tight mb-8">
              {t.hero_title}
            </h1>
            {/* Executive Summary / Standfirst */}
            <div className="p-6 md:p-8 rounded-none bg-surface-container-low ">
              <p className="font-body-lg text-lg text-foreground font-medium leading-relaxed">
                {t.hero_desc}
              </p>
            </div>
          </div>
        </section>

        {/* Editorial Article Body */}
        <article className="w-full bg-surface-container-lowest py-12 md:py-16">
          <div className="max-w-4xl mx-auto px-6 lg:px-8 flex flex-col gap-16">
            {/* Section 1: Simple Explanation */}
            <section className="flex flex-col gap-6">
              <div className="flex items-center gap-3">
                <span className="w-2.5 h-2.5 bg-primary rounded-none"></span>
                <h2 className="text-2xl font-bold text-foreground tracking-tight">
                  {t.s1_title}
                </h2>
              </div>
              <p className="text-lg text-secondary leading-relaxed">
                {t.s1_text}
              </p>
              {/* High-level Metric Strip */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
                {t.stats.map((stat) => (
                  <div key={stat.title} className="p-5 rounded-none bg-surface-container-low  flex flex-col gap-1">
                    <span className="text-4xl font-bold text-primary">{stat.num}</span>
                    <span className="text-sm font-semibold text-foreground uppercase tracking-wider mt-2">{stat.title}</span>
                    <span className="text-sm text-secondary">{stat.desc}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* Section 2: 3 High-Level Milestones */}
            <section className="flex flex-col gap-8">
              <div className="flex items-center gap-3">
                <span className="w-2.5 h-2.5 bg-primary rounded-none"></span>
                <h2 className="text-2xl font-bold text-foreground tracking-tight">
                  {t.s2_title}
                </h2>
              </div>
              <p className="text-base text-secondary">
                {t.s2_text}
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {t.milestones.map((m, i) => (
                  <div key={m.title} className="p-6 rounded-none bg-background  flex flex-col gap-4">
                    <div className="flex items-center justify-between">
                      <span className="text-3xl font-bold text-primary">{String(i + 1).padStart(2, "0")}</span>
                      <span className="px-2.5 py-0.5 rounded-full bg-surface-container text-xs text-foreground uppercase tracking-wider font-bold">{m.tag}</span>
                    </div>
                    <h3 className="text-lg font-bold text-foreground">
                      {m.title}
                    </h3>
                    <p className="text-sm text-secondary leading-relaxed">
                      {m.text}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* BSI TR-03161 Callout */}
            <section className="relative overflow-hidden p-8 md:p-10 rounded-none bg-[#eef5f4] dark:bg-[#0a0a0a] text-foreground border border-border dark:border-transparent flex flex-col md:flex-row md:items-center gap-8">
              <div className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-[radial-gradient(circle,color-mix(in_srgb,var(--color-primary)_15%,transparent)_0%,transparent_70%)] dark:bg-[radial-gradient(circle,color-mix(in_srgb,var(--color-primary)_25%,transparent)_0%,transparent_70%)] pointer-events-none" />
              <div className="relative flex-1 flex flex-col gap-3">
                <span className="inline-flex items-center gap-2 w-fit px-3 py-1 bg-primary text-white text-[10px] font-bold tracking-widest uppercase">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  {t.tr_callout_tag}
                </span>
                <h2 className="text-2xl font-bold tracking-tight">{t.tr_callout_title}</h2>
                <p className="text-sm text-muted-foreground leading-relaxed">{t.tr_callout_text}</p>
              </div>
              <Link href={`/${lang}/blog/bsi-tr-03161`} className="relative group inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-primary text-white text-[13px] font-semibold hover:opacity-90 transition-all shrink-0 w-fit">
                {t.tr_callout_btn}
                <ArrowRight strokeWidth={1.5} className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </section>

            {/* Callout Takeaway Quote */}
            <section className="p-8 md:p-10 rounded-none bg-surface-container-high  text-foreground flex items-start gap-4">
              <Quote className="w-7 h-7 text-primary shrink-0 mt-0.5" fill="currentColor" strokeWidth={0} />
              <div className="flex flex-col gap-2">
                <blockquote className="text-xl font-semibold leading-snug">
                  {t.quote_text}
                </blockquote>
                <span className="text-xs uppercase tracking-widest text-muted-foreground mt-2 font-bold">
                  {t.quote_tag}
                </span>
              </div>
            </section>

            {/* Section 3: Why us */}
            <section className="flex flex-col gap-6">
              <div className="flex items-center gap-3">
                <span className="w-2.5 h-2.5 bg-primary rounded-none"></span>
                <h2 className="text-2xl font-bold text-foreground tracking-tight">
                  {t.s3_title}
                </h2>
              </div>
              <p className="text-base text-secondary">
                {t.s3_text}
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
                {t.pillars.map((p, i) => {
                  const PillarIcon = PILLAR_ICONS[i % PILLAR_ICONS.length];
                  return (
                  <div key={p.title} className="p-6 rounded-none bg-surface-container-low  flex flex-col gap-3">
                    <div className="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center text-primary mb-2">
                      <PillarIcon className="w-5 h-5" strokeWidth={1.75} />
                    </div>
                    <h3 className="text-lg font-semibold text-foreground">
                      {p.title}
                    </h3>
                    <p className="text-sm text-secondary leading-relaxed">
                      {p.text}
                    </p>
                  </div>
                );
                })}
              </div>
            </section>

            {/* Bottom Article Signature */}
            <div className="pt-8 border-t border-border flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center">
                  <span className="text-xs font-bold text-primary">QD</span>
                </div>
                <div>
                  <div className="text-sm font-semibold text-foreground">{t.footer_title}</div>
                  <div className="text-xs text-secondary">{t.footer_subtitle}</div>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs uppercase tracking-widest text-muted-foreground font-bold mr-2">{t.tagged}</span>
                <span className="px-2.5 py-1 rounded bg-primary text-xs text-white font-semibold">BSI TR-03161</span>
                <span className="px-2.5 py-1 rounded bg-surface-container-low text-xs text-foreground font-semibold">BfArM</span>
                <span className="px-2.5 py-1 rounded bg-surface-container-low text-xs text-foreground font-semibold">DiGA</span>
                <span className="px-2.5 py-1 rounded bg-surface-container-low text-xs text-foreground font-semibold">MDR</span>
              </div>
            </div>
          </div>
        </article>

        {/* CTA from About Page */}
        <section className="w-full mt-12 py-24 lg:py-32 bg-background border-t border-border/40">
          <div className="max-w-7xl mx-auto px-6 lg:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5 }}
                className="lg:col-span-8 flex flex-col gap-6"
              >
                <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold tracking-tight text-foreground leading-[1.1]">
                  {cta.cta_title.split("\n").map((line: string, i: number) => <span key={i}>{line}<br/></span>)}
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
                  {cta.cta_desc}
                </p>
                <Link href={`/${lang}/contact`} className="group inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-primary text-white text-[13px] font-semibold hover:opacity-90 hover:scale-105 transition-all duration-300 cursor-pointer w-fit">
                  <span>{cta.cta_btn}</span>
                  <ArrowRight strokeWidth={1.5} className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </motion.div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
