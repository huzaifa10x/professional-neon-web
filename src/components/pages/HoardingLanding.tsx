import { DocLanding } from "@/components/pages/DocLanding";
import { hoardingServices, hoardingServicesHeading } from "@/content/hoarding-doc-page";
import type { LandingPage } from "@/content/landing";

/** /hoarding-dubai/, following the client document (Hoarding_PAGE). */
export function HoardingLanding({ page }: { page: LandingPage }) {
  return (
    <DocLanding
      page={page}
      services={hoardingServices}
      servicesHeading={hoardingServicesHeading}
      serviceName="Hoarding Design, Supply & Installation"
      masonryCards
    />
  );
}
