import { describe, expect, it } from "vitest";
import { buildLandingMetadata, buildLandingSitemapEntries } from "@/lib/seo";

describe("public landing-page SEO", () => {
  const siteUrl = "https://subtext-public.vercel.app";

  it("assigns each landing page its own canonical and social metadata", () => {
    const metadata = buildLandingMetadata(
      "History",
      "Research-driven history stories.",
      "/history",
      siteUrl,
    );

    expect(metadata.alternates?.canonical).toBe("/history");
    expect(metadata.robots).toEqual({ index: true, follow: true });
    expect(metadata.openGraph).toMatchObject({
      type: "website",
      url: new URL("/history", siteUrl),
      title: "History — Subtext Media",
      description: "Research-driven history stories.",
    });
    expect(metadata.twitter).toMatchObject({
      card: "summary",
      title: "History — Subtext Media",
    });
  });

  it("includes all indexable landing pages in the sitemap", () => {
    const entries = buildLandingSitemapEntries(siteUrl);

    expect(entries.map((entry) => entry.url)).toEqual([
      "https://subtext-public.vercel.app/history",
      "https://subtext-public.vercel.app/business",
      "https://subtext-public.vercel.app/psychology",
      "https://subtext-public.vercel.app/society",
      "https://subtext-public.vercel.app/about",
    ]);
  });
});
