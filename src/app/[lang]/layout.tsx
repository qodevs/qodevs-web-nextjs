import type { Metadata } from "next";
import localFont from "next/font/local";
import { MessageCircle } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CookieBanner } from "@/components/layout/CookieConsent";
import Link from "next/link";
import "../globals.css";

// Self-hosted (latin subset, variable weight) so builds don't fetch from Google Fonts.
const geistSans = localFont({
  src: "../../fonts/geist-latin.woff2",
  variable: "--font-geist-sans",
  weight: "100 900",
  display: "swap",
});

const geistMono = localFont({
  src: "../../fonts/geist-mono-latin.woff2",
  variable: "--font-geist-mono",
  weight: "100 900",
  display: "swap",
});

const spaceGrotesk = localFont({
  src: "../../fonts/space-grotesk-latin.woff2",
  variable: "--font-space-grotesk",
  weight: "300 700",
  display: "swap",
});

export async function generateMetadata(props: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await props.params;
  const dict = await getDictionary(lang as 'en' | 'de');
  const title = dict.meta.home_title;
  const description = dict.meta.home_desc;
  return {
    metadataBase: new URL('https://qodevs.com'),
    title: {
      default: title,
      template: "%s | QODEVS"
    },
    description,
    keywords: ["BSI TR-03161", "TR-03161", "DiGA", "DiPA", "BSI Certification", "Medical Software", "MDR Compliance", "IEC 62304", "ISO 13485", "Digital Health", "SaMD", "Health App Development"],
    authors: [{ name: "QODEVS Teknoloji Tic. ve San. Ltd. Şti." }],
    creator: "QODEVS",
    alternates: {
      canonical: `/${lang}`,
      languages: { en: '/en', de: '/de' },
    },
    openGraph: {
      type: "website",
      locale: lang === 'de' ? 'de_DE' : 'en_US',
      url: `https://qodevs.com/${lang}`,
      title,
      description,
      siteName: "QODEVS",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
  };
}

import { getDictionary } from "@/dictionaries";

export async function generateStaticParams() {
  return [{ lang: 'en' }, { lang: 'de' }];
}

export default async function RootLayout(
  props: { children: React.ReactNode, params: Promise<{ lang: string }> }
) {
  const params = await props.params;
  const { lang } = params;
  const { children } = props;
  const dict = await getDictionary(lang as 'en' | 'de');
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      name: "QODEVS",
      legalName: "QODEVS Teknoloji Tic. ve San. LTD ŞTİ",
      url: "https://qodevs.com",
      logo: "https://qodevs.com/logo-final.png",
      email: "info@qodevs.com",
      address: { "@type": "PostalAddress", addressLocality: "Pamukkale/Denizli", addressCountry: "TR" },
    },
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: "QODEVS",
      url: `https://qodevs.com/${lang}`,
      inLanguage: lang,
    },
  ];
  return (
    <html
      lang={lang}
      className={`${geistSans.variable} ${geistMono.variable} ${spaceGrotesk.variable} antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-screen bg-background text-foreground transition-colors duration-300 flex flex-col">
        <script
          suppressHydrationWarning
          dangerouslySetInnerHTML={{
            __html: `
                                          try {
                if (localStorage.theme === 'dark') {
                  document.documentElement.classList.add('dark');
                } else {
                  document.documentElement.classList.remove('dark');
                }
              } catch (_) {}
            `,
          }}
        />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:bg-primary focus:text-white focus:px-4 focus:py-2 focus:rounded"
        >
          {dict.footer.skip}
        </a>
        <Navbar lang={lang} dict={dict.nav} />
        <div id="main-content" tabIndex={-1} className="flex-1 w-full outline-none">
          {children}
        </div>
        <Footer lang={lang} dict={dict.footer} />
        <CookieBanner lang={lang} dict={dict.cookie} />

        {/* Floating Mobile Contact Button */}
        <Link href={`/${lang}/contact`} aria-label={dict.nav.contact} className="md:hidden fixed bottom-6 right-6 z-50 bg-primary text-white w-14 h-14 rounded-full shadow-xl flex items-center justify-center hover:scale-105 active:scale-95 transition-all">
          <MessageCircle className="w-6 h-6 text-white" strokeWidth={1.75} />
        </Link>
      </body>
    </html>
  );
}
