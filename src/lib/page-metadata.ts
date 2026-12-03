import type { Metadata } from "next";
import { getDictionary } from "@/dictionaries";

type Props = { params: Promise<{ lang: string }> };

// Builds a localized generateMetadata for a route under /[lang]
export function pageMetadata(key: string, path: string) {
  return async function generateMetadata(props: Props): Promise<Metadata> {
    const { lang } = await props.params;
    const dict = await getDictionary(lang as 'en' | 'de');
    const meta = dict.meta as Record<string, string>;
    return {
      title: meta[`${key}_title`],
      description: meta[`${key}_desc`],
      alternates: {
        canonical: `/${lang}${path}`,
        languages: { en: `/en${path}`, de: `/de${path}` },
      },
    };
  };
}
