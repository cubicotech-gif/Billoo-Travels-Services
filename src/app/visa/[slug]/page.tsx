import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Script from "next/script";
import VisaCountryView from "@/components/visa/VisaCountryView";
import { getRates, getVisaCountries } from "@/lib/visaServer";
import { SITE } from "@/lib/seo";
import { VISA_BRAND } from "@/lib/visa";
import { VISA_SEED } from "@/lib/visaCatalog";

export const revalidate = 300;
// countries added later in admin are rendered on first visit
export const dynamicParams = true;

export function generateStaticParams() {
  return VISA_SEED.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const c = (await getVisaCountries()).find((x) => x.slug === params.slug);
  if (!c) return {};
  const title = `${c.name} Visa for Pakistanis — Apply Online | ${VISA_BRAND.full}`;
  const description = `Apply for your ${c.name} ${c.kind.toLowerCase()} from Pakistan. Document checklist, processing time (${c.processing || "on request"}), clear fees and expert help from Billoo Travels.`;
  const url = `${SITE.url}/visa/${c.slug}`;
  return {
    title,
    description,
    openGraph: { title, description, url, siteName: SITE.name, locale: SITE.locale, type: "website" },
    alternates: { canonical: url },
  };
}

export default async function VisaCountryPage({ params }: { params: { slug: string } }) {
  const [all, rates] = await Promise.all([getVisaCountries(), getRates()]);
  const country = all.find((c) => c.slug === params.slug);
  if (!country) notFound();

  const sameRegion = all.filter((c) => c.slug !== country.slug && c.region === country.region);
  const related = [...sameRegion, ...all.filter((c) => c.popular && c.slug !== country.slug && c.region !== country.region)].slice(0, 4);

  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE.url },
      { "@type": "ListItem", position: 2, name: VISA_BRAND.full, item: `${SITE.url}/visa` },
      { "@type": "ListItem", position: 3, name: `${country.name} visa`, item: `${SITE.url}/visa/${country.slug}` },
    ],
  };

  return (
    <>
      <Script id={`schema-visa-${country.slug}`} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <VisaCountryView country={country} related={related.map((r) => ({ ...r, docGroups: [], typeExtras: {}, documents: [], notes: [], sources: [] }))} rates={rates} />
    </>
  );
}
