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
const THUMBS = "/wp-content/uploads/elementor/thumbs";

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
        image: "/images/home/services/signage.webp",
        links: [
          { label: "3D Letters", href: "/portfolio/3d-letters/", image: `${THUMBS}/3D-Letters1-rusialijiku9u0yrmqvgxaxf9oxjhwyv15e6xdv9uo.jpg` },
          { label: "Acrylic Signs", href: "/portfolio/acrylic-sign/", image: `${THUMBS}/Acrylic-Sign1-rusi8tliluerwjjlzz8u7r22vhokyhx44d16aki1ls.jpg` },
          { label: "External Signage", href: "/portfolio/external-signage/", image: `${THUMBS}/lightbox-signage-rushw10ll0w9vm4mpg5n9za7soqq6t4n11d94zgyao.jpeg` },
          { label: "Building & Directory Signs", href: "/portfolio/building-directory-sign/", image: `${THUMBS}/Building-Dirctory1-rusia0u3c81yqlsszhxoeg5a77rgskormb1idapxnk.jpg` },
          { label: "Construction Signs", href: "/portfolio/construction-sign/", image: `${THUMBS}/Construction-Sign1-rusia8csuwc9bhhvrl6oye8yyaqei5imbc9e7ies9s.jpg` },
          { label: "Directional Signs", href: "/portfolio/directional-sign/", image: `${THUMBS}/Directional-Sign1-rusi9nocojjy82bx4c8wfjgtvtkbst8iwhwpnf9g2o.jpg` },
          { label: "EMG & Caution Signs", href: "/portfolio/emg-caution-signs/", image: `${THUMBS}/Emg-Caution16-rusi94vkvuu7rv38644d1o7m044ziv5w5wv01w1bj4.jpg` },
          { label: "Traffic & Car Parking Sign", href: "/portfolio/traffic-car-parking-signs/", image: `${THUMBS}/traffic-sign-rusi5vdr5kddgltw87bzvzuzqy83sp7g1rbb2avj4w.jpeg` },
          { label: "Restaurant Sign", href: "/portfolio/restaurant-sign/", image: `${THUMBS}/Restuarant-Sign13-600x380-3-1-rusi7vrbrt4gakwrhkm9pzlhhmbd9e6rzpjp0lw7ts.jpg` },
          { label: "Reception Sign", href: "/portfolio/reception-sign/", image: `${THUMBS}/Reception-Sign11-rusi88x2fhmgt4dncqb1ow9xt0ii95n0piohqhcpeo.jpg` },
          { label: "Metal Sign", href: "/portfolio/metal-signs/", image: `${THUMBS}/Metal-Sign14-rusi8cof6trm3k86qrxjyvbs6jzz3y1y21afnl74ps.jpg` },
        ],
      },
      {
        label: "Events",
        image: "/images/home/services/event-production.webp",
        links: [
          { label: "3D Mockup", href: "/portfolio/3d-mockup/", image: `${THUMBS}/3D-Mouckup1-1-rusibiew5s3b4dmzan3eukmk26fdzblgto86q2ihsw.jpg` },
          { label: "Event Backdrop", href: "/portfolio/event-backdrop/", image: `${THUMBS}/Event-Backdrop1-rusibn433y9qqfg5j74jp1fv13s81t44ibhm4gbixs.jpg` },
          { label: "Exhibition Stands", href: "/exhibition-stands-dubai/", image: "/images/home/services/exhibition-stands.webp" },
          { label: "Event Production", href: "/event-production-dubai/", image: "/images/pages/event-production-stage.webp" },
        ],
      },
      { label: "Fencing Hoardings", href: "/portfolio/fencing-hoardings/", image: "/images/pages/card-hoarding.webp", links: [{ label: "PVC Fence", href: "/pvc-fencing-dubai/", image: "/images/pages/card-pvc-fence.webp" }, { label: "Hoarding", href: "/hoarding-dubai/", image: "/images/pages/hoarding-install.webp" }] },
      { label: "Audio Visuals", href: "/portfolio/audio-visual/", image: "/images/pages/card-audio-visual.webp", links: [] },
      { label: "Video", href: "/portfolios/video/", image: "/images/pages/video-poster.webp", links: [] },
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
