import { DocLanding } from "@/components/pages/DocLanding";
import { fenceServices, fenceServicesHeading } from "@/content/fence-doc-page";
import type { LandingPage } from "@/content/landing";

/** /pvc-fencing-dubai/, following the client document (Fence_PAGE). */
export function FenceLanding({ page }: { page: LandingPage }) {
  return (
    <DocLanding
      page={page}
      services={fenceServices}
      servicesHeading={fenceServicesHeading}
      serviceName="PVC Fencing"
      masonryCards hideFaqs
    />
  );
}
