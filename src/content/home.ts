/**
 * Homepage copy. Everything except the hero slide captions is taken word for
 * word from the live homepage (https://professionalneon.ae/), which already
 * ranks; edit with care.
 */

export type HeroTheme = {
  eyebrow: string;
  title: [string, string];
  tagline: string[];
  features: { label: string; icon: HeroIcon }[];
  cta: { label: string; href: string };
  /** Outlined second button (desktop). */
  secondaryCta: { label: string; href: string };
  /** Three key figures under the tagline (desktop). */
  stats: { value: string; label: string; icon: HeroIcon }[];
};

export type HeroIcon =
  | "stand"
  | "modular"
  | "cube"
  | "hammer"
  | "wrench"
  | "led"
  | "letters"
  | "sign"
  | "stage"
  | "screen"
  | "speaker"
  | "fence"
  | "print"
  | "brush"
  | "banner"
  | "vinyl"
  | "sticker"
  | "roll"
  | "window"
  | "award"
  | "crowd"
  | "factory"
  | "box";

const exhibition: HeroTheme = {
  eyebrow: "DESIGNED TO MAKE YOUR BRAND STAND OUT",
  title: ["Custom Exhibition Stands", "Across the UAE"],
  tagline: ["Creative 3D Designs", "In-House Fabrication", "Complete Installation"],
  features: [
    { label: "Custom Stands", icon: "stand" },
    { label: "Modular Stands", icon: "modular" },
    { label: "3D Designs", icon: "cube" },
    { label: "Fabrication", icon: "hammer" },
    { label: "Installation", icon: "wrench" },
  ],
  stats: [{ value: "15+", label: "Years Experience", icon: "award" }, { value: "1,000+", label: "Valuable Clients", icon: "crowd" }, { value: "100%", label: "In-House Fabrication", icon: "factory" }],
  cta: { label: "Get Your Stand Designed", href: "/contact-us/" },
  secondaryCta: { label: "View Stand Portfolio", href: "/exhibition-stands-dubai/" },
};

const signage: HeroTheme = {
  eyebrow: "CUSTOM SIGNAGE & BRANDING SOLUTIONS",
  title: ["Leading Signage Company", "in UAE"],
  tagline: ["Custom Designs", "Precision Manufacturing", "Lasting Impact"],
  features: [
    { label: "LED Signs", icon: "led" },
    { label: "3D Letters", icon: "letters" },
    { label: "Directional Signs", icon: "sign" },
    { label: "Fabrication", icon: "hammer" },
    { label: "Installation", icon: "wrench" },
  ],
  stats: [{ value: "15+", label: "Years Experience", icon: "award" }, { value: "5,000+", label: "Signage Done", icon: "sign" }, { value: "100%", label: "In-House Fabrication", icon: "factory" }],
  cta: { label: "Get a Free Quote", href: "/contact-us/" },
  secondaryCta: { label: "View Signage Portfolio", href: "/signage/" },
};

const fencing: HeroTheme = {
  eyebrow: "BUILT FOR SAFETY AND DURABILITY",
  title: ["Reliable Fencing Solutions", "in the UAE"],
  tagline: ["Durable Materials", "Secure Boundaries", "Professional Installation"],
  features: [
    { label: "Hoardings", icon: "fence" },
    { label: "PVC Fence", icon: "fence" },
    { label: "Large Format Print", icon: "print" },
    { label: "Fabrication", icon: "hammer" },
    { label: "Installation", icon: "wrench" },
  ],
  stats: [{ value: "15+", label: "Years Experience", icon: "award" }, { value: "800+", label: "Hoardings Installed", icon: "fence" }, { value: "100%", label: "In-House Fabrication", icon: "factory" }],
  cta: { label: "Request a Fencing Quote", href: "/contact-us/" },
  secondaryCta: { label: "View Fencing Portfolio", href: "/portfolio/fenching-hoardings/" },
};

