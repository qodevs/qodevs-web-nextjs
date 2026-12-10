import Link from "next/link";
import { getDictionary } from "@/dictionaries";
import { getBookingUrl } from "@/lib/booking-config";
import BookingCalendar from "@/components/sections/BookingCalendar";

export default async function Page(props: { params: Promise<{ lang: string }> }) {
  const { lang } = await props.params;
  const dict = await getDictionary(lang as "en" | "de");
  const t = dict.contact_page;

  return (
    <main className="w-full pt-20 bg-background min-h-[calc(100vh-20rem)]">
      <div className="w-full max-w-4xl mx-auto px-6 lg:px-12 pt-12 lg:pt-16 pb-20">
        <Link href={`/${lang}/contact`} className="text-sm font-semibold text-primary hover:underline">
          {t.booking_back}
        </Link>
        <div className="mt-6 mb-8">
          <span className="text-xs uppercase tracking-widest font-semibold text-primary block mb-1">{t.cal_tag}</span>
          <h1 className="text-3xl lg:text-5xl font-display font-bold tracking-tight text-foreground">{t.booking_title}</h1>
          <p className="text-base text-muted-foreground mt-3 max-w-2xl leading-relaxed">{t.booking_desc}</p>
        </div>
        <div className="bg-card rounded-2xl p-4 sm:p-8">
          <BookingCalendar t={t} bookingUrl={getBookingUrl(lang)} />
        </div>
      </div>
    </main>
  );
}
