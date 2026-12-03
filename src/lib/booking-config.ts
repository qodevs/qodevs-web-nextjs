import "server-only";

// Feature switches for the contact page, read from the environment.
//
// CONTACT_FORM_ENABLED  "false" | "0" | "off" hides the inquiry form and disables
//                       POST /api/contact. Anything else (or unset) keeps it on.
// BOOKING_CAL_LINK      Cal.com (open source) booking link, e.g. "qodevs/intro-call".
// BOOKING_CAL_ORIGIN    Optional. Your self-hosted Cal.com origin; defaults to https://cal.com.
//
// The calendar/booking block is always rendered on the contact page. If
// BOOKING_CAL_LINK is missing it shows an email fallback instead of the widget.

export function isContactFormEnabled(): boolean {
  const raw = process.env.CONTACT_FORM_ENABLED?.trim().toLowerCase();
  return !(raw === "false" || raw === "0" || raw === "off" || raw === "no");
}

export function getBookingUrl(): string | null {
  const link = process.env.BOOKING_CAL_LINK?.trim().replace(/^\/+|\/+$/g, "");
  if (!link) return null;
  const origin = (process.env.BOOKING_CAL_ORIGIN?.trim() || "https://cal.com").replace(/\/+$/, "");
  return `${origin}/${link}`;
}