const hoarding: HeroTheme = {
  eyebrow: "TURN YOUR SITE INTO A BRAND STATEMENT",
  title: ["High-Impact Hoarding Solutions", "in the UAE"],
  tagline: ["Custom Branding", "Quality Fabrication", "Maximum Visibility"],
  features: [
    { label: "Hoardings", icon: "fence" },
    { label: "PVC Fence", icon: "fence" },
    { label: "Large Format Print", icon: "print" },
    { label: "Fabrication", icon: "hammer" },
    { label: "Installation", icon: "wrench" },
  ],
  stats: [{ value: "15+", label: "Years Experience", icon: "award" }, { value: "800+", label: "Hoardings Installed", icon: "fence" }, { value: "100%", label: "In-House Fabrication", icon: "factory" }],
  cta: { label: "Get a Hoarding Quote", href: "/contact-us/" },
  secondaryCta: { label: "View Hoarding Portfolio", href: "/portfolio/fenching-hoardings/" },
};

const events: HeroTheme = {
  eyebrow: "FROM CONCEPT TO EXECUTION",
  title: ["End-to-End Event Production", "in the UAE"],
  tagline: ["Creative Concepts", "Stage & AV Solutions", "Seamless Execution"],
  features: [
    { label: "Stages", icon: "stage" },
    { label: "Backdrops", icon: "print" },
    { label: "LED Screens", icon: "screen" },
    { label: "Audio Visuals", icon: "speaker" },
    { label: "3D Designs", icon: "cube" },
  ],
  stats: [{ value: "15+", label: "Years Experience", icon: "award" }, { value: "1,200+", label: "Events Delivered", icon: "crowd" }, { value: "100%", label: "In-House Fabrication", icon: "factory" }],
  cta: { label: "Let's Plan Your Event", href: "/contact-us/" },
  secondaryCta: { label: "View Event Portfolio", href: "/portfolio/event-backdrop/" },
};

const printing: HeroTheme = {
  eyebrow: "PREMIUM LARGE FORMAT & STICKER PRINTING IN THE UAE",
  title: ["High-Impact Large Format &", "Custom Sticker Printing in UAE"],
  tagline: ["In-House Production", "Outdoor Banners & Vehicle Graphics", "Custom Die-Cut Stickers & Labels"],
  features: [
    { label: "Banners & Flex", icon: "banner" },
    { label: "Vinyl Wraps", icon: "vinyl" },
    { label: "Die-Cut Stickers", icon: "sticker" },
    { label: "Roll Labels", icon: "roll" },
    { label: "Window Graphics", icon: "window" },
  ],
  stats: [{ value: "15+", label: "Years Experience", icon: "award" }, { value: "10,000+", label: "Completed Projects", icon: "box" }, { value: "100%", label: "In-House Sharjah Facility", icon: "factory" }],
  cta: { label: "Request Print Quote", href: "/contact-us/" },
  secondaryCta: { label: "View Print Portfolio", href: "/portfolios/" },
};

/** Banner backgrounds are the same images as the live homepage slider, in the same order. */
/** Banner backgrounds are the same images as the live homepage slider, in the same order. */
export const heroSlides: { image: string; alt: string; theme: HeroTheme; framed?: boolean }[] = [
  { image: "/images/hero/slide-00.webp", alt: "Hikma exhibition stand built by Professional Neon", theme: exhibition, framed: true },
  { image: "/images/hero/slide-13.webp", alt: "Illuminated rooftop building sign at night", theme: signage },
  { image: "/images/hero/slide-05.webp", alt: "Printed hoarding and site fencing in the UAE", theme: fencing },
  { image: "/images/hero/slide-12.webp", alt: "Printed construction hoarding with UAE flag artwork", theme: hoarding },
  { image: "/images/hero/slide-11.webp", alt: "Event venue production and staging by Professional Neon", theme: events },
  { image: "/images/hero/slide-14.webp", alt: "Large format printer and custom sticker rolls in Professional Neon's Sharjah facility", theme: printing },
];

export const about = {
  eyebrowLead: "About",
  eyebrowBrand: "PROFESSIONAL NEON",
  heading: "Leading Signage Company in Sharjah | Professional Neon",
  video: { youtubeId: "oruTJYM6i0w", label: "Event Setup", title: "Professional Neon", poster: "/images/home/video-event-setup.webp" },
};

