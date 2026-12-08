import { landingMetadata, ServiceLanding } from "@/components/pages/ServiceLanding";
import { getLandingPage } from "@/content/landing";

const page = getLandingPage("construction-fencing-dubai")!;

export const metadata = landingMetadata(page);

export default function Page() {
  return <ServiceLanding page={page} />;
}
