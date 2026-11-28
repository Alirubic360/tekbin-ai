// schema.org JSON-LD builders. Only facts that are true and visible on the page: no ratings, reviews, prices
// for services, or claims about results.
import { site, type Lang } from "@/lib/site";

const provider = { "@type": "Organization", name: site.name, url: site.url };

export function serviceSchema(o: { name: string; description: string; path: string; lang: Lang }) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: o.name,
    description: o.description,
    url: `${site.url}${o.path}`,
    inLanguage: o.lang,
    provider,
  };
}

export function webAppSchema(o: { name: string; description: string; path: string; lang: Lang }) {
  return {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: o.name,
    description: o.description,
    url: `${site.url}${o.path}`,
    inLanguage: o.lang,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Any (web browser)",
    isAccessibleForFree: true,
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    publisher: provider,
  };
}
