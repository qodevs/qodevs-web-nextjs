"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const copy = {
  en: {
    nf: ["404", "Page not found", "The page you are looking for does not exist or has moved."],
    err: ["Error", "Something went wrong", "An unexpected error occurred. Please try again."],
    home: "Back to home",
    contact: "Contact us",
    retry: "Try again",
  },
  de: {
    nf: ["404", "Seite nicht gefunden", "Die gesuchte Seite existiert nicht oder wurde verschoben."],
    err: ["Fehler", "Etwas ist schiefgelaufen", "Es ist ein unerwarteter Fehler aufgetreten. Bitte versuchen Sie es erneut."],
    home: "Zur Startseite",
    contact: "Kontakt",
    retry: "Erneut versuchen",
  },
} as const;

export function StatusPage({ kind, onRetry }: { kind: "nf" | "err"; onRetry?: () => void }) {
  const pathname = usePathname() ?? "";
  const lang = pathname.split("/")[1] === "de" ? "de" : "en";
  const t = copy[lang];
  const [code, title, text] = t[kind];

  return (
    <main className="w-full pt-32 pb-24 bg-background min-h-[calc(100vh-20rem)] flex items-center">
      <div className="max-w-3xl mx-auto px-6 lg:px-12 flex flex-col gap-6">
        <span className="font-mono text-sm tracking-widest uppercase text-primary">{code}</span>
        <h1 className="text-4xl lg:text-5xl font-display font-bold tracking-tight text-foreground">{title}</h1>
        <p className="text-lg text-secondary leading-relaxed">{text}</p>
        <div className="flex flex-wrap gap-4 pt-2">
          {onRetry && (
            <button onClick={onRetry} className="px-7 py-3.5 rounded-full bg-primary text-white text-sm font-semibold hover:opacity-90 transition-opacity">
              {t.retry}
            </button>
          )}
          <Link href={`/${lang}`} className="px-7 py-3.5 rounded-full bg-primary text-white text-sm font-semibold hover:opacity-90 transition-opacity">
            {t.home}
          </Link>
          <Link href={`/${lang}/contact`} className="px-7 py-3.5 rounded-full border border-border text-foreground text-sm font-semibold hover:border-primary transition-colors">
            {t.contact}
          </Link>
        </div>
      </div>
    </main>
  );
}
