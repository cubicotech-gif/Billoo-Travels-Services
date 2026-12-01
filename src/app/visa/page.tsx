import type { Metadata } from "next";
import Script from "next/script";
import VisaLanding from "@/components/visa/VisaLanding";
import { getRates, getVisaCountries } from "@/lib/visaServer";
import { SITE } from "@/lib/seo";
import { VISA_BRAND, VISA_FAQ } from "@/lib/visa";

export const revalidate = 300;

const TITLE = `${VISA_BRAND.full} — Online Visa Services from Pakistan`;
const DESCRIPTION =
  "Apply online for UK, USA, Schengen, Canada, China, Dubai, Thailand, Malaysia and 40+ more visas. Official government fees plus one flat USD 44 service fee, expert document checks and WhatsApp support from Billoo Travels, licensed since 1969.";
const URL = `${SITE.url}${VISA_BRAND.path}`;

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "visa services Pakistan",
    "online visa Pakistan",
    "visa agent Karachi",
    "UK visa from Pakistan",
    "Schengen visa Pakistan",
    "Dubai visa Pakistan",
    "VisaJet",
    "Billoo Travels visa",
  ],
  openGraph: { title: TITLE, description: DESCRIPTION, url: URL, siteName: SITE.name, locale: SITE.locale, type: "website" },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
  alternates: { canonical: URL },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: VISA_FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

export default async function VisaPage() {
  const [countries, rates] = await Promise.all([getVisaCountries(), getRates()]);
  return (
    <>
      <Script id="schema-visa-faq" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <VisaLanding countries={countries} rates={rates} />
    </>
  );
}
