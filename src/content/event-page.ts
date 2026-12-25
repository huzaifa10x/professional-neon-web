/**
 * /event-production-dubai/: the services named in the client document (Event_PAGE), each with the
 * photo the client supplied for it. Titles are the document's wording; do not add copy here.
 */
const dir = "/images/pages/event-services";

export const eventServices = [
  { title: "Event Setup & Fabrication", image: `${dir}/setup-fabrication.webp` },
  { title: "In-House Production", image: `${dir}/in-house-production.webp` },
  { title: "Event Management", image: `${dir}/event-management.webp` },
  { title: "Concept to Reality", image: `${dir}/concept-to-reality.webp` },
  { title: "Custom Stage & Set Design", image: `${dir}/stage-set-design.webp` },
  { title: "AV, Lighting & LED Screens", image: `${dir}/av-lighting-led.webp` },
  { title: "On-Site Technical Support", image: `${dir}/technical-support.webp` },
  { title: "Trusted by Leading Clients", image: `${dir}/trusted-clients.webp` },
];

/** Heading of the FAQ block, as the document gives it. */
export const eventFaqHeading = "Frequently Asked Questions About Event Production in Dubai";

/** Heading block above the service cards, in the client's exact wording. */
export const eventServicesHeading = {
  label: "PROFESSIONAL NEON • EVENT PRODUCTION",
  title: "Complete Event Production & Management Solutions Across UAE",
  text: "Creative design, in-house fabrication, and seamless event production from concept to reality.",
};
