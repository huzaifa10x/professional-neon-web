import { DocLanding } from "@/components/pages/DocLanding";
import { signageServices, signageServicesHeading } from "@/content/signage-doc-page";
import type { LandingPage } from "@/content/landing";

/** /signage/, following the client document (Signage_PAGE). */
export function SignageLanding({ page }: { page: LandingPage }) {
  return (
    <DocLanding
      page={page}
      services={signageServices}
      servicesHeading={signageServicesHeading}
      serviceName="Signage Design, Manufacture & Installation"
      masonryCards
    />
  );
}