/** "Our Services" cards under the hero (Figma home frame). */
export const homeServices = [
  {
    title: "Fencing Solutions",
    text: "Durable fencing solutions designed for security, privacy and site protection.",
    image: "/images/home/services/Fencing.webp",
    icon: "stage",
    href: "/pvc-fencing-dubai/",
  },
  {
    title: "Exhibition Stands",
    text: "Custom-designed exhibition stands that attract attention and elevate your brand.",
    image: "/images/home/services/exhibition-stands.webp",
    icon: "screen",
    href: "/exhibition-stands-dubai/",
  },
  {
    title: "Hoarding & Branding Solutions",
    text: "High-impact Branding solutions combining site protection with powerful brand visibility.",
    image: "/images/home/services/hoarding.webp",
    icon: "fence",
    href: "/portfolio/fenching-hoardings/",
  },
  {
    title: "Event Production",
    text: "End-to-end event production delivering engaging experiences and seamless execution.",
    image: "/images/home/services/event-production.webp",
    icon: "print",
    href: "/portfolio/event-backdrop/",
  },
  {
    title: "Signage Solutions",
    text: "Custom signage designed to enhance brand visibility and create lasting impressions.",
    image: "/images/home/services/signage.webp",
    icon: "sign",
    href: "/signage/",
  },
] as const;

export const whyChoose = {
  heading: ["Why Choose Professional Neon", "as Your Sharjah Signage Partner"],
  intro:
    "Among various service providers, Professional Neon has the best choice. Our experience and complete service provision have earned us the reputation of being one of the premier signage suppliers in Dubai.",
  points: [
    { icon: "/images/icons/why-award.svg", text: "Our signage company in Sharjah has been providing services since 2006, giving us a wealth of experience of 19 years." },
    { icon: "/images/icons/why-gear.svg", text: "We are fully equipped with the very latest in capable CNC routing, laser cutting, large-format printing, and water-jet cutting." },
    { icon: "/images/icons/why-folder.svg", text: "Check out our strong portfolio built over the years. A significant number of completed projects across retail, real estate, hospitality, and events." },
    { icon: "/images/icons/why-layers.svg", text: "Get service provision with our signage company in Sharjah. We offer everything from signage design and fabrication to exhibition stands, branding, and AV production." },
  ],
  stats: [
    { value: 1000, label: "Valuable Clients" },
    { value: 800, label: "Hoardings installed" },
    { value: 5000, label: "Signage Done" },
    { value: 3000, label: "Events Promoted" },
  ],
};

export const services = [
  {
    id: "img1",
    icon: "/images/icons/card-led.svg",
    title: "LED Display Solution",
    intro:
      "Our LED signage company Sharjah designs and manufactures a wide range of signs. Our service offers clarity, and durability. Be it an illuminated building sign or a digital display, we use LED technology for a solution that stands out day and night. Our clients range from retail outlets to restaurants to corporate brands looking to maximize its visibility in the competitive marketplace.",
    list: [] as string[],
    outro: "",
  },
  {
    id: "img2",
    icon: "/images/icons/card-custom.svg",
    title: "Custom Business Signage",
    intro:
      "As signage suppliers in Dubai, we offer fully customizable signage for businesses. The company manufactures several styles including:",
    list: [
      "3D Acrylic Signs",
      "Letters in Stainless Steel and Aluminum",
      "Illuminated Channel Letters",
      "Indoor Displays & Reception Signs",
    ],
    outro:
      "Using high-end design and fabrication shop equipment, our signage company in Dubai can custom make any sign you envision.",
  },
  {
    id: "img3",
    icon: "/images/icons/card-adv.svg",
    title: "Advertising & Branding Services",
    intro:
      "As the top signage companies in Dubai, we provide a complete range of advertising and branding services to help businesses throughout the UAE. We offer our clients:",
    list: [
      "Custom exhibition stands made to draw attention at trade shows and events.",
      "Full and partial vinyl wraps that will turn your company's vehicles into advertising vehicles.",
      "Printed hoarding to protect sites while also promoting brands and projects.",
      "High-quality printing for banners, posters, billboards, and other sorts of promotional materials.",
      "Audiovisual services in preparation for events, or video production to support signage and branding.",
    ],
    outro: "These services make Professional Neon your complete banding signage supplier in Dubai.",
  },
];

