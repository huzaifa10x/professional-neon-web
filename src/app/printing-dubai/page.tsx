import { PrintingLanding } from "@/components/pages/PrintingLanding";
import { landingMetadata } from "@/components/pages/ServiceLanding";
import { getLandingPage } from "@/content/landing";

const page = getLandingPage("printing-dubai")!;

export const metadata = landingMetadata(page);

export default function Page() {
  return <PrintingLanding page={page} />;
}
