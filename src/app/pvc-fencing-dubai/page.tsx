import { FenceLanding } from "@/components/pages/FenceLanding";
import { landingMetadata } from "@/components/pages/ServiceLanding";
import { getLandingPage } from "@/content/landing";

const page = getLandingPage("pvc-fencing-dubai")!;

export const metadata = landingMetadata(page);

export default function Page() {
  return <FenceLanding page={page} />;
}
