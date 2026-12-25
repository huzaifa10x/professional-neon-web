/**
 * /signage/: the services section from the client document (Signage_PAGE): heading block, and each service
 * with its note and the photo shown for it in the document. Wording is the document's; do not add copy here.
 */
const dir = "/images/pages/signage";

export const signageServicesHeading = {
  label: "PROFESSIONAL NEON • SIGNAGE SOLUTIONS",
  title: "Comprehensive Signage & Branding Solutions across UAE",
  text: "State-of-the-art in-house design, fabrication, and installation for corporate, commercial, and industrial facilities",
};

export const signageServices = [
  { title: "3D Illuminated Signage", note: "Precision 3D letters & halo-lit logos", image: `${dir}/service-01.webp` },
  { title: "Facade & Rooftop Signage", note: "High-rise rooftop & architectural signs", image: `${dir}/service-02.webp` },
  { title: "Pylons & Wayfinding", note: "External directional & pylon totems", image: `${dir}/service-03.webp` },
  { title: "Indoor & Safety Signage", note: "Office directories & HSE compliant signs", image: `${dir}/service-04.webp` },
  { title: "Building Facade Signage", note: "Full-scale exterior facade branding", image: `${dir}/service-05.webp` },
  { title: "ACP Cladding", note: "Architectural composite panel facade wraps", image: `${dir}/service-06.webp` },
  { title: "Lightboxes & Flex Face", note: "Evenly backlit signage & lightboxes", image: `${dir}/service-07.webp` },
  { title: "Totem Signs", note: "Freestanding totem & monument signs", image: `${dir}/service-08.webp` },
  { title: "Neon & LED Signs", note: "Custom glass neon & flexible LED signs", image: `${dir}/service-09.webp` },
  { title: "Parking & Traffic Signage", note: "Parking lot guides, poles & traffic signage", image: `${dir}/service-10.webp` },
];
