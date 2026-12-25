import { DocLanding } from "@/components/pages/DocLanding";
import { exhibitionServices, exhibitionServicesHeading } from "@/content/exhibition-page";
import type { LandingPage } from "@/content/landing";

/** /exhibition-stands-dubai/, following the client document (stand_PAGE). */
export function ExhibitionLanding({ page }: { page: LandingPage }) {
  return (
    <DocLanding
      page={page}
      services={exhibitionServices}
      servicesHeading={exhibitionServicesHeading}
      serviceName="Exhibition Stand Design & Build"
      portraitIntro
    />
  );
}
