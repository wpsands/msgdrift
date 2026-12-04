import { describe, expect, it } from "vitest";
import {
  APP_ID,
  GAP_MAP_HERO_URL,
  ORGANIZATION_ID,
  PERSON_ID,
  WEB_APPLICATION_JSON_LD,
  jsonLdScript,
} from "./structured-data";

describe("WebApplication JSON-LD", () => {
  const parsed = JSON.parse(jsonLdScript(WEB_APPLICATION_JSON_LD));

  it("is valid JSON with a schema.org context and type", () => {
    expect(parsed["@context"]).toBe("https://schema.org");
    expect(parsed["@type"]).toBe("WebApplication");
    expect(parsed["@id"]).toBe(APP_ID);
    expect(parsed.url).toBe("https://msgdrift.com/");
  });

  it("names Page Sands as creator and SandsDX as publisher by the @ids sandsdx.com uses", () => {
    expect(parsed.creator).toMatchObject({ "@type": "Person", "@id": PERSON_ID, name: "Page Sands" });
    expect(parsed.creator.url).toMatch(/^https:\/\//);
    expect(parsed.publisher).toMatchObject({ "@type": "Organization", "@id": ORGANIZATION_ID, name: "SandsDX" });
    expect(PERSON_ID).toBe("https://pagesands.com/#person");
    expect(ORGANIZATION_ID).toBe("https://sandsdx.com/#organization");
  });

  it("is free and keeps copy free of em and en dashes", () => {
    expect(parsed.offers).toEqual({ "@type": "Offer", price: "0", priceCurrency: "USD" });
    expect(parsed.description).not.toMatch(/[–—]/);
  });

  it("escapes < so a value cannot close the script tag", () => {
    expect(jsonLdScript({ a: "</script><b>" })).not.toContain("</script>");
    expect(JSON.parse(jsonLdScript({ a: "</script>" }))).toEqual({ a: "</script>" });
  });
});

describe("hero link to the Gap Map", () => {
  it("follows the msgdrift utm pattern and lands on the Gap Map card", () => {
    const u = new URL(GAP_MAP_HERO_URL);
    expect(u.origin + u.pathname).toBe("https://sandsdx.com/engagements/");
    expect(u.searchParams.get("utm_source")).toBe("msgdrift");
    expect(u.searchParams.get("utm_medium")).toBe("referral");
    expect(u.searchParams.get("utm_campaign")).toBe("hero");
    expect(u.hash).toBe("#gap-map");
  });
});
