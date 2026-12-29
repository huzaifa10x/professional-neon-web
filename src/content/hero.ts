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
  | "doubletree"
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
  doubletree: { name: "DoubleTree by Hilton", width: 147 },
  azizi: { name: "Azizi Developments", width: 253 },
  deyaar: { name: "Deyaar", width: 95 },
};

export type HeroTheme = {
  badge: { text: string; icon: "star" | "trophy" | "shield" };
  title: [string, string];
  /** Title lines made of plain and gold pieces; when set it is shown instead of `title`. */
  titleRich?: { text: string; gold?: boolean }[][];
  /** A larger line directly under the title. */
  subtitle?: string;
  /** Stats go at the bottom, under a thin rule, instead of above the buttons. */
  statsLast?: boolean;
  /** Second title line in gold. */
  accent: boolean;
  /** Second title line set smaller, for a long line that would otherwise wrap and overflow the banner. */
  smallAccent?: boolean;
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
  /** inline: small icon + label row under a divider. cards: boxed icon tiles.
   *  badges: white tiles with a solid yellow top band and the icon in a round badge on it.
   *  buttons: three-column grid of solid yellow buttons (icon, label, arrow), each a link. */
  featuresStyle: "inline" | "cards" | "chips" | "badges" | "buttons";
  features: { label: string; icon: HeroIconFile; href?: string }[];
  /** Strip under the banner. venues: one-line bar with marks and names; logos: caption + logo row. */
  clients: { caption: string; style: "venues" | "logos"; logos: ClientLogo[] };
};

/** Full-colour client logos only (the grey venue files stay unused until colour artwork arrives). */
const EVENT_CLIENTS: ClientLogo[] = ["jumeirah", "doubletree", "adnoc", "emaar-mark"];
const BRAND_CLIENTS: ClientLogo[] = ["damac", "emaar-mark", "adnoc", "azizi", "jumeirah"];
const DEVELOPERS: ClientLogo[] = ["nakheel", "majid-al-futtaim", "sobha", "azizi", "deyaar"];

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
    logos: ["adnoc", "emaar-mark", "jumeirah"],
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
    logos: ["damac", "emaar-mark", "nakheel", "majid-al-futtaim", "sobha"],
  },
};

const fencing: HeroTheme = {
  badge: { text: "Built for safety, durability & municipality compliance", icon: "shield" },
  title: ["Reliable Fence", "Solutions in the UAE"],
  accent: true,
  tagline: ["Construction Fence", "PVC Fence", "GI Fence", "Boundary Fencing"],
  statsStyle: "details",
  stats: [
    { value: "100% In-House Fabrication", label: "Sharjah Facility", icon: "fh-tools" },
    { value: "Municipality Approved", label: "Dubai, Abu Dhabi, Sharjah", icon: "fh-shield" },
    { value: "Rapid Site Mobilisation", label: "Across All UAE Emirates", icon: "fh-stopwatch" },
  ],
  cta: { label: "Request for Quote Now", href: "/contact-us/" },
  secondaryCta: { label: "View Fence Projects", href: "/portfolio/fencing-hoardings/" },
  featuresStyle: "badges",
  features: [
    { label: "Site Hoardings", icon: "pr-banner" },
    { label: "PVC Eco Fence", icon: "fh-pvc-fence" },
    { label: "GI Fence", icon: "fh-corrugated" },
    { label: "Chain-Link Fence", icon: "fh-site-hoarding" },
    { label: "Picket Fence", icon: "fh-picket" },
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
  tagline: ["Construction Hoarding", "Advertising Billboard", "Outdoor Advertising"],
  statsStyle: "details",
  stats: [
    { value: "100% In-House Fabrication", label: "Sharjah Facility", icon: "fh-tools" },
    { value: "Municipality Approved", label: "Dubai, Abu Dhabi, Sharjah", icon: "fh-shield" },
    { value: "Rapid UAE Mobilization", label: "Fast site delivery", icon: "fh-stopwatch" },
  ],
  cta: { label: "Request for Quote Now", href: "/contact-us/" },
  secondaryCta: { label: "View Hoarding Projects", href: "/portfolio/fencing-hoardings/" },
  // Seven items: chips wrap inside the copy column, where seven cards would run over the photo.
  featuresStyle: "chips",
  features: [
    { label: "Hoarding", icon: "pr-banner" },
    { label: "Billboard", icon: "sg-facade" },
    { label: "Project Signboard", icon: "hd-signboard" },
    { label: "LED Outdoor", icon: "sg-digital" },
    { label: "Structure Works", icon: "hd-structure" },
    { label: "Concrete Footing", icon: "hd-footing" },
    { label: "Branding Billboard", icon: "hd-branding" },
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
  // Layout and wording follow the client's banner design.
  title: ["High-Impact Branding & Large-Format Printing", ""],
  titleRich: [
    [{ text: "High-Impact Branding " }, { text: "&", gold: true }],
    [{ text: "Large-Format", gold: true }, { text: " Printing" }],
  ],
  subtitle: "Sticker, Banner & Vehicle Graphics in the UAE",
  accent: false,
  tagline: ["In-House Sharjah Facility", "20+ Years Experience", "10,000+ Completed Projects"],
  statsStyle: "figures",
  statsLast: true,
  stats: [
    { value: "20+", label: "Years Experience", icon: "pr-award" },
    { value: "10,000+", label: "Completed Projects", icon: "pr-box" },
    { value: "100%", label: "In-House Sharjah Facility", icon: "pr-facility" },
  ],
  cta: { label: "Request a Quote Now", href: "/contact-us/" },
  secondaryCta: { label: "View Projects", href: "/printing-dubai/" },
  featuresStyle: "chips",
  features: [
    { label: "Sticker Printing", icon: "pr-sticker" },
    { label: "Banner Printing", icon: "pr-banner" },
    { label: "Flex Printing", icon: "fh-printer" },
    { label: "Window Graphics", icon: "pr-window" },
    { label: "Flag Printing", icon: "ev-flags" },
    { label: "Canvas Printing", icon: "pr-canvas" },
    { label: "UV Printing", icon: "pr-uv" },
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
 * bleed: the photo fills the whole banner, behind the copy too, with no fade over it.
 * fill: the photo fills the whole banner too, under a dark shade from the left that fades out before the middle (client design).
 */
export const heroSlides: { image: string; alt: string; theme: HeroTheme; dark?: boolean; focus?: string; shift?: number; bleed?: boolean; fill?: boolean }[] = [
  { image: "/images/hero/banner-exhibition.webp", alt: "Hikma exhibition stand built by Professional Neon", theme: exhibition, dark: true, focus: "70% 50%" },
  { image: "/images/hero/banner-events.webp", alt: "Event venue production and staging by Professional Neon", theme: events, shift: 12, dark: true, focus: "60% 50%" },
  { image: "/images/hero/banner-signage.webp", alt: "Illuminated DAMAC rooftop sign on a Dubai tower at dusk", theme: signage, shift: 10, dark: true, focus: "70% 50%" },
  { image: "/images/hero/banner-fence.webp", alt: "Printed site hoarding and steel-braced boundary fencing in the UAE", theme: fencing, bleed: true, focus: "50% 0%" },
  { image: "/images/hero/banner-hoarding.webp", alt: "Large-scale site hoarding being installed with mobile cranes in the UAE", theme: hoarding, dark: true, focus: "62% 50%" },
  { image: "/images/hero/banner-printing-v3.webp", alt: "Branded van, large format printer, flags and printed banner rolls in a Professional Neon print workshop", theme: printing, fill: true, dark: true, focus: "50% 50%" },
];
