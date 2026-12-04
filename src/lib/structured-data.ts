// JSON-LD for msgdrift.com. The @id values match the nodes sandsdx.com declares
// (src/lib/entity.ts in wpsands/sandsdx), so search engines and AI assistants
// merge them into one graph: msgdrift, created by Page Sands, published by SandsDX.
// URLs are fixed to production on purpose: an @id must not change with the deploy.

export const PERSON_ID = "https://pagesands.com/#person";
export const ORGANIZATION_ID = "https://sandsdx.com/#organization";
export const APP_ID = "https://msgdrift.com/#software";

// Hero link into sandsdx.com, using the site's utm pattern (source msgdrift, medium referral, campaign = placement).
export const GAP_MAP_HERO_URL =
  "https://sandsdx.com/engagements/?utm_source=msgdrift&utm_medium=referral&utm_campaign=hero#gap-map";

export const WEB_APPLICATION_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  "@id": APP_ID,
  name: "msgdrift",
  url: "https://msgdrift.com/",
  description:
    "Finds the pages on a company's website still selling the old story, by checking live copy against its positioning document or its own homepage.",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Any",
  browserRequirements: "Requires a modern web browser with JavaScript.",
  license: "https://opensource.org/licenses/MIT",
  isAccessibleForFree: true,
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  sameAs: ["https://github.com/wpsands/msgdrift"],
  creator: { "@type": "Person", "@id": PERSON_ID, name: "Page Sands", url: "https://pagesands.com/" },
  publisher: { "@type": "Organization", "@id": ORGANIZATION_ID, name: "SandsDX", url: "https://sandsdx.com/" },
} as const;

// Serialize for a <script type="application/ld+json"> tag. Escaping "<" keeps a
// string value from closing the script element early.
export function jsonLdScript(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
