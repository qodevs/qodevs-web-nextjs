"use client";

import type { Dictionary } from "@/dictionaries";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ShieldCheck } from "lucide-react";

export function Tr03161Spotlight({ lang, dict }: { lang: string, dict: Dictionary["tr_spotlight"] }) {
  return (
    <section id="tr-03161" className="relative w-full bg-[#eef5f4] dark:bg-[#0a0a0a] text-foreground border-y border-border overflow-hidden">
      {/* Ambient mint glow */}
      <div className="absolute -top-40 -right-40 w-[600px] h-[600px] rounded-full bg-[radial-gradient(circle,color-mix(in_srgb,var(--color-primary)_15%,transparent)_0%,transparent_70%)] dark:bg-[radial-gradient(circle,color-mix(in_srgb,var(--color-primary)_20%,transparent)_0%,transparent_70%)] pointer-events-none" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#00000008_1px,transparent_1px),linear-gradient(to_bottom,#00000008_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_70%_60%_at_30%_0%,#000_60%,transparent_100%)] pointer-events-none" />

      <div className="relative max-w-[1400px] mx-auto px-6 py-24 md:py-32">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="flex flex-wrap items-center gap-4 mb-10"
        >
          <span className="inline-flex items-center gap-2 px-3 py-1 bg-primary text-white text-[10px] font-bold tracking-widest uppercase">
            <ShieldCheck className="w-3.5 h-3.5" />
            {dict.tag}
          </span>
          <span className="text-[10px] text-muted-foreground font-bold tracking-widest uppercase">{dict.kicker}</span>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-end mb-16 md:mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            lang={lang} className="lg:col-span-7 text-3xl min-[400px]:text-4xl sm:text-5xl lg:text-[56px] break-words hyphens-auto font-bold tracking-tight leading-[1.08]"
          >
            {dict.title}
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="lg:col-span-5 flex flex-col gap-8"
          >
            <p className="text-[15px] text-muted-foreground leading-relaxed">{dict.desc}</p>
            <div className="flex flex-wrap items-center gap-4">
              <Link href={`/${lang}/blog/bsi-tr-03161`} className="group inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-primary text-white text-[13px] font-semibold hover:opacity-90 hover:scale-105 transition-all duration-300">
                {dict.btn_primary}
                <ArrowRight strokeWidth={1.5} className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link href={`/${lang}/contact`} className="px-7 py-3.5 rounded-full border border-border bg-card/60 dark:bg-transparent text-foreground text-[13px] font-medium hover:border-primary hover:text-primary transition-all duration-300">
                {dict.btn_secondary}
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Key facts */}
        <div className="grid grid-cols-[repeat(2,minmax(0,1fr))] lg:grid-cols-[repeat(4,minmax(0,1fr))] gap-px bg-border border border-border mb-px">
          {dict.facts.map((fact, i) => (
            <motion.div
              key={fact.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-white dark:bg-[#0a0a0a] p-4 min-[400px]:p-6 md:p-8 min-w-0 flex flex-col gap-2"
            >
              <span className="text-xl min-[400px]:text-2xl sm:text-3xl md:text-[44px] font-medium tracking-tight text-primary leading-none whitespace-nowrap">{fact.num}</span>
              <span className="text-[10px] font-bold tracking-widest uppercase text-foreground mt-3 break-words">{fact.label}</span>
              <span lang={lang} className="text-[13px] text-muted-foreground leading-relaxed break-words hyphens-auto">{fact.desc}</span>
            </motion.div>
          ))}
        </div>

        {/* The three parts */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-border border border-border border-t-0">
          {dict.parts.map((part, i) => (
            <motion.div
              key={part.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 + i * 0.1 }}
              className="group bg-white dark:bg-[#0a0a0a] hover:bg-[#f7fbfa] dark:hover:bg-[#111111] p-8 md:p-10 flex flex-col gap-4 transition-colors"
            >
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold tracking-widest uppercase text-primary">{part.id}</span>
                <span className="font-mono text-[10px] text-muted-foreground tracking-wider uppercase">{part.version}</span>
              </div>
              <h3 className="text-xl font-bold tracking-tight group-hover:text-primary transition-colors">{part.title}</h3>
              <p className="text-[13px] text-muted-foreground leading-relaxed">{part.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
