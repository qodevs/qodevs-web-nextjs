"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { BadgeCheck, CheckCircle2, ChevronDown, ClipboardCheck, Shield, ShieldCheck, Users, type LucideIcon } from "lucide-react";

// Keys are the "icon" values in the dictionaries' contact_page.faqs
const FAQ_ICONS: Record<string, LucideIcon> = {
  verified_user: ShieldCheck,
  shield: Shield,
  verified: BadgeCheck,
  assignment_turned_in: ClipboardCheck,
  groups: Users,
};
import type { Dictionary } from "@/dictionaries";

type FormStatus = "idle" | "sending" | "success" | "error";

export default function ContactClient({
  dict,
  lang,
  formEnabled,
}: {
  dict: Dictionary;
  lang: string;
  formEnabled: boolean;
}) {
  const t = dict.contact_page;
  const [status, setStatus] = useState<FormStatus>("idle");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...Object.fromEntries(new FormData(form)), lang }),
      });
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }
  return (
    <main className="w-full pt-20 bg-background min-h-[calc(100vh-20rem)]">
      <div className="relative overflow-hidden">
        <div className="absolute -top-40 right-1/4 w-96 h-96 bg-primary-fixed/20 rounded-full blur-3xl pointer-events-none -z-10"></div>
        <div className="absolute top-80 -left-20 w-80 h-80 bg-tertiary-fixed/15 rounded-full blur-3xl pointer-events-none -z-10"></div>
        <div className="w-full max-w-7xl mx-auto px-6 lg:px-12 pt-16 lg:pt-20 pb-16">
{/* Direct scheduling banner: whole card is the link */}
<Link
  href={`/${lang}/contact/meeting`}
  className="group mb-12 lg:mb-16 flex flex-col sm:flex-row sm:items-center justify-between gap-4 sm:gap-8 p-5 sm:p-6 rounded-lg bg-card border border-primary/30 hover:border-primary transition-colors"
>
<div className="space-y-1.5">
<span className="text-xs uppercase tracking-wider font-semibold text-primary block">{t.cal_tag}</span>
<p className="text-sm text-muted-foreground leading-relaxed max-w-2xl">{t.cal_desc}</p>
</div>
<span className="shrink-0 inline-flex items-center justify-center px-5 py-2.5 rounded-md bg-primary text-white text-sm font-semibold group-hover:bg-primary/90 transition-colors">
  {t.cal_btn}
</span>
</Link>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
{/* BEGIN: LeftInfoColumn */}
<section className="lg:col-span-5 space-y-10">
{/* Headline & Context */}
<div className="space-y-4">
<h1 className="text-4xl lg:text-5xl font-display font-bold tracking-tight text-foreground leading-[1.12]">
              {t.title.split("\n").map((line: string, i: number) => <span key={i}>{line}<br/></span>)}
            </h1>
<p className="text-base lg:text-lg text-muted-foreground font-normal leading-relaxed max-w-md">
              {t.desc}
            </p>
</div>
<hr className="border-border w-full max-w-md"/>
{/* Clean Direct Contact Details */}
<div className="space-y-6 max-w-md text-sm">
{/* Direct Email Block */}
<div>
<span className="block text-xs uppercase tracking-wider text-muted-foreground/70 font-medium mb-1">{t.email_label}</span>
<div className="flex items-center space-x-3">
<a className="text-foreground font-semibold text-lg hover:text-primary transition-colors" href="mailto:info@qodevs.com">
                  info@qodevs.com
                </a>
<button className="text-xs px-2.5 py-1 text-muted-foreground bg-muted hover:bg-muted/80 rounded border border-border transition-colors" onClick={(e) => { navigator.clipboard.writeText('info@qodevs.com'); e.currentTarget.textContent = t.copied; }} title={t.copy_title} type="button">
                  {t.copy}
                </button>
</div>
</div>
{/* Engineering Hub Block */}
<div>
<span className="block text-xs uppercase tracking-wider text-muted-foreground/70 font-medium mb-1">{t.location_title}</span>
<p className="text-foreground font-medium">
                {t.location_value} <span className="text-muted-foreground/70 font-normal text-xs ml-1">(GMT+3)</span>
</p>
</div>

</div>
{/* Compliance Baseline */}
<div className="flex items-center space-x-2 text-xs text-muted-foreground pt-2">
<span className="w-1.5 h-1.5 rounded-full bg-emerald-500 inline-block"></span>
<span>{t.strict_nda}</span>
</div>
</section>
{/* END: LeftInfoColumn */}
{/* BEGIN: RightFormColumn */}
<section className="lg:col-span-7 space-y-8">
{formEnabled ? (
<div className="bg-card rounded-2xl p-8 sm:p-10 lg:p-12" id="contact-form">
{/* Form Card Header */}
<div className="mb-8">
<span className="text-xs uppercase tracking-widest font-semibold text-primary block mb-1">{t.inquiry_portal}</span>
<h2 className="text-2xl lg:text-3xl font-display font-bold text-foreground">{t.send_msg_title}</h2>
<p className="text-sm text-muted-foreground mt-1.5">{t.send_msg_desc}</p>
</div>
{/* Contact Form */}
{status === "success" ? (
<div role="status" className="py-10 flex flex-col items-start gap-4">
<span className="w-12 h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center">
<CheckCircle2 className="w-6 h-6" />
</span>
<h3 className="text-xl font-bold text-foreground">{t.f_success_title}</h3>
<p className="text-sm text-muted-foreground leading-relaxed max-w-md">{t.f_success_desc}</p>
<button type="button" onClick={() => setStatus("idle")} className="text-sm font-semibold text-primary hover:underline">
{t.f_send_another}
</button>
</div>
) : (
<form className="space-y-6" method="POST" onSubmit={handleSubmit}>
{/* Honeypot field for bots, hidden from people and screen readers */}
<div aria-hidden="true" className="absolute -left-[9999px] w-px h-px overflow-hidden">
<label htmlFor="website">Website</label>
<input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
</div>
{/* Two-column: Name & Work Email */}
<div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
<div>
<label className="block text-xs font-semibold text-foreground tracking-wide mb-1.5 uppercase" htmlFor="fullName">
                    {t.f_name_label} <span className="text-rose-500">*</span>
</label>
<input className="w-full px-3.5 py-2.5 text-sm bg-background rounded-md border border-border text-foreground placeholder-muted-foreground/50 focus:bg-background focus:border-primary transition-all outline-none" id="fullName" name="fullName" placeholder={t.f_name_placeholder} required type="text"/>
</div>
<div>
<label className="block text-xs font-semibold text-foreground tracking-wide mb-1.5 uppercase" htmlFor="workEmail">
                    {t.f_email_label} <span className="text-rose-500">*</span>
</label>
<input className="w-full px-3.5 py-2.5 text-sm bg-background rounded-md border border-border text-foreground placeholder-muted-foreground/50 focus:bg-background focus:border-primary transition-all outline-none" id="workEmail" name="workEmail" placeholder={t.f_email_placeholder} required type="email"/>
</div>
</div>
{/* Inquiry Type / Focus Selection Buttons */}
<div>
<label className="block text-xs font-semibold text-foreground tracking-wide mb-2 uppercase">
                  {t.f_type_label}
                </label>
<div aria-label={t.f_type_label} className="grid grid-cols-2 sm:grid-cols-4 gap-2.5" role="radiogroup">
{t.f_types.map((type, i) => (
<label key={type.value} className="cursor-pointer">
<input defaultChecked={i === 0} className="peer sr-only" name="engagementType" type="radio" value={type.value}/>
<div className="h-full px-3 py-2.5 rounded-md border border-border text-center text-xs font-medium text-muted-foreground hover:border-primary/50 peer-checked:border-primary peer-checked:bg-primary/10 peer-checked:text-primary transition-all flex items-center justify-center">
                      {type.label}
                    </div>
</label>
))}
</div>
</div>
{/* Project Overview Textarea */}
<div>
<label className="block text-xs font-semibold text-foreground tracking-wide mb-1.5 uppercase" htmlFor="projectOverview">
                  {t.f_overview_label} <span className="text-rose-500">*</span>
</label>
<textarea className="w-full px-3.5 py-2.5 text-sm bg-background rounded-md border border-border text-foreground placeholder-muted-foreground/50 focus:bg-background focus:border-primary transition-all outline-none resize-y" id="projectOverview" name="projectOverview" placeholder={t.f_overview_placeholder} required rows={4}></textarea>
</div>
{/* Submit CTA Button */}
<div>
{status === "error" && (
<p role="alert" className="mb-4 px-3.5 py-3 rounded-md border border-rose-500/40 bg-rose-500/10 text-sm text-rose-600 dark:text-rose-400">
{t.f_error}
</p>
)}
<button disabled={status === "sending"} className="w-full py-3.5 px-6 rounded-md bg-primary hover:bg-primary/90 disabled:opacity-60 disabled:cursor-wait text-white text-sm font-semibold tracking-wide flex items-center justify-center space-x-2 transition-all shadow-sm" type="submit">
<span>{status === "sending" ? t.f_sending : t.f_submit_btn}</span>
<svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
<path d="M14 5l7 7m0 0l-7 7m7-7H3" strokeLinecap="round" strokeLinejoin="round"></path>
</svg>
</button>
</div>
{/* Trust / Privacy Disclaimer */}
<p className="text-center text-xs text-muted-foreground/70 pt-1">
                {t.f_disclaimer}
              </p>
</form>
)}
</div>
) : (
<div className="bg-card rounded-2xl p-8 sm:p-10 lg:p-12 space-y-4" id="booking">
<span className="text-xs uppercase tracking-widest font-semibold text-primary block">{t.cal_tag}</span>
<h2 className="text-2xl lg:text-3xl font-display font-bold text-foreground">{t.booking_title}</h2>
<p className="text-sm text-muted-foreground leading-relaxed">{t.booking_cta_desc}</p>
<Link href={`/${lang}/contact/meeting`} className="inline-block px-6 py-3 rounded-md bg-primary text-white text-sm font-semibold hover:bg-primary/90 transition-colors">
{t.booking_cta_btn}
</Link>
</div>
)}
</section>
</div>
</div>
</div>
      <section className="max-w-7xl mx-auto px-6 lg:px-12 py-16 lg:py-24">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="font-label-regulatory text-label-regulatory uppercase tracking-widest text-[#0f766e] font-semibold">
            {t.faq_tag}
          </span>
          <h2 className="font-headline-lg text-3xl lg:text-4xl text-on-surface mt-2 font-bold tracking-tight">
            {t.faq_title}
          </h2>
          <p className="font-body-md text-body-md text-on-surface-variant mt-3 leading-relaxed">
            {t.faq_desc}
          </p>
        </div>
        <div className="max-w-4xl mx-auto flex flex-col gap-4">
          {t.faqs.map((faq, i) => {
            const FaqIcon = FAQ_ICONS[faq.icon] ?? ShieldCheck;
            return (
            <details
              key={faq.q}
              open={i === 0}
              className="group bg-surface-container-lowest rounded-sm border border-transparent hover:border-[#0d9488]/50 transition-all overflow-hidden"
            >
              <summary className="flex items-center justify-between gap-4 p-6 cursor-pointer list-none select-none">
                <div className="flex items-center gap-4">
                  <div className="w-9 h-9 rounded-full bg-primary text-white flex items-center justify-center shrink-0 border border-primary">
                    <FaqIcon className="w-[18px] h-[18px]" strokeWidth={1.75} />
                  </div>
                  <h3 className="font-headline-sm text-lg font-semibold text-on-surface">
                    {faq.q}
                  </h3>
                </div>
                <ChevronDown className="w-5 h-5 text-muted-foreground group-open:rotate-180 transition-transform shrink-0" />
              </summary>
              <div className="px-6 pb-6 pt-1 text-on-surface-variant text-body-md leading-relaxed border-t border-border/50">
                <p className="mt-3">
                  {faq.a}
                </p>
                {faq.link && (
                  <a href={`/${lang}${faq.link}`} className="inline-block mt-4 text-sm font-semibold text-primary hover:underline">
                    {dict.tr_spotlight.btn_primary} →
                  </a>
                )}
              </div>
            </details>
          );
          })}
        </div>
      </section>
    </main>
  );
}