export const faqs = [
  {
    question: "What signage services does Professional Neon offer in Dubai and Sharjah?",
    answer: [
      "Professional Neon is known as one of the most trusted signage companies in Sharjah and Dubai. We offer a comprehensive range of different signage services. Our services include LED Signs, 3D Acrylic and Stainless Steel Letters, Outdoor hoardings and {exhibition stands}, Vehicle branding and large format printing.",
      "Our signage company Dubai and Sharjah also offers Audiovisual and video solutions into our service, so that businesses in the UAE can receive quality signage and branding services that fit to their specific needs.",
    ],
  },
  {
    question: "How long does custom signage installation take?",
    answer: [
      "The completion of installation depends on design and size considerations for each project. We employ the latest technology such as CNC routers, laser cutters, and large printers in the design, fabrication, and installation stages. We ensure to be as efficient as possible whilst maintaining correct accuracy and long lasting quality. To know more about the installation timeline contact our signage company Sharjah today.",
    ],
  },
  {
    question: "Do you provide signage maintenance in Dubai?",
    answer: [
      "We are one of the top top signage companies in Dubai, that is why we cover a wide range of services which includes maintenance as well. We provide maintenance services for existing signs. For an estimate and to discuss your requirements with our staff, get in touch with us.",
    ],
  },
];

export const projects = [
  { title: "Events & Exhibition", href: "/exhibition-stands-dubai/", image: "/images/projects/events-exhibition.png", alt: "Events and exhibition stands by Professional Neon" },
  { title: "Outdoor & Indoor Signage", href: "/portfolio/external-signage/", image: "/images/projects/outdoor-indoor-signage.png", alt: "Outdoor building signage installed by Professional Neon" },
  { title: "Hoarding & Fencing", href: "/portfolio/fenching-hoardings/", image: "/images/projects/hoarding-fencing.png", alt: "Printed hoarding and fencing project in the UAE" },
];

/** Google reviews as shown on the live homepage. */
export const reviews: { name: string; text: string; when?: string }[] = [
  {
    name: "nat cann",
    when: "1 year ago",
    text: "I recently partnered with Professional Neon Advertising in Sharjah, UAE, for branding and signage work, and the experience was excellent from start to finish. Their team was highly professional, responsive, and committed to delivering exactly what my business needed.\n\nThe design solutions they provided were creative, practical, and perfectly aligned with my brand goals. Every detail was handled with care, the turnaround time was quick, and the finished work exceeded my expectations in both quality and presentation.\n\nWhat truly impressed me was their ability to combine creativity with functionality. The materials they produced not only looked great but also added real value by improving my business’s visibility and impact. Their pricing was also very reasonable considering the quality and professionalism delivered.\n\nOverall, doing business with Professional Neon Advertising was smooth and rewarding. I would confidently recommend them to any company or entrepreneur in the UAE looking for dependable, innovative, and high-quality advertising and branding services.",
  },
  {
    name: "Joyce Appiah",
    when: "1 year ago",
    text: "Professional Neon is the most complete and excellent company in the UAE. My first encounter with them was great and overwhelming; their professionalism and customer service were top-notch. Good representation for their name and work.",
  },
  {
    name: "Shanaz Packeer",
    when: "2 years ago",
    text: "Mina and the whole team are extremely helpful for events set up and go the extra mile. It was a pleasant customer experience working with them.",
  },
  {
    name: "Mina geoerge wahba",
    text: "excllent customer services\nI would like to take an opportunity to reintroduce our company professional neon  involved event organizing and manufacturing business for the past 18 years.\nexhibition booths, stands, event management, outdoor campaign, mall kiosks, interior decoration, signage, stage, backdrop with all types of printing Indoor & outdoor  and LED screens (as a rental).",
  },
  { name: "Hozaifah farrukh", text: "nice place" },
  { name: "Mike Traut", text: "Excellent service" },
  { name: "Skifill", text: "Good work and display service" },
  { name: "Th2x", text: "Good company very professional good customer service overall good people love doing business with them" },
];

export const footerAbout =
  "Professional Neon Advertising has been serving clients since 2006, bringing over 17 years of expertise in the industry. We specialize in Signage, Hoarding & Fencing, Events, Exhibition Booths, A/V Equipment, Outdoor & Indoor Advertising and Construction.";
