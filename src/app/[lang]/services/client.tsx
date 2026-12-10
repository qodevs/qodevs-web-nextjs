"use client";

import type { Dictionary } from "@/dictionaries";
import { CheckCircle2, Activity, Settings, CloudCog, Zap, ShieldCheck, TrendingUp } from "lucide-react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect } from "react";
import { Tr03161Spotlight } from "@/components/sections/Tr03161Spotlight";

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" as const }
  }
};

const DISCIPLINE_ICONS = [ShieldCheck, Activity, Settings, CloudCog, Zap, TrendingUp];

export default function ServicesClient({ dict, lang }: { dict: Dictionary, lang: string }) {
  const t = dict.services_page;
  // Mouse Follower Logic
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Smooth out the movement with a spring physics configuration (made slower and smoother)
  const springX = useSpring(mouseX, { stiffness: 15, damping: 40, mass: 1.2 });
  const springY = useSpring(mouseY, { stiffness: 15, damping: 40, mass: 1.2 });

  useEffect(() => {
    // Set initial position to center of screen
    mouseX.set(window.innerWidth / 2);
    mouseY.set(window.innerHeight / 2);

    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY]);

  // Rendered twice for a seamless marquee loop
  const heroTagSet = (
    <div className="flex items-center gap-8">
      {t.hero_tags.map((tag: string, i: number) => (
        <span key={tag} className="flex items-center gap-8">
          <span className={`flex items-center gap-2 ${i === 0 ? 'text-primary' : ''}`}><span className="w-1.5 h-1.5 rounded-none bg-primary"></span>{tag}</span>
          <span className="text-border/60">•</span>
        </span>
      ))}
    </div>
  );

  return (
    <div className="bg-background font-sans text-foreground antialiased selection:bg-[#0d9488]/20 selection:text-[#0f766e] relative overflow-hidden min-h-screen">

      {/* Animated Mouse-Following Green Gradient */}
      <motion.div
        className="fixed top-0 left-0 w-[1000px] h-[1000px] md:w-[1600px] md:h-[1600px] pointer-events-none z-0 opacity-80 will-change-transform"
        style={{
          x: springX,
          y: springY,
          translateX: "-50%",
          translateY: "-50%",
          background: "radial-gradient(circle, rgba(72,187,120,0.20) 0%, rgba(0,130,122,0.05) 45%, rgba(0,130,122,0) 75%)"
        }}
      />

      {/* Static fallback ambient glow for the whole page */}
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-[100vw] h-[100vh] bg-gradient-to-b from-[#0d9488]/[0.08] to-transparent pointer-events-none -z-20" />

      <main className="w-full pt-20 relative z-10">
        {/* HERO SECTION */}
        <section className="relative pt-24 pb-20 md:pt-36 md:pb-28">
          <div className="max-w-5xl mx-auto px-6 text-center flex flex-col items-center">
            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-foreground leading-[1.12] mb-8 max-w-4xl"
            >
              {t.hero_main_title} <span className="text-transparent bg-clip-text bg-gradient-to-r from-foreground via-primary to-primary via-primary to-primary">{t.hero_main_title_highlight}</span>
            </motion.h1>

            {/* Subheading */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-lg sm:text-xl text-muted-foreground font-normal leading-relaxed max-w-2xl mb-12"
            >
              {t.hero_sub}
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-center gap-4 mb-16"
            >
              <a href="#contact" className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-[#0d9488] text-white font-semibold text-sm hover:opacity-95 transition-all shadow-sm hover:shadow text-center">
                {t.btn_book}
              </a>
              <a href="#capabilities" className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-card text-foreground border border-border font-semibold text-sm hover:bg-muted transition-all text-center">
                {t.btn_explore}
              </a>
            </motion.div>

            {/* Infinite Marquee Regulatory Badges */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="w-full max-w-4xl mx-auto overflow-hidden relative mt-8"
              style={{ WebkitMaskImage: 'linear-gradient(to right, transparent, black 15%, black 85%, transparent)', maskImage: 'linear-gradient(to right, transparent, black 15%, black 85%, transparent)' }}
            >
              <motion.div
                animate={{ x: ["0%", "-50%"] }}
                transition={{ repeat: Infinity, ease: "linear", duration: 40 }}
                className="flex items-center w-max gap-8 font-mono text-[11px] md:text-xs font-bold tracking-widest uppercase text-secondary/80"
              >
                {heroTagSet}
                {heroTagSet}
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* BSI TR-03161 SPOTLIGHT */}
        <Tr03161Spotlight lang={lang} dict={dict.tr_spotlight} />

        {/* SPECIALIZED CORE DISCIPLINES GRID */}
        <section id="capabilities" className="py-24 md:py-32 bg-background relative z-10">
          <div className="max-w-7xl mx-auto px-6 lg:px-12">

            {/* Header Section */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className="flex flex-col gap-6 mb-16 md:mb-20">
              <div className="flex items-center gap-4">
                <span className="px-3 py-1 bg-surface-container-low text-on-surface text-[10px] font-bold tracking-widest uppercase rounded-none">
                  {t.tag_expertise}
                </span>
                <span className="text-[10px] text-secondary font-bold tracking-widest uppercase">
                  {t.tag_disc}
                </span>
              </div>

              <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-8">
                <h2 lang={lang} className="text-[26px] min-[360px]:text-3xl min-[400px]:text-4xl sm:text-5xl lg:text-[56px] font-bold tracking-tight text-foreground leading-[1.1] max-w-2xl">
                  {t.title_disc}
                </h2>
                <p className="text-base text-secondary leading-relaxed max-w-sm lg:pb-2">
                  {t.desc_disc}
                </p>
              </div>
            </motion.div>
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-1">

              {t.disciplines.map((d, i) => {
                const Icon = DISCIPLINE_ICONS[i % DISCIPLINE_ICONS.length];
                return (
                  <motion.div key={d.tag} variants={itemVariants} className={`p-8 md:p-10 flex flex-col h-full transition-colors ${d.featured ? 'bg-primary text-white' : 'bg-white dark:bg-[#111111] hover:bg-white/80 dark:hover:bg-[#111111]/80'}`}>
                    <div className="flex items-center justify-between mb-8">
                      <span className={`text-[10px] font-bold tracking-widest uppercase ${d.featured ? 'text-white' : 'text-primary'}`}>
                        {d.tag}
                      </span>
                      <Icon className={`w-5 h-5 ${d.featured ? 'text-white' : 'text-primary'}`} />
                    </div>
                    <h3 className={`text-xl font-bold mb-4 ${d.featured ? 'text-white' : 'text-foreground'}`}>
                      {d.title}
                    </h3>
                    <p className={`text-sm leading-relaxed mb-8 flex-grow ${d.featured ? 'text-white/85' : 'text-secondary'}`}>
                      {d.desc}
                    </p>
                    <div className="flex flex-wrap gap-2 mt-auto">
                      {d.chips.map((chip: string) => (
                        <span key={chip} className={`px-2.5 py-1.5 text-[10px] font-bold uppercase tracking-wider rounded-none ${d.featured ? 'bg-white/15 text-white' : 'bg-surface-container text-on-surface'}`}>{chip}</span>
                      ))}
                    </div>
                  </motion.div>
                );
              })}

            </motion.div>
          </div>
        </section>


        {/* COMPLIANCE MATRIX TABLE */}
        <section className="py-24 bg-background relative z-10">
          <div className="max-w-7xl mx-auto px-6 lg:px-12">

            {/* Header */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-12">
              <div>
                <span className="text-[10px] text-primary tracking-widest uppercase font-bold block mb-3">
                  {t.matrix_tag}
                </span>
                <h2 className="text-[26px] min-[360px]:text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
                  {t.matrix_title}
                </h2>
              </div>
              <span className="text-[10px] text-secondary tracking-widest uppercase font-bold pb-2">
                {t.matrix_revised}
              </span>
            </motion.div>

            {/* Table */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="w-full overflow-x-auto">
              <table className="w-full bg-white dark:bg-[#111111] text-left border-collapse min-w-[800px] border-x border-border/40">
                <thead>
                  <tr className="border-t border-b border-border/40 text-[10px] text-secondary tracking-widest uppercase font-bold bg-white/50 dark:bg-[#111111]/50">
                    <th className="py-6 px-4 font-bold w-[20%]">{t.tbl_h1}</th>
                    <th className="py-6 px-4 font-bold w-[30%]">{t.tbl_h2}</th>
                    <th className="py-6 px-4 font-bold w-[35%]">{t.tbl_h3}</th>
                    <th className="py-6 px-4 font-bold w-[15%]">{t.tbl_h4}</th>
                  </tr>
                </thead>
                <tbody className="text-sm">
                  {t.matrix_rows.map((row) => (
                    <tr key={row.std} className={`border-b border-border/40 transition-colors ${row.featured ? 'bg-primary/[0.06] shadow-[inset_3px_0_0_var(--primary)]' : 'hover:bg-white dark:hover:bg-[#111111]'}`}>
                      <td className={`py-6 px-4 font-bold ${row.featured ? 'text-primary' : 'text-foreground'}`}>{row.std}</td>
                      <td className="py-6 px-4 text-secondary">{row.scope}</td>
                      <td className="py-6 px-4 text-secondary">{row.deliverable}</td>
                      <td className="py-6 px-4 text-[10px] text-secondary tracking-widest uppercase font-bold">{row.authority}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </motion.div>

          </div>
        </section>

        {/* HOW WE WORK (Minimal Linear Journey) */}
        <section className="py-24 md:py-32 bg-card/50 backdrop-blur-md border-t border-black/5 dark:border-white/5 relative z-10">
          <div className="max-w-7xl mx-auto px-6 lg:px-12">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className="max-w-2xl mb-16 md:mb-20"
            >
              <span className="text-xs text-primary tracking-wider uppercase font-semibold block mb-3">{t.process_tag}</span>
              <h2 className="text-[26px] min-[360px]:text-3xl sm:text-4xl font-bold tracking-tight text-foreground mb-4">
                {t.process_title}
              </h2>
              <p className="text-base text-muted-foreground leading-relaxed">
                {t.process_desc}
              </p>
            </motion.div>

            {/* 3-Step Linear Journey */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 relative">
              {t.steps.map((step, i) => {
                const isLast = i === t.steps.length - 1;
                return (
                  <motion.div
                    key={step.title}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6, delay: 0.1 * (i + 1) }}
                    className="flex flex-col"
                  >
                    <div className="flex items-center gap-4 mb-6">
                      <span className={`w-10 h-10 shrink-0 rounded-full text-sm font-bold flex items-center justify-center shadow-sm ${isLast ? 'bg-primary text-white' : 'bg-background border border-border text-foreground'}`}>
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <div className={`h-px flex-1 hidden md:block ${isLast ? 'bg-transparent' : 'bg-black/5 dark:bg-white/5'}`}></div>
                    </div>
                    <h3 className="text-lg font-bold text-foreground mb-2">
                      {step.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {step.desc}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>


        {/* ENGAGEMENT MODELS */}
        <section className="py-24 md:py-32 bg-background relative z-10">
          <div className="max-w-7xl mx-auto px-6 lg:px-12">

            {/* Header */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className="flex flex-col gap-6 mb-16 md:mb-20">
              <div className="flex items-center gap-4">
                <span className="px-3 py-1 bg-surface-container-low text-on-surface text-[10px] font-bold tracking-widest uppercase rounded-none">
                  {t.models_tag}
                </span>
                <span className="text-[10px] text-secondary font-bold tracking-widest uppercase">
                  {t.models_kicker}
                </span>
              </div>

              <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-8">
                <h2 lang={lang} className="text-[26px] min-[360px]:text-3xl min-[400px]:text-4xl sm:text-5xl lg:text-[56px] font-bold tracking-tight text-foreground leading-[1.1] max-w-2xl">
                  {t.models_title}
                </h2>
                <p className="text-base text-secondary leading-relaxed max-w-sm lg:pb-2">
                  {t.models_desc}
                </p>
              </div>
            </motion.div>


            {/* Cards Grid */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="grid grid-cols-1 md:grid-cols-3 gap-6">

              {t.models.map((model) => (
                <div key={model.badge} className="group bg-white dark:bg-[#111111] border border-transparent hover:border-primary/60 hover:shadow-[0_8px_30px_rgb(0,130,122,0.08)] p-8 md:p-10 flex flex-col h-full rounded-none transition-all duration-300">
                  <div className="mb-6">
                    <span className="text-[10px] font-bold text-primary tracking-widest uppercase">
                      {model.badge}
                    </span>
                  </div>
                  <h3 className="text-2xl font-bold text-foreground mb-4">
                    {model.title}
                  </h3>
                  <p className="text-sm text-secondary leading-relaxed mb-8 flex-grow">
                    {model.desc}
                  </p>
                  <ul className="space-y-4 mb-10 text-sm text-foreground">
                    {model.items.map((item: string) => (
                      <li key={item} className="flex items-start gap-3">
                        <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                        <span className="leading-snug">{item}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="pt-6 border-t border-border/40 mt-auto">
                    <span className="text-[10px] font-bold text-secondary group-hover:text-primary dark:group-hover:text-primary tracking-widest uppercase transition-colors">
                      {model.footer}
                    </span>
                  </div>
                </div>
              ))}

            </motion.div>
          </div>
        </section>

        {/* FOCUSED CTA SECTION */}
        <section id="contact" className="py-20 md:py-28 relative z-10">
          <div className="max-w-5xl mx-auto px-6">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="rounded-3xl bg-white text-slate-900 p-6 sm:p-10 md:p-16 relative overflow-hidden shadow-[0_12px_40px_-15px_rgba(0,130,122,0.08)]"
            >
              {/* Background Image */}
              <div className="absolute inset-0 z-0 opacity-40 mix-blend-multiply" style={{ backgroundImage: 'url("/images/medical-bg.jpg")', backgroundSize: 'cover', backgroundPosition: 'center' }}></div>

              {/* Subtle corner gradient */}
              <div className="absolute -right-20 -bottom-20 w-80 h-80 bg-primary/10 rounded-full blur-3xl pointer-events-none z-0"></div>

              <div className="relative z-10 max-w-2xl bg-white/40 p-4 -m-4 rounded-2xl backdrop-blur-[2px]">
                <h2 className="text-2xl min-[400px]:text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 mb-4 leading-snug">
                  {t.cta_title}
                </h2>

                <p className="text-base text-slate-600 leading-relaxed mb-8 font-medium">
                  {t.cta_desc}
                </p>

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
                  <a href={`/${lang}/contact`} className="px-8 py-3.5 rounded-full bg-[#0d9488] text-white font-semibold text-sm hover:bg-[#3ea76b] transition-all text-center shadow-sm hover:shadow-md">
                    {t.cta_btn}
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        </section>
      </main>
    </div>
  );
}
