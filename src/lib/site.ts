export const SITE_URL = "https://professionalneon.ae";
export const SITE_NAME = "Professional Neon";

/**
 * Contact details. Each number has one display format everywhere (NAP consistency):
 * the keys are kept so components don't change, but they all hold the same text.
 */
export const contact = {
  address: "Emirates Industrial City - Alsajaa Industrial - Sharjah - United Arab Emirates",
  /** Google Maps link for the office pin, as used on the main site (professionalneon.ae). */
  mapsUrl: "https://www.google.com/maps?ll=25.34488,55.619277&z=10&t=m&hl=en-GB&gl=US&mapclient=embed&cid=7123751669701349842",
  /** Office pin, for embedded maps. */
  geo: { lat: 25.34488, lng: 55.619277 },
  phones: {
    landline: { display: "+971 6 544 2282", spaced: "+971 6 544 2282", consult: "+971 6 544 2282", href: "tel:+97165442282" },
    mobile: { display: "+971 50 679 0264", spaced: "+971 50 679 0264", href: "tel:+971506790264" },
    mobile2: { display: "+971 54 474 6604", spaced: "+971 54 474 6604", href: "tel:+971544746604" },
  },
  email: "info@professionalneon.com",
  whatsapp: "https://wa.me/+971506790264",
} as const;

export const socials = [
  { name: "Facebook", href: "https://www.facebook.com/professionalneon", icon: "facebook" },
  { name: "Instagram", href: "https://www.instagram.com/proneon.adv/", icon: "instagram" },
  { name: "YouTube", href: "https://www.youtube.com/@ProfessionalNeonAdvertising", icon: "youtube" },
  { name: "LinkedIn", href: "https://ae.linkedin.com/company/professional-neon-advertising/", icon: "linkedin" },
] as const;

export type NavLink = { label: string; href: string };
/** Portfolios mega-menu entries carry a thumbnail: a local image, or one of the live site's gallery thumbnails. */
export type NavGroupLink = NavLink & { image: string };
export type NavGroup = { label: string; href?: string; image: string; links: NavGroupLink[] };
export type NavItem =
  | { label: string; href: string }
  | { label: string; groups: NavGroup[] }
  | { label: string; links: (NavLink & { external?: boolean })[] };

const WP_UPLOADS = "/wp-content/uploads/2022/11";

/** Main navigation, mirroring the live site's menu and URLs. */
export const mainNav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about-us/" },
  {
    label: "Portfolios",
    // The six services, the same as the home service cards (client request): nothing else belongs here.
    groups: [
      { label: "Exhibition Stands", href: "/exhibition-stands-dubai/", image: "/images/home/services/card-exhibition.webp", links: [] },
      { label: "Event Production", href: "/event-production-dubai/", image: "/images/home/services/card-event.webp", links: [] },
      { label: "Signage Solutions", href: "/signage/", image: "/images/home/services/card-signage.webp", links: [] },
      { label: "Fencing Solutions", href: "/pvc-fencing-dubai/", image: "/images/home/services/card-fencing.webp", links: [] },
      { label: "Hoarding & Branding Solutions", href: "/hoarding-dubai/", image: "/images/home/services/card-hoarding.webp", links: [] },
      { label: "Printing Solutions", href: "/printing-dubai/", image: "/images/home/services/card-printing.webp", links: [] },
    ],
  },
  { label: "Our Clients", href: "/our-clients/" },
  {
    label: "Download",
    links: [
      { label: "Signage Profile", href: `${WP_UPLOADS}/Signage-Profile-updated.pdf`, external: true },
      { label: "Events Profile", href: `${WP_UPLOADS}/EVENT-Profile-updated.pdf`, external: true },
      { label: "Fence Profile", href: `${WP_UPLOADS}/FENCE-Profile-updated.pdf`, external: true },
      { label: "Location Map", href: `${WP_UPLOADS}/Location_Map-scaled.jpg`, external: true },
    ],
  },
  { label: "Contact Us", href: "/contact-us/" },
];

/** Service shortcuts shown under the main navigation. */
export const serviceLinks = [
  { label: "Event production", href: "/event-production-dubai/", icon: "/images/icons/svc-event.svg" },
  { label: "Exhibition Stands", href: "/exhibition-stands-dubai/", icon: "/images/icons/svc-exhibition.svg" },
  { label: "Signage", href: "/signage/", icon: "/images/icons/svc-signage.svg" },
  { label: "Hoarding", href: "/hoarding-dubai/", icon: "/images/icons/svc-hoarding.svg" },
  { label: "Printing", href: "/printing-dubai/", icon: "/images/icons/svc-branding.svg" },
] as const;

export const footerLinks: NavLink[] = [
  { label: "About Us", href: "/about-us/" },
  { label: "Portfolios", href: "/portfolios/" },
  { label: "Our Clients", href: "/our-clients/" },
  { label: "Contact Us", href: "/contact-us/" },
];
