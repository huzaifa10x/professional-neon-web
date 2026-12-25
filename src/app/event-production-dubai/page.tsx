import { EventLanding } from "@/components/pages/EventLanding";
import { landingMetadata } from "@/components/pages/ServiceLanding";
import { getLandingPage } from "@/content/landing";

const page = getLandingPage("event-production-dubai")!;

export const metadata = landingMetadata(page);

export default function Page() {
  return <EventLanding page={page} />;
}
