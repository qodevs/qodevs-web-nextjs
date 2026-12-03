"use client";

import { useState, useSyncExternalStore } from "react";
import type { Dictionary } from "@/dictionaries";
import { CookieSettingsButton, useCookieConsent } from "@/components/layout/CookieConsent";

// Follows the site's light/dark switch (the "dark" class on <html>)
function subscribeTheme(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
  return () => observer.disconnect();
}

// Cal.com booking embed, loaded only after cookie consent (or on explicit request for this visit)
export default function BookingCalendar({ t, bookingUrl }: { t: Dictionary["contact_page"]; bookingUrl: string | null }) {
  const consented = useCookieConsent();
  const [loadOnce, setLoadOnce] = useState(false);
  const isDark = useSyncExternalStore(subscribeTheme, () => document.documentElement.classList.contains("dark"), () => false);

  if (!bookingUrl) {
    return <p className="text-sm text-muted-foreground">{t.booking_unconfigured}</p>;
  }

  return (
    <>
      {consented || loadOnce ? (
        <iframe
          src={`${bookingUrl}?embed=true&layout=month_view&theme=${isDark ? "dark" : "light"}`}
          title={t.booking_frame_title}
          className="w-full h-[760px] rounded-md border-0 bg-transparent"
        />
      ) : (
        <div className="rounded-md border border-border bg-background p-6 space-y-4">
          <p className="text-sm text-muted-foreground leading-relaxed">{t.booking_consent}</p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <button type="button" onClick={() => setLoadOnce(true)} className="px-4 py-2.5 rounded-full bg-primary text-white text-[13px] font-semibold hover:opacity-90 transition-opacity">
              {t.booking_load}
            </button>
            <CookieSettingsButton label={t.booking_cookie_settings} className="text-xs font-semibold text-primary hover:underline" />
          </div>
        </div>
      )}
      <a className="inline-block mt-3 text-xs font-semibold text-primary hover:underline" href={bookingUrl} target="_blank" rel="noopener noreferrer">
        {t.booking_open} ↗
      </a>
    </>
  );
}
