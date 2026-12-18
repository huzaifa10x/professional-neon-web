/**
 * Homepage hero banners: copy, icons and the client-logo strip under each
 * banner, taken from the client's reference designs (light theme throughout).
 * Icon and logo artwork lives in /public/images/hero/{icons,logos}.
 */

type Link = { label: string; href: string };

/** File name (without extension) in /public/images/hero/icons. */
export type HeroIconFile = string;

export type ClientLogo =
  | "dwtc"
  | "adnec"
  | "expo-city-dubai"
  | "sharjah-expo-centre"
  | "gitex-global"
  | "gulfood"
  | "damac"
  | "emaar"
  | "emaar-mark"
  | "nakheel"
  | "majid-al-futtaim"
  | "sobha"
  | "dewa"
  | "al-habtoor"
  | "arabtec"
  | "adnoc"
  | "jumeirah"
  | "qatar-airways"
  | "doubletree"
  | "xerox"
  | "petrofac"
  | "azizi"
  | "deyaar";

export const clientLogos: Record<ClientLogo, { name: string; width: number }> = {
  dwtc: { name: "Dubai World Trade Centre (DWTC)", width: 272 },
  adnec: { name: "ADNEC Abu Dhabi", width: 288 },
  "expo-city-dubai": { name: "Expo City Dubai", width: 195 },
  "sharjah-expo-centre": { name: "Sharjah Expo Centre", width: 288 },
  "gitex-global": { name: "GITEX Global", width: 288 },
  gulfood: { name: "Gulfood", width: 654 },
  damac: { name: "DAMAC", width: 764 },
  emaar: { name: "Emaar", width: 476 },
  "emaar-mark": { name: "Emaar", width: 97 },
  nakheel: { name: "Nakheel", width: 539 },
  "majid-al-futtaim": { name: "Majid Al Futtaim", width: 457 },
  sobha: { name: "Sobha Realty", width: 256 },
  dewa: { name: "DEWA", width: 288 },
  "al-habtoor": { name: "Al Habtoor", width: 791 },
  arabtec: { name: "Arabtec", width: 551 },
  adnoc: { name: "ADNOC", width: 139 },
  jumeirah: { name: "Jumeirah", width: 197 },
  "qatar-airways": { name: "Qatar Airways", width: 342 },
  doubletree: { name: "DoubleTree by Hilton", width: 147 },
  xerox: { name: "Xerox", width: 335 },
  petrofac: { name: "Petrofac", width: 353 },
  azizi: { name: "Azizi Developments", width: 253 },
  deyaar: { name: "Deyaar", width: 95 },
};

export type HeroTheme = {
  badge: { text: string; icon: "star" | "trophy" | "shield" };
  title: [string, string];
  /** Second title line in gold. */
  accent: boolean;
  tagline: string[];
  /**
   * figures: big number + small label, with icon.
   * details: bold line + small note, with icon.
   * plain: big number + small label, no icon, split by thin rules.
   */
  statsStyle: "figures" | "details" | "plain";
  stats: { value: string; label: string; icon?: HeroIconFile }[];
  cta: Link;
  secondaryCta: Link;
  /** inline: small icon + label row under a divider. cards: boxed icon tiles. */
  featuresStyle: "inline" | "cards" | "chips";
  features: { label: string; icon: HeroIconFile }[];
  /** Strip under the banner. venues: one-line bar with marks and names; logos: caption + logo row. */
  clients: { caption: string; style: "venues" | "logos"; logos: ClientLogo[] };
};

/** Full-colour client logos only (the grey venue files stay unused until colour artwork arrives). */
const EVENT_CLIENTS: ClientLogo[] = ["dwtc", "jumeirah", "doubletree", "adnoc", "qatar-airways", "emaar-mark", "xerox"];
const BRAND_CLIENTS: ClientLogo[] = ["damac", "emaar-mark", "adnoc", "azizi", "jumeirah", "xerox", "petrofac"];
const DEVELOPERS: ClientLogo[] = ["damac", "emaar-mark", "nakheel", "majid-al-futtaim", "sobha", "azizi", "deyaar"];

const exhibition: HeroTheme = {
  badge: { text: "Designed to make your brand stand out", icon: "star" },
  title: ["Custom Exhibition Stands", "Across the UAE"],
  accent: true,
  tagline: ["Award-Winning 3D Design", "In-House Fabrication", "Turnkey Installation"],
  statsStyle: "figures",
  stats: [
    { value: "20+", label: "Years Experience", icon: "ex-award" },
    { value: "1000+", label: "Stands Delivered", icon: "ex-people" },
    { value: "100%", label: "In-House Production", icon: "ex-tools" },
  ],
  cta: { label: "Get Your Quote Now", href: "/contact-us/" },
  secondaryCta: { label: "View Our Portfolio", href: "/exhibition-stands-dubai/" },
  featuresStyle: "cards",
  features: [
    { label: "Custom Stands", icon: "ex-custom-stands" },
    { label: "Double-Decker Stands", icon: "ex-double-decker" },
    { label: "3D Design Concepts", icon: "ex-3d-design" },
    { label: "In-House Fabrication", icon: "ex-fabrication" },
    { label: "On-Site Installation", icon: "ex-installation" },
  ],
  clients: {
    caption: "Trusted contractor at major UAE venues & brands",
    style: "logos",
    logos: ["dwtc", "adnoc", "emaar-mark", "jumeirah", "qatar-airways", "xerox", "petrofac"],
  },
};

