import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const locales = ['en', 'de'];
const defaultLocale = 'en';

function getLocale(request: NextRequest) {
  // 1. A language the visitor picked earlier wins
  const saved = request.cookies.get('NEXT_LOCALE')?.value;
  if (saved && locales.includes(saved)) return saved;

  // 2. Otherwise the highest-ranked supported language in Accept-Language
  const acceptLanguage = request.headers.get('accept-language') ?? '';
  const ranked = acceptLanguage
    .split(',')
    .map((part) => {
      const [tag, q] = part.trim().split(';q=');
      return { lang: tag.slice(0, 2).toLowerCase(), q: q ? parseFloat(q) : 1 };
    })
    .sort((a, b) => b.q - a.q);
  return ranked.find((entry) => locales.includes(entry.lang))?.lang ?? defaultLocale;
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  
  // Exclude static files, API routes, and public files
  if (
    pathname.startsWith('/_next') ||
    pathname.startsWith('/api') ||
    pathname === '/icon' ||
    pathname === '/apple-icon' ||
    pathname.includes('.')
  ) {
    return NextResponse.next();
  }

  // Check if there is any supported locale in the pathname
  const pathnameHasLocale = locales.some(
    (locale) => pathname.startsWith(`/${locale}/`) || pathname === `/${locale}`
  );

  if (pathnameHasLocale) {
    // Remember the language the visitor is browsing in
    const response = NextResponse.next();
    response.cookies.set('NEXT_LOCALE', pathname.split('/')[1], { path: '/', maxAge: 60 * 60 * 24 * 365, sameSite: 'lax' });
    return response;
  }

  // Redirect if there is no locale
  const locale = getLocale(request);
  request.nextUrl.pathname = `/${locale}${pathname}`;
  
  return NextResponse.redirect(request.nextUrl);
}

export const config = {
  matcher: [
    '/((?!_next|api|icon|apple-icon|favicon.ico|robots.txt|sitemap.xml|.*\\..*).*)',
  ],
};
