/**
 * /printing-dubai/: the services section from the client document (Printing_file): heading block, and each
 * service with its note and the photo shown for it in the document. Wording is the document's; do not add copy here.
 */
const dir = "/images/pages/printing";

export const printingServicesHeading = {
  label: "PROFESSIONAL NEON • PRINTING SOLUTIONS",
  title: "Comprehensive Printing Solutions across UAE",
  text: "State-of-the-art in-house large-format, UV, and digital printing for retail, events, and commercial branding",
};

export const printingServices = [
  { title: "Sticker Printing", note: "Custom die-cut, vinyl & waterproof labels", image: `${dir}/service-01.webp` },
  { title: "Banner Printing", note: "High-resolution indoor & outdoor banners", image: `${dir}/service-02.webp` },
  { title: "Vehicle Graphics", note: "Fleet wraps, decals & commercial branding", image: `${dir}/service-03.webp` },
  { title: "Flex & UV Printing", note: "Durable rigid & roll-up UV prints", image: `${dir}/service-04.webp` },
  { title: "Window Graphics & Frosted", note: "Privacy frosting, clings & storefront decals", image: `${dir}/service-05.webp` },
  { title: "Acrylic & Foam Board Prints", note: "Mounted signage, displays & photo panels", image: `${dir}/service-06.webp` },
  { title: "Exhibition Graphics", note: "Booth backdrops, counters & event walls", image: `${dir}/service-07.webp` },
  { title: "Mesh Banner Printing", note: "Wind-permeable facade & scaffolding prints", image: `${dir}/service-08.webp` },
  { title: "Backlit & Canvas Prints", note: "Lightbox film & gallery canvas art", image: `${dir}/service-09.webp` },
  { title: "Roll-Up Stand Print", note: "Portable retractable pull-up banner graphics", image: `${dir}/service-10.webp` },
  { title: "Pop-Up Stand Print", note: "Tension fabric & modular display prints", image: `${dir}/service-11.webp` },
];
