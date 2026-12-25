import { DocLanding } from "@/components/pages/DocLanding";
import { eventFaqHeading, eventServices, eventServicesHeading } from "@/content/event-page";
import type { LandingPage } from "@/content/landing";

/** /event-production-dubai/, following the client document (Event_PAGE). */
export function EventLanding({ page }: { page: LandingPage }) {
  return (
    <DocLanding
      page={page}
      services={eventServices}
      servicesHeading={eventServicesHeading}
      serviceName="Event Production & Event Setup"
      faqHeading={eventFaqHeading}
      masonryCards
    />
  );
}
