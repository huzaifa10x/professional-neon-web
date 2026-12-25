import { HoardingLanding } from "@/components/pages/HoardingLanding";
import { landingMetadata } from "@/components/pages/ServiceLanding";
import { getLandingPage } from "@/content/landing";

const page = getLandingPage("hoarding-dubai")!;

export const metadata = landingMetadata(page);

export default function Page() {
  return <HoardingLanding page={page} />;
}
