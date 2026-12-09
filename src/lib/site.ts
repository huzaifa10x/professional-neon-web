export const SITE_URL = "https://professionalneon.ae";
export const SITE_NAME = "Professional Neon";

/** Contact details exactly as published on the current live site. */
export const contact = {
  address: "Emirates Industrial City - Alsajaa Industrial - Sharjah - United Arab Emirates",
  mapsUrl: "https://goo.gl/maps/YqdsSfPdi5ri2NWe9",
  phones: {
    landline: { display: "+971 65442282", spaced: "+971 6 544 2282", consult: "+971 65 442282", href: "tel:+97165442282" },
    mobile: { display: "+971 506790264", spaced: "+971 50 679 0264", href: "tel:+971506790264" },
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
export type NavGroup = { label: string; href?: string; links: NavLink[] };
export type NavItem =
  | { label: string; href: string }
  | { label: string; groups: NavGroup[] }
  | { label: string; links: (NavLink & { external?: boolean })[] };

const WP_UPLOADS = `${SITE_URL}/wp-content/uploads/2022/11`;

/** Main navigation, mirroring the live site's menu and URLs. */
export const mainNav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about-us/" },
  {
    label: "Portfolios",
    groups: [
      {
        label: "Signage",
        href: "/signage/",
        links: [
          { label: "3D Letters", href: "/portfolio/3d-letters/" },
          { label: "Acrylic Signs", href: "/portfolio/acrylic-sign/" },
          { label: "External Signage", href: "/portfolio/external-signage/" },
          { label: "Building & Directory Signs", href: "/portfolio/building-directory-sign/" },
          { label: "Construction Signs", href: "/portfolio/construction-sign/" },
          { label: "Directional Signs", href: "/portfolio/directional-sign/" },
          { label: "EMG & Caution Signs", href: "/portfolio/emg-caution-signs/" },
          { label: "Traffic & Car Parking Sign", href: "/portfolio/traffic-car-parking-signs/" },
          { label: "Restaurant Sign", href: "/portfolio/restaurant-sign/" },
          { label: "Reception Sign", href: "/portfolio/reception-sign/" },
          { label: "Metal Sign", href: "/portfolio/metal-signs/" },
        ],
      },
      {
        label: "Events",
        links: [
          { label: "3D Mockup", href: "/portfolio/3d-mockup/" },
          { label: "Event Backdrop", href: "/portfolio/event-backdrop/" },
          { label: "Exhibition Stands", href: "/exhibition-stands-dubai/" },
        ],
      },
      // On the live site these three column titles are h3s, like "Signage" and "Events".
      { label: "Fencing Hoardings", href: "/portfolio/fenching-hoardings/", links: [{ label: "PVC Fence", href: "/portfolio/pvc-fence/" }] },
      { label: "Audio Visuals", href: "/portfolio/audio-visual/", links: [] },
      { label: "Video", href: "/portfolios/video/", links: [] },
    ],
  },
  { label: "Products", href: "/products/" },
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
  { label: "Event production", href: "/portfolio/event-backdrop/", icon: "/images/icons/svc-event.svg" },
  { label: "Exhibition Stands", href: "/exhibition-stands-dubai/", icon: "/images/icons/svc-exhibition.svg" },
  { label: "Signage", href: "/signage/", icon: "/images/icons/svc-signage.svg" },
  { label: "Hoarding", href: "/portfolio/fenching-hoardings/", icon: "/images/icons/svc-hoarding.svg" },
  { label: "Branding", href: "/contact-us/", icon: "/images/icons/svc-branding.svg" },
] as const;

export const footerLinks: NavLink[] = [
  { label: "About Us", href: "/about-us/" },
  { label: "Portfolios", href: "/portfolios/" },
  { label: "Products", href: "/products/" },
  { label: "Our Clients", href: "/our-clients/" },
  { label: "Contact Us", href: "/contact-us/" },
];
