/**
 * Homepage copy. Everything except the hero slide captions is taken word for
 * word from the live homepage (https://professionalneon.ae/), which already
 * ranks; edit with care.
 */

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

export const about = {
  eyebrowLead: "About",
  eyebrowBrand: "PROFESSIONAL NEON",
  heading: "Leading Signage Company in UAE | Professional Neon",
  video: { youtubeId: "oruTJYM6i0w", label: "Event Setup", title: "Professional Neon", poster: "/images/home/video-event-setup.webp" },
};

/**
 * "Our Services" cards under the hero, in the client's order. points: the three ticked lines on the card.
 * popular: the highlighted card with the "Most Popular" tag.
 */
export const homeServices: {
  title: string;
  text: string;
  points: string[];
  image: string;
  icon: HeroIcon;
  href: string;
  popular?: boolean;
}[] = [
    {
      title: "Exhibition Stands",
      text: "Custom exhibition stand design, fabrication and installation across Dubai, Sharjah and the UAE.",
      points: ["Design and Fabrication", "From Design to Installation", "Competitive Pricing", "Full-Service Production", "Trusted by Clients"],
      image: "/images/home/services/card-exhibition.webp",
      icon: "stand",
      href: "/exhibition-stands-dubai/",
    },
    {
      title: "Event Production",
      text: "Unforgettable events with stunning production.",
      points: [
        "Event Setup & Fabrication",
        "In-House Production",
        "Event Management",
        "Concept to Reality",
        "Custom Stage & Set Design",
        "AV, Lighting & LED Screens",
        "On-Site Technical Support",
        "Trusted by Leading Clients",
      ],
      image: "/images/home/services/card-event.webp",
      icon: "stage",
      href: "/event-production-dubai/",
    },
    {
      title: "Signage Solutions",
      text: "Indoor & outdoor signage that stands out.",
      points: [
        "3D Illuminated Signage",
        "Facade & Rooftop Signage",
        "Pylons & Wayfinding ",
        "Indoor & Safety Signage",
        "Building Facade Signage",
        "ACP Cladding",
        "Lightboxes & Flex Face ",
        "Totem Signs",
        "Neon & LED Signs",
        "Parking & Traffic Signage",
        "LED Digital Displays",
      ],
      image: "/images/home/services/card-signage.webp",
      icon: "sign",
      href: "/signage/",
    },
    {
      title: "Fencing Solutions",
      text: "Secure and branded fencing for construction and events.",
      points: [
        "PVC Echo Panel Fencing",
        "Temporary Site Fencing",
        "Construction Fence",
        "Corrugated Gi Fence",
        "Chain Link Fence",
        "Fence contractor ",
        "Construction hoarding ",
        "PVC fencing installation ",
        "Temporary site fencing supply UAE",
        "Fence branding",
        "Banner printing",
      ],
      image: "/images/home/services/card-fencing.webp",
      icon: "fence",
      href: "/pvc-fencing-dubai/",
    },
    {
      title: "Hoarding & Branding Solutions",
      text: "Maximize your brand presence with striking visuals.",
      points: [
        "Construction Site Hoardings",
        "Brand Hoardings",
        "Printed Vinyl Hoarding Wraps",
        "Mall & Retail Fit-Out Hoardings",
        "Outdoor Advertising Hoardings",
        "Building Wraps ",
        "Project Development Signage",
        "Illuminated Hoarding Signs",
        "Temporary Site Hoarding",
        "Project Signboard",
        "Corporate & Real Estate Hoardings",
        "Aluminum Composite Panel Hoarding",
      ],
      image: "/images/home/services/card-hoarding.webp",
      icon: "screen",
      href: "/hoarding-dubai/",
      popular: true,
    },
    {
      title: "Printing Solutions",
      text: "Large format banner and sticker printing, produced in-house.",
      points: [
        "Sticker Printing",
        "Banner Printing",
        "Vehicle Graphics",
        "Flex & UV Printing",
        "Window Graphics & Frosted",
        "Acrylic & Foam Board Prints",
        "Exhibition Graphics",
        "Mesh Banner Printing",
        "Backlit & Canvas Prints",
        "Roll-Up Stand Print",
        "Pop-Up Stand Print",
      ],
      image: "/images/home/services/card-printing.webp",
      icon: "print",
      href: "/printing-dubai/",
    },
  ];

export const whyChoose = {
  heading: ["Why Choose Professional Neon", "as Your Sharjah Signage Partner"],
  intro:
    "Among various service providers, Professional Neon has the best choice. Our experience and complete service provision have earned us the reputation of being one of the premier signage suppliers in Dubai.",
  points: [
    { icon: "/images/icons/why-award.svg", text: "Our signage company in Sharjah has been providing services since 2006, giving us a wealth of experience of 20+ years." },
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

/** FAQ answers may link with [text](/path/); faqPlainText() strips the markup. */
export const faqLinkPattern = /\[([^\]]+)\]\(([^)]+)\)/g;
export const faqPlainText = (para: string) => para.replace(faqLinkPattern, "$1");

export const faqs = [
  {
    question: "What signage services does Professional Neon offer in Dubai and Sharjah?",
    answer: [
      "Professional Neon is known as one of the most trusted signage companies in Sharjah and Dubai. We offer a comprehensive range of different signage services. Our services include [LED Signs](/signage/), 3D Acrylic and Stainless Steel Letters, [Outdoor hoardings](/construction-fencing-dubai/) and [exhibition stands](/exhibition-stands-dubai/), [Vehicle branding](/portfolio/vehicle-branding/) and large format printing.",
      "Our signage company Dubai and Sharjah also offers Audiovisual and video solutions into our service, so that businesses in the UAE can receive quality signage and branding services that fit to their specific needs.",
    ],
  },
  {
    question: "How long does custom signage installation take?",
    answer: [
      "The completion of installation depends on design and size considerations for each project. We employ the latest technology such as CNC routers, laser cutters, and large printers in the design, fabrication, and installation stages. We ensure to be as efficient as possible whilst maintaining correct accuracy and long lasting quality. To know more about the installation timeline [contact our signage company Sharjah](/contact-us/) today.",
    ],
  },
  {
    question: "Do you provide signage maintenance in Dubai?",
    answer: [
      "We are one of the top top signage companies in Dubai, that is why we cover a wide range of services which includes maintenance as well. We provide maintenance services for existing signs. For an estimate and to discuss your requirements with our staff, [get in touch with us](/contact-us/).",
    ],
  },
];

export const projects = [
  { title: "Events & Exhibition", href: "/exhibition-stands-dubai/", image: "/images/projects/events-exhibition-v2.webp", alt: "Events and exhibition stands by Professional Neon" },
  { title: "Outdoor & Indoor Signage", href: "/portfolio/external-signage/", image: "/images/projects/outdoor-indoor-signage-v2.webp", alt: "Outdoor building signage installed by Professional Neon" },
  { title: "Hoarding & Fencing", href: "/portfolio/fencing-hoardings/", image: "/images/projects/hoarding-fencing-v2.webp", alt: "Printed hoarding and fencing project in the UAE" },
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
  "Professional Neon Advertising has been serving clients since 2006, bringing 20+ years of expertise in the industry. We specialize in Signage, Hoarding & Fencing, Events, Exhibition Booths, A/V Equipment, Outdoor & Indoor Advertising and Construction.";
