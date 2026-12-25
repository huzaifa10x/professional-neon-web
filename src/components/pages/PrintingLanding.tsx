import { DocLanding } from "@/components/pages/DocLanding";
import { printingServices, printingServicesHeading } from "@/content/printing-doc-page";
import type { LandingPage } from "@/content/landing";

/** /printing-dubai/, following the client document (Printing_file). */
export function PrintingLanding({ page }: { page: LandingPage }) {
  return (
    <DocLanding
      page={page}
      services={printingServices}
      servicesHeading={printingServicesHeading}
      serviceName="Printing & Large-Format Printing"
      masonryCards
    />
  );
}
