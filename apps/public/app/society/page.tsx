import { PillarPage } from "@/components/pillar-page";
import { buildLandingMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://subtext.media";
export const metadata = buildLandingMetadata(
  "Society",
  "Important contemporary developments explained with context, relevance and depth.",
  "/society",
  siteUrl,
);

export default function Page() {
  return <PillarPage pillar="society" />;
}
