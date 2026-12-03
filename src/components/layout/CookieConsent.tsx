"use client";

import type { Dictionary } from "@/dictionaries";
import Link from "next/link";
import { useEffect, useState, useSyncExternalStore } from "react";
import { AnimatePresence, motion } from "framer-motion";

const STORAGE_KEY = "qodevs-consent";
const OPEN_EVENT = "qodevs:cookie-settings";
const CHANGE_EVENT = "qodevs:consent-change";
const GA_ID = process.env.NEXT_PUBLIC_GA_ID;

type Consent = "granted" | "denied";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

// Fallback for when browser storage is blocked, so the banner still closes for this visit
let memoryConsent: Consent | null = null;

function readConsent(): Consent | null {
  try {
    const value = localStorage.getItem(STORAGE_KEY);
    return value === "granted" || value === "denied" ? value : memoryConsent;
  } catch {
    return memoryConsent;
  }
}

function writeConsent(value: Consent) {
  memoryConsent = value;
  try {
    localStorage.setItem(STORAGE_KEY, value);
  } catch {}
}

// Google Analytics is only injected after explicit consent.
function loadAnalytics() {
  if (!GA_ID || document.getElementById("ga-script")) return;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    // gtag.js expects the raw arguments object
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer!.push(arguments);
  };
  window.gtag("js", new Date());
  window.gtag("config", GA_ID, { anonymize_ip: true });

  const script = document.createElement("script");
  script.id = "ga-script";
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
  document.head.appendChild(script);
}

function revokeAnalytics() {
  window.gtag?.("consent", "update", { analytics_storage: "denied" });
  // Remove cookies GA may already have set for this domain
  document.cookie.split(";").forEach((cookie) => {
    const name = cookie.split("=")[0].trim();
    if (name.startsWith("_ga")) {
      document.cookie = `${name}=; Max-Age=0; path=/`;
      document.cookie = `${name}=; Max-Age=0; path=/; domain=.${location.hostname.replace(/^www\./, "")}`;
    }
  });
}

function subscribe(onChange: () => void) {
  window.addEventListener("storage", onChange);
  window.addEventListener(CHANGE_EVENT, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(CHANGE_EVENT, onChange);
  };
}

// True once the visitor has accepted cookies; used to gate third-party embeds.
export function useCookieConsent(): boolean {
  return useSyncExternalStore(subscribe, () => readConsent() === "granted", () => false);
}

export function CookieBanner({ lang, dict }: { lang: string, dict: Dictionary["cookie"] }) {
  // "pending" on the server so nothing renders until the stored choice is known
  const consent = useSyncExternalStore(subscribe, () => readConsent() ?? "none", () => "pending");
  const [reopened, setReopened] = useState(false);
  const isOpen = reopened || consent === "none";

  useEffect(() => {
    if (consent === "granted") loadAnalytics();
  }, [consent]);

  useEffect(() => {
    const open = () => setReopened(true);
    window.addEventListener(OPEN_EVENT, open);
    return () => window.removeEventListener(OPEN_EVENT, open);
  }, []);

  const decide = (value: Consent) => {
    writeConsent(value);
    if (value === "denied") revokeAnalytics();
    window.dispatchEvent(new Event(CHANGE_EVENT));
    setReopened(false);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-live="polite"
          aria-labelledby="cookie-title"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 24 }}
          transition={{ duration: 0.35, ease: "easeOut" }}
          className="fixed bottom-4 left-4 right-4 sm:right-auto sm:max-w-[440px] z-[60] bg-card text-foreground border border-border shadow-[0_12px_40px_-12px_rgba(0,130,122,0.25)]"
        >
          <div className="h-1 w-full bg-primary" />
          <div className="p-6 flex flex-col gap-4">
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-primary" />
              <span className="font-label-regulatory text-label-regulatory uppercase tracking-widest text-secondary font-bold">{dict.tag}</span>
            </div>
            <h2 id="cookie-title" className="text-lg font-bold tracking-tight">{dict.title}</h2>
            <p className="text-[13px] text-muted-foreground leading-relaxed">
              {dict.text}{" "}
              <Link href={`/${lang}/privacy-policy`} className="text-primary font-semibold hover:underline">{dict.policy}</Link>
            </p>
            <div className="grid grid-cols-2 gap-3 pt-1">
              <button
                type="button"
                onClick={() => decide("denied")}
                className="px-4 py-2.5 rounded-full bg-foreground text-background text-[13px] font-semibold hover:opacity-90 transition-opacity"
              >
                {dict.reject}
              </button>
              <button
                type="button"
                onClick={() => decide("granted")}
                className="px-4 py-2.5 rounded-full bg-primary text-white text-[13px] font-semibold hover:opacity-90 transition-opacity"
              >
                {dict.accept}
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function CookieSettingsButton({ label, className }: { label: string, className?: string }) {
  return (
    <button type="button" onClick={() => window.dispatchEvent(new Event(OPEN_EVENT))} className={className}>
      {label}
    </button>
  );
}
