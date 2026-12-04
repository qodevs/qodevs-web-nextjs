export const dynamic = 'force-static';
import { MetadataRoute } from 'next';

const baseUrl = 'https://qodevs.com';
const locales = ['en', 'de'] as const;

const routes: { path: string; lastModified: string; changeFrequency: MetadataRoute.Sitemap[number]['changeFrequency']; priority: number }[] = [
  { path: '', lastModified: '2026-12-03', changeFrequency: 'weekly', priority: 1 },
  { path: '/blog/bsi-tr-03161', lastModified: '2026-12-03', changeFrequency: 'monthly', priority: 0.95 },
  { path: '/services', lastModified: '2026-12-03', changeFrequency: 'weekly', priority: 0.9 },
  { path: '/blog', lastModified: '2026-12-03', changeFrequency: 'weekly', priority: 0.8 },
  { path: '/diga-fast-track', lastModified: '2026-12-03', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/about', lastModified: '2026-12-03', changeFrequency: 'monthly', priority: 0.7 },
  { path: '/contact', lastModified: '2026-12-03', changeFrequency: 'monthly', priority: 0.7 },
  { path: '/contact/meeting', lastModified: '2026-12-03', changeFrequency: 'monthly', priority: 0.6 },
  { path: '/careers', lastModified: '2026-12-03', changeFrequency: 'monthly', priority: 0.5 },
  { path: '/terms-of-service', lastModified: '2026-12-04', changeFrequency: 'yearly', priority: 0.2 },
  { path: '/regulatory-disclosure', lastModified: '2026-12-04', changeFrequency: 'yearly', priority: 0.3 },
  { path: '/security', lastModified: '2026-12-04', changeFrequency: 'yearly', priority: 0.3 },
  { path: '/privacy-policy', lastModified: '2026-12-04', changeFrequency: 'yearly', priority: 0.2 },
  { path: '/imprint', lastModified: '2026-12-04', changeFrequency: 'yearly', priority: 0.2 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  // One entry per locale, each listing every language version as an hreflang alternate
  return routes.flatMap(({ path, lastModified, changeFrequency, priority }) =>
    locales.map((locale) => ({
      url: `${baseUrl}/${locale}${path}`,
      lastModified: new Date(lastModified),
      changeFrequency,
      priority,
      alternates: {
        languages: {
          ...Object.fromEntries(locales.map((l) => [l, `${baseUrl}/${l}${path}`])),
          'x-default': `${baseUrl}/en${path}`,
        },
      },
    }))
  );
}
