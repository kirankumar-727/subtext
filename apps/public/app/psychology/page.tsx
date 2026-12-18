import { PillarPage } from "@/components/pillar-page";
import { buildLandingMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://subtext.media";
export const metadata = buildLandingMetadata(
  "Psychology",
  "Human behaviour, cognitive biases and consumer psychology examined with evidence and restraint.",
  "/psychology",
  siteUrl,
);

export default function Page() {
  return <PillarPage pillar="psychology" />;
}