const signage: HeroTheme = {
  badge: { text: "Leading signage & branding solutions in the UAE", icon: "trophy" },
  title: ["Custom Signage", "Across UAE"],
  accent: true,
  tagline: ["In-House Precision Fabrication", "3D Illuminated Letters"],
  statsStyle: "plain",
  stats: [
    { value: "20+", label: "Years in UAE" },
    { value: "10,000+", label: "Signs Installed" },
    { value: "100%", label: "In-House Production" },
  ],
  cta: { label: "Request a Quote Now", href: "/contact-us/" },
  secondaryCta: { label: "View Project Portfolio", href: "/signage/" },
  featuresStyle: "chips",
  features: [
    { label: "3D Illuminated Letters", icon: "sg-letters" },
    { label: "LED Display Signage", icon: "sg-digital" },
    { label: "Rooftop & Facade Signs", icon: "sg-facade" },
    { label: "Traffic & Wayfinding", icon: "sg-wayfinding" },
    { label: "Acrylic Signage", icon: "sg-acrylic" },
    { label: "Stainless Steel", icon: "sg-stainless" },
    { label: "Bronze Signage", icon: "sg-bronze" },
    { label: "Aluminum Signage", icon: "sg-aluminum" },
    { label: "Neon Signage", icon: "sg-neon" },
    { label: "Internal & External", icon: "sg-inout" },
  ],
  clients: {
    caption: "Trusted by leading brands & developers across the UAE",
    style: "logos",
    logos: ["damac", "emaar-mark", "nakheel", "majid-al-futtaim", "sobha", "dwtc"],
  },
};

const fencing: HeroTheme = {
  badge: { text: "Built for safety, durability & municipality compliance", icon: "shield" },
  title: ["Reliable Fencing & Hoarding", "Solutions in the UAE"],
  accent: true,
  tagline: ["Turnkey Construction Hoardings", "Boundary Fencing", "Branded Project Enclosures"],
  statsStyle: "details",
  stats: [
    { value: "100% In-House Fabrication", label: "Sharjah Facility", icon: "fh-tools" },
    { value: "Municipality Approved", label: "Dubai, Abu Dhabi, Sharjah", icon: "fh-shield" },
    { value: "Rapid Site Mobilisation", label: "Across All UAE Emirates", icon: "fh-stopwatch" },
  ],
  cta: { label: "Request a Fencing Quote", href: "/contact-us/" },
  secondaryCta: { label: "View Hoarding Projects", href: "/portfolio/fencing-hoardings/" },
  featuresStyle: "cards",
  features: [
    { label: "Site Hoardings", icon: "fh-site-hoarding" },
    { label: "PVC Boundary Fencing", icon: "fh-pvc-fence" },
    { label: "Corrugated Steel Fence", icon: "fh-corrugated" },
    { label: "Large Format Printing", icon: "fh-printer" },
    { label: "Turnkey Installation", icon: "fh-installation" },
  ],
  clients: {
    caption: "Approved & trusted on major UAE infrastructure & construction sites",
    style: "logos",
    logos: DEVELOPERS,
  },
};

const hoarding: HeroTheme = {
  badge: { text: "Turn your site into a brand statement", icon: "star" },
  title: ["High-Impact Hoarding", "Solutions in the UAE"],
  accent: true,
  tagline: ["Custom Construction Hoardings", "Boundary Fencing", "Branded Project Enclosures"],
  statsStyle: "details",
  stats: [
    { value: "100% In-House Fabrication", label: "Sharjah Facility", icon: "fh-tools" },
    { value: "Municipality Approved", label: "Dubai, Abu Dhabi, Sharjah", icon: "fh-shield" },
    { value: "Rapid UAE Mobilization", label: "Fast site delivery", icon: "fh-stopwatch" },
  ],
  cta: { label: "Get a Hoarding Quote", href: "/contact-us/" },
  secondaryCta: { label: "View Hoarding Portfolio", href: "/portfolio/fencing-hoardings/" },
  featuresStyle: "cards",
  features: [
    { label: "Site Hoardings", icon: "fh-site-hoarding" },
    { label: "PVC Boundary Fencing", icon: "fh-pvc-fence" },
    { label: "Corrugated Metal Fencing", icon: "fh-corrugated" },
    { label: "Large Format Printing", icon: "fh-printer" },
    { label: "Turnkey Installation", icon: "fh-installation" },
  ],
  clients: {
    caption: "Approved & trusted by leading UAE developers & contractors",
    style: "logos",
    // The reference also shows Shapoorji Pallonji; that logo was not supplied.
    logos: DEVELOPERS,
  },
};

