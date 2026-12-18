import { PillarPage } from "@/components/pillar-page";
import { buildLandingMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://subtext.media";
export const metadata = buildLandingMetadata(
  "History",
  "Empires, heritage, archaeology and sacred places—research-driven history from Subtext Media.",
  "/history",
  siteUrl,
);

export default function Page() {
  return <PillarPage pillar="history" />;
}
