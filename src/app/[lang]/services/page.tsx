import { getDictionary } from "@/dictionaries";
import ServicesClient from "./client";

export default async function Page(props: { params: Promise<{ lang: string }> }) {
  const params = await props.params;
  const dict = await getDictionary(params.lang as 'en' | 'de');
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: "QODEVS",
    url: `https://qodevs.com/${params.lang}/services`,
    description: dict.meta.services_desc,
    areaServed: ["DE", "EU"],
    provider: { "@type": "Organization", name: "QODEVS", url: "https://qodevs.com" },
    serviceType: ["BSI TR-03161 security engineering", "DiGA Fast-Track", "SaMD architecture", "FHIR interoperability"],
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <ServicesClient dict={dict} lang={params.lang} />
    </>
  );
}