const events: HeroTheme = {
  badge: { text: "From concept to execution", icon: "star" },
  title: ["End-to-End Event", "Production in the UAE"],
  accent: false,
  tagline: ["Creative Concepts", "Stage & AV Solutions", "Seamless Execution"],
  statsStyle: "figures",
  stats: [
    { value: "20+", label: "Years Experience", icon: "ev-award" },
    { value: "1,200+", label: "Events Delivered", icon: "ev-events" },
    { value: "100%", label: "In-House Fabrication", icon: "ev-facility" },
  ],
  cta: { label: "Get Your Quote Now", href: "/contact-us/" },
  secondaryCta: { label: "View Event Portfolio", href: "/portfolio/event-backdrop/" },
  featuresStyle: "inline",
  features: [
    { label: "Stage", icon: "ev-stage" },
    { label: "Backdrops", icon: "ev-backdrop" },
    { label: "LED Screen", icon: "ev-led" },
    { label: "Audio Visuals", icon: "ev-audio" },
    { label: "Event Setup", icon: "ev-events" },
    { label: "Flags", icon: "ev-flags" },
    { label: "Popup Stand", icon: "ex-custom-stands" },
    { label: "Roll Up Stand", icon: "ev-rollup" },
    { label: "Lighting", icon: "ev-lighting" },
    { label: "Props", icon: "ev-props" },
  ],
  clients: { caption: "Approved & trusted at major UAE venues & events", style: "logos", logos: EVENT_CLIENTS },
};

const printing: HeroTheme = {
  badge: { text: "Premium large format & sticker printing in the UAE", icon: "star" },
  title: ["High-Impact Large Format &", "Custom Sticker Printing in UAE"],
  accent: true,
  tagline: ["In-House Production", "Outdoor Banners & Vehicle Graphics", "Custom Die-Cut Stickers & Labels"],
  statsStyle: "figures",
  stats: [
    { value: "15+", label: "Years Experience", icon: "pr-award" },
    { value: "10,000+", label: "Completed Projects", icon: "pr-box" },
    { value: "100%", label: "In-House Sharjah Facility", icon: "pr-facility" },
  ],
  cta: { label: "Request Print Quote", href: "/contact-us/" },
  secondaryCta: { label: "View Print Portfolio", href: "/portfolios/" },
  featuresStyle: "inline",
  features: [
    { label: "Banners & Flex", icon: "pr-banner" },
    { label: "Vinyl Wraps", icon: "pr-vinyl" },
    { label: "Die-Cut Stickers", icon: "pr-sticker" },
    { label: "Roll Labels", icon: "pr-roll" },
    { label: "Window Graphics", icon: "pr-window" },
  ],
  clients: { caption: "Approved & trusted by leading UAE brands", style: "logos", logos: BRAND_CLIENTS },
};

/** Slide order: stand, events, signage, fence, hoarding, printing. */
/**
 * Each banner: the clean full photo fills the banner, and a soft, short overlay in the banner's
 * own colour keeps the copy on the left readable.
 * dark: dark area and white text instead of white. shift: how far (% of the banner width) the photo slides right, past the right edge,
 * so its centre clears the fade behind the copy. focus: CSS object-position for the photo
 * (which part stays in view when the screen is narrower than the photo).
 */
export const heroSlides: { image: string; alt: string; theme: HeroTheme; dark?: boolean; focus?: string; shift?: number }[] = [
  { image: "/images/hero/banner-exhibition.webp", alt: "Hikma exhibition stand built by Professional Neon", theme: exhibition, dark: true, focus: "70% 50%" },
  { image: "/images/hero/banner-events.webp", alt: "Event venue production and staging by Professional Neon", theme: events, shift: 12, dark: true, focus: "60% 50%" },
  { image: "/images/hero/banner-signage.webp", alt: "Illuminated DAMAC rooftop sign on a Dubai tower at dusk", theme: signage, shift: 10, dark: true, focus: "70% 50%" },
  { image: "/images/hero/banner-fencing.webp", alt: "Printed site hoarding and steel-braced boundary fencing in the UAE", theme: fencing, shift: 12, focus: "60% 50%" },
  { image: "/images/hero/banner-hoarding.webp", alt: "Printed construction hoarding with UAE flag artwork", theme: hoarding, shift: 12, dark: true, focus: "62% 50%" },
  { image: "/images/hero/banner-printing.webp", alt: "Large format printer and custom sticker rolls in Professional Neon's Sharjah facility", theme: printing, shift: 14, focus: "62% 50%" },
];
