import { getDictionary } from "@/dictionaries";
import { LegalDocument } from "@/components/sections/LegalDocument";

export default async function RegulatoryDisclosurePage(props: { params: Promise<{ lang: string }> }) {
  const { lang } = await props.params;
  const dict = await getDictionary(lang as "en" | "de");
  return <LegalDocument t={dict.regulatory} />;
}
