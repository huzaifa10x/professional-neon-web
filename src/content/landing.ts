/**
 * Service landing pages (Exhibition Stands, Construction Fencing, Outdoor Signage,
 * PVC Fencing, Signage, Event Production). Text, headings and heading levels are taken
 * from the live professionalneon.ae pages, which already rank; edit with care. The
 * Event Production page copy comes from the client document (Event_PAGE.docx).
 * In article text, [label](/path/) marks an inline link, as on the live page.
 */

export type HeadingTag = "h1" | "h2" | "h3" | "h5" | "p";

export type LandingPage = {
  slug: string;
  path: string;
  /** <title> and meta description as on the live page. */
  title: string;
  description: string;
  banner: string;
  bannerAs: "h1" | "h2";
  bannerImage: string;
  /** Optional image used in the landing page article section. */
  sectionImage?: string;
  crumb: string;
  /** Heading level of each repeated block, matching the live page. */
  tags: { aboutEyebrow: HeadingTag; introHeading: HeadingTag; consult: HeadingTag; eyebrow: HeadingTag; why: HeadingTag; cta: HeadingTag };
  introHeading: string;
  /** Replaces the shared intro text, video and second button with this page's own copy, project photo and three facts. */
  intro?: {
    text: string;
    image: { src: string; alt: string; caption?: string; position?: string };
    second: { label: string; href: string };
    /** Ticked capability points shown under the intro (event page, per client document). */
    features?: string[];
    facts: { icon: "award" | "factory" | "pin" | "fence"; title: string; note: string }[];
  };
  solutions: { eyebrow: string; heading: string; text?: string };
  /** Service tiles (name and one-line note) shown above the project carousel. */
  solutionTiles?: { title: string; note: string }[];
  /** Icon on the service tiles; fence when not set. */
  solutionTileIcon?: "fence" | "sign";
  /** Project photos shown in the solutions carousel. */
  gallery: { src: string; alt: string }[];
  /** Signage page: category cards instead of a carousel. */
  cards?: { title: string; href: string; image: string }[];
  article: { type: "h2" | "h3" | "p" | "li"; text: string }[];
  /** sections: the article is laid out as designed sections (ArticleSections) instead of one text column. */
  articleLayout?: "sections";
  faqs?: { q: string; a: string }[];
  specialize: string;
  why: string;
};

/** "We also specialize in" cards shared by all landing pages. */
export const specialties = [
  {
    "title": "3D Illuminated Signage",
    "description": "Precision 3D letters & halo-lit logos",
    "href": "/portfolio/3d-letters/",
    "image": "/wp-content/uploads/2025/10/signboard-15-768x576.jpeg"
  },
  {
    "title": "Facade & Rooftop Signage",
    "description": "High-rise rooftop & architectural signs",
    "href": "/portfolio/external-signage/",
    "image": "/wp-content/uploads/2025/10/damac-sign-3-768x810.jpg"
  },
  {
    "title": "Pylons & Wayfinding",
    "description": "External directional & pylon totems",
    "href": "/portfolio/directional-sign/",
    "image": "/wp-content/uploads/2025/10/direction-sign-4.jpg"
  },
  {
    "title": "Indoor & Safety Signage",
    "description": "Office directories & HSE compliant signs",
    "href": "/portfolio/emg-caution-signs/",
    "image": "/wp-content/uploads/2022/11/Emg-Caution9.jpg"
  },
  {
    "title": "Building Facade Signage",
    "description": "Full-scale exterior facade branding",
    "href": "/portfolio/building-directory-sign/",
    "image": "/wp-content/uploads/2022/11/Building-Dirctory4.jpg"
  },
  {
    "title": "ACP Cladding",
    "description": "Architectural composite panel facade wraps",
    "href": "/portfolio/acp-cladding/",
    "image": "/wp-content/uploads/2025/10/acp-cladding.jpg"
  },
  {
    "title": "Lightboxes & Flex Face",
    "description": "Evenly backlit signage & lightboxes",
    "href": "/portfolio/acrylic-sign/",
    "image": "/wp-content/uploads/2025/10/indoor-sticker-4-768x576.jpeg"
  },
  {
    "title": "Totem Signs",
    "description": "Freestanding totem & monument signs",
    "href": "/portfolio/totem-signs/",
    "image": "/wp-content/uploads/2022/11/Metal-Sign9.jpg"
  },
  {
    "title": "Neon & LED Signs",
    "description": "Custom glass neon & flexible LED signs",
    "href": "/portfolio/restaurant-sign/",
    "image": "/wp-content/uploads/2025/10/siganage-21-768x576.jpeg"
  },
  {
    "title": "Parking & Traffic Signage",
    "description": "Parking lot guides, poles & traffic signage",
    "href": "/portfolio/traffic-car-parking-signs/",
    "image": "/wp-content/uploads/2025/10/traffic-sign.jpeg"
  }
];

export const whyPoints = [
  "20+ years of proven expertise in the UAE market",
  "Full-service production — from design to installation",
  "Fast delivery and high-quality craftsmanship",
  "Competitive pricing and reliable support",
  "Trusted by leading brands and corporate clients",
];

export const landingPages: LandingPage[] = [
  {
    "slug": "exhibition-stands-dubai",
    "path": "/exhibition-stands-dubai/",
    "title": "Exhibition Stand Contractor in Dubai | Professional Neon",
    "description": "Professional exhibition stand contractor in Dubai. Custom trade show displays, booth design & construction. Contact us for exhibition solutions.",
    "banner": "Exhibition Stand Company In UAE",
    "bannerAs": "h1",
    "bannerImage": "/images/hero/banner-exhibition.webp",
    "crumb": "Exhibition",
    "tags": {
      "aboutEyebrow": "p",
      "introHeading": "h2",
      "consult": "p",
      "eyebrow": "p",
      "why": "p",
      "cta": "h2"
    },
    "introHeading": "Your Trusted Exhibition Stand Design & Build Partner in Dubai",
    "intro": {
      "text": "Creative exhibition stands, custom fabrication and professional installation across the UAE.",
      "image": { "src": "/images/pages/exhibition-stand-about.webp", "alt": "Curved white exhibition stand with green wall panels, display screen and seating, built by Professional Neon", "caption": "Real completed exhibition project" },
      "second": { "label": "View Projects", "href": "/portfolio/event-backdrop/" },
      "facts": [
        { "icon": "award", "title": "Since 2006", "note": "Company experience" },
        { "icon": "factory", "title": "Fabrication", "note": "Production capabilities" },
        { "icon": "pin", "title": "Across UAE", "note": "Service coverage" }
      ]
    },
    "solutions": {
      "eyebrow": "Exhibition",
      "heading": "💡 Exhibition Stand Suppliers in Dubai - Our Exhibition Solutions"
    },
    "gallery": [
      {
        "src": "/images/projects/booths/gilead-2026.webp",
        "alt": "Gilead exhibition stand by Professional Neon"
      },
      {
        "src": "/images/projects/booths/royal-booth.webp",
        "alt": "Royal Booth exhibition stand by Professional Neon"
      },
      {
        "src": "/images/projects/booths/astrazeneca-2026.webp",
        "alt": "Astrazeneca exhibition stand by Professional Neon"
      },
      {
        "src": "/images/projects/booths/hta-2026.webp",
        "alt": "HTA exhibition stand by Professional Neon"
      },
      {
        "src": "/images/projects/booths/bookfair-2025.webp",
        "alt": "Bookfair exhibition stand by Professional Neon"
      },
      {
        "src": "/images/projects/booths/bookfair-gate-2026.webp",
        "alt": "Bookfair Gate exhibition stand by Professional Neon"
      },
      {
        "src": "/images/projects/booths/golfood-expo-2026.webp",
        "alt": "Golfood Expo exhibition stand by Professional Neon"
      },
      {
        "src": "/images/projects/booths/sma-2026.webp",
        "alt": "SMA exhibition stand by Professional Neon"
      },
      {
        "src": "/images/projects/booths/sma-2-2026.webp",
        "alt": "SMA exhibition stand by Professional Neon"
      },
      {
        "src": "/images/projects/booths/sesco-2026.webp",
        "alt": "SESCO exhibition stand by Professional Neon"
      },
      {
        "src": "/images/projects/booths/whx-2025.webp",
        "alt": "WHX exhibition stand by Professional Neon"
      },
      {
        "src": "/images/projects/booths/msd-festival-2026.webp",
        "alt": "MSD Festival exhibition stand by Professional Neon"
      },
      {
        "src": "/images/projects/booths/nokia-2025.webp",
        "alt": "Nokia exhibition stand by Professional Neon"
      },
      {
        "src": "/images/projects/booths/biovico.webp",
        "alt": "BIOVICO exhibition stand by Professional Neon"
      },
      {
        "src": "/images/projects/booths/ehs-2026.webp",
        "alt": "EHS exhibition stand by Professional Neon"
      },
      {
        "src": "/images/projects/booths/golfood-manoufatory.webp",
        "alt": "GOLFOOD MANOUFATORY exhibition stand by Professional Neon"
      },
      {
        "src": "/images/projects/booths/hive-furniture-2026.webp",
        "alt": "Hive Furniture exhibition stand by Professional Neon"
      },
      {
        "src": "/images/projects/booths/golfood-2026.webp",
        "alt": "Golfood exhibition stand by Professional Neon"
      },
      {
        "src": "/images/projects/booths/25-kiosk.webp",
        "alt": "25 Kiosk exhibition stand by Professional Neon"
      },
      {
        "src": "/images/projects/booths/kabi-2025.webp",
        "alt": "Kabi exhibition stand by Professional Neon"
      },
      {
        "src": "/images/projects/booths/msd-2-2026.webp",
        "alt": "MSD exhibition stand by Professional Neon"
      },
      {
        "src": "/images/projects/booths/new-bridge-2026.webp",
        "alt": "New Bridge exhibition stand by Professional Neon"
      },
      {
        "src": "/images/projects/booths/new-bridge-festival-2026.webp",
        "alt": "New Bridge Festival exhibition stand by Professional Neon"
      },
      {
        "src": "/images/projects/booths/global-scoor-2026.webp",
        "alt": "Global Scoor exhibition stand by Professional Neon"
      },
      {
        "src": "/images/projects/booths/red-2026.webp",
        "alt": "RED exhibition stand by Professional Neon"
      },
      {
        "src": "/images/projects/booths/sha-2026.webp",
        "alt": "SHA exhibition stand by Professional Neon"
      },
      {
        "src": "/images/projects/booths/astrazeneca-2.webp",
        "alt": "Astrazeneca exhibition stand by Professional Neon"
      }
    ],
    "article": [
      {
        "type": "h2",
        "text": "An Exhibition Stand Contractor That Helps You Get Noticed"
      },
      {
        "type": "p",
        "text": "You paid for the space. Don't let people walk straight past it. Your stand has that moment to say who you are and why it’s worth coming closer. As an exhibition stand contractor in UAE, Professional Neon designs it with that moment in mind."
      },
      {
        "type": "p",
        "text": "We are an exhibition stand design company in Dubai that takes your brand from first concept to 3D design, fabrication and installation. We’ve been in the signage and advertising industry since 2006, so graphics, lettering and lighting are familiar ground for us as an exhibition stand design and build company."
      },
      {
        "type": "p",
        "text": "Tell us what you’re launching, who you want to meet and how much space you’ve booked. A good exhibition stand builder in Dubai should ask those questions before drawing anything, whether you need a compact custom exhibition booth or a larger structure."
      },
      {
        "type": "h2",
        "text": "Custom Exhibition Stand Design in Dubai, Built Around Your Goals"
      },
      {
        "type": "p",
        "text": "A stand for collecting leads works differently from one for showing machinery or hosting meetings. We start with your objectives, audience, floor space, design preferences and budget."
      },
      {
        "type": "p",
        "text": "Our custom exhibition stand design in Dubai turns that brief into a 3D concept. Your exhibition booth design shows the layout, counters, lighting and visitor areas before manufacturing begins."
      },
      {
        "type": "p",
        "text": "Think about how a visitor moves. What do they see from the aisle, where do they stop, and where can a longer conversation happen? Those answers shape our trade show booth design in Dubai."
      },
      {
        "type": "p",
        "text": "Materials come next. Lightweight aluminium frames, customised panels, premium finishes and branded displays can be combined to suit the stand and how you plan to use it."
      },
      {
        "type": "p",
        "text": "Printing, illuminated signage, LED lighting and audiovisual technology can be built into the exhibition stand fabrication from the start, so screens and graphics don’t feel like afterthoughts."
      },
      {
        "type": "h2",
        "text": "From First Sketch to Show Floor"
      },
      {
        "type": "p",
        "text": "As a full-service exhibition stand contractor in Dubai, we handle design, fabrication, branding, transport, installation and project management. Choose the part of the job you want to know more about."
      },
      {
        "type": "h3",
        "text": "Trade Show Booth Design That Gives People a Reason to Stop"
      },
      {
        "type": "p",
        "text": "A trade show puts you close to potential customers, with competitors just along the aisle. Our trade show booth design in Dubai plans layout, graphics and product displays to help your brand stand out. The aim is a booth that looks good and is easy to step into."
      },
      {
        "type": "p",
        "text": "Good exhibition stand manufacturers in Dubai also think about the people working inside it. Your team needs room to greet visitors, demonstrate a product and talk without blocking the entrance. We plan lighting, materials and display arrangements around how you expect to use the space, whether it’s a simple promotional display or a fully branded booth."
      },
      {
        "type": "li",
        "text": "Branded exhibition booths"
      },
      {
        "type": "li",
        "text": "Promotional backdrops"
      },
      {
        "type": "li",
        "text": "Customised display counters"
      },
      {
        "type": "li",
        "text": "Product presentation areas"
      },
      {
        "type": "li",
        "text": "Visual branding and graphics"
      },
      {
        "type": "h3",
        "text": "Exhibition Stand Manufacturing With Care in the Detail"
      },
      {
        "type": "p",
        "text": "Visitors see your stand up close, so joints, finishes and graphics matter. As an exhibition stand manufacturers in dubai, we build to your approved design. Quotations reflect booth size, complexity, materials, lighting and installation needs."
      },
      {
        "type": "p",
        "text": "Our exhibition stand fabrication covers everything from single display components to complete custom booths. Production follows the design you’ve approved, with attention to material selection, accurate fabrication and clean presentation. If your budget is fixed, tell us at the start so materials and complexity can be weighed before anything is built."
      },
      {
        "type": "li",
        "text": "CNC routing and laser cutting"
      },
      {
        "type": "li",
        "text": "Large-format printing"
      },
      {
        "type": "li",
        "text": "Booth structures and display panels"
      },
      {
        "type": "li",
        "text": "Custom branded components"
      },
      {
        "type": "li",
        "text": "Finishing to the approved design"
      },
      {
        "type": "h3",
        "text": "Modular & Double Decker Exhibition Stands"
      },
      {
        "type": "p",
        "text": "Exhibiting more than once? Modular exhibition stands can be reconfigured and reused for different spaces. For a larger floor area, double decker exhibition stands can add room for meetings and hospitality."
      },
      {
        "type": "p",
        "text": "The choice depends on your calendar as much as your floor plan. A modular custom exhibition booth suits a company that appears at several shows with different stand sizes. A double decker concept suits a larger space where product displays downstairs and quieter conversations need to happen side by side. We develop concepts according to your project specifications."
      },
      {
        "type": "li",
        "text": "Modular display structures"
      },
      {
        "type": "li",
        "text": "Adaptable layouts for repeat events"
      },
      {
        "type": "li",
        "text": "Private meeting areas"
      },
      {
        "type": "li",
        "text": "Hospitality and presentation spaces"
      },
      {
        "type": "li",
        "text": "Concepts to suit your space and budget"
      },
      {
        "type": "h3",
        "text": "Installation & Project Management Without the Loose Ends"
      },
      {
        "type": "p",
        "text": "A good design still has to arrive, fit together and be ready for visitors. Our exhibition stand installation in Dubai covers on-site coordination to the agreed scope. We can also plan for dismantling after the event."
      },
      {
        "type": "p",
        "text": "As an exhibition stand design and build company, we can stay with the project from production planning to on-site setup. Structure, graphics, finishing and lighting are checked against the approved design, so your team can turn its attention to visitors. The exact services depend on the scope agreed for your event."
      },
      {
        "type": "li",
        "text": "Transportation"
      },
      {
        "type": "li",
        "text": "Booth assembly and installation"
      },
      {
        "type": "li",
        "text": "Branding placement and lighting coordination"
      },
      {
        "type": "li",
        "text": "Final presentation checks"
      },
      {
        "type": "li",
        "text": "Dismantling"
      },
      {
        "type": "h2",
        "text": "Exhibition Stands in Dubai, Sharjah & Abu Dhabi"
      },
      {
        "type": "h3",
        "text": "Wherever You Exhibit, Professional Neon Shows Up Ready"
      },
      {
        "type": "p",
        "text": "As an exhibition stand contractor in Dubai, we work across the UAE. You might be preparing for an international trade fair in Dubai, a corporate exhibition in Abu Dhabi or a promotional event in Sharjah."
      },
      {
        "type": "p",
        "text": "We serve these cities and other UAE locations. Share the venue and dates early, and we can plan exhibition stand installation in Dubai or elsewhere around your event."
      },
      {
        "type": "h3",
        "text": "One Team for the Whole Look"
      },
      {
        "type": "p",
        "text": "Our background in signage, branding, fabrication and event production supports our work as an exhibition stand manufacturer in Dubai, so the parts of your stand fit together."
      },
      {
        "type": "p",
        "text": "If you want an exhibition stand design company in Dubai that can also make your lettering, backdrops and displays, start with a conversation about your space."
      },
      {
        "type": "h2",
        "text": "Why Choose a Professional Neon for Your Exhibition Stand?"
      },
      {
        "type": "li",
        "text": "A UAE exhibition stand contractor with industry experience since 2006"
      },
      {
        "type": "li",
        "text": "Custom designs based on your brand identity"
      },
      {
        "type": "li",
        "text": "3D concepts you can see before manufacturing"
      },
      {
        "type": "li",
        "text": "Fabrication with CNC routing, laser cutting and printing"
      },
      {
        "type": "li",
        "text": "Branding, graphics and illuminated displays"
      },
      {
        "type": "li",
        "text": "Transport, installation and project coordination"
      },
      {
        "type": "li",
        "text": "Support in Dubai, Sharjah, Abu Dhabi and across the UAE"
      },
      {
        "type": "h2",
        "text": "Looking for an Exhibition Stand Builder in Dubai?"
      },
      {
        "type": "p",
        "text": "Contact Professional Neon, your exhibition stand contractor in UAE, with your event date, stand size and ideas. We’ll discuss your requirements and prepare a customised quotation."
      },
      {
        "type": "h2",
        "text": "Who We Build Stands For"
      },
      {
        "type": "li",
        "text": "Exhibitors at trade shows: product displays and branded booths"
      },
      {
        "type": "li",
        "text": "Corporate teams: exhibition and event presentation"
      },
      {
        "type": "li",
        "text": "Brands launching products: focused display areas"
      },
      {
        "type": "li",
        "text": "Repeat exhibitors: modular, reusable layouts"
      },
      {
        "type": "li",
        "text": "Companies with large floor space: double decker concepts"
      },
      {
        "type": "li",
        "text": "Businesses meeting clients on site: hospitality and meeting areas"
      },
      {
        "type": "li",
        "text": "Event marketers: promotional backdrops and branding"
      }
    ],
    "specialize": "Exhibition Stand Design Company in Dubai",
    "why": "💪 Why Choose Professional Neon Advertising for Your Exhibition Stand?"
  },
  {
    "slug": "construction-fencing-dubai",
    "path": "/construction-fencing-dubai/",
    "title": "Construction Fencing in Dubai | Professional Neon",
    "description": "Professional construction fencing in Dubai. Secure temporary fencing for construction sites across UAE. Fast installation & competitive rates.",
    "banner": "Construction Fencing in Dubai",
    "bannerAs": "h1",
    "bannerImage": "/images/hero/slide-12.webp",
    "crumb": "Construction Fencing",
    "tags": {
      "aboutEyebrow": "p",
      "introHeading": "h2",
      "consult": "p",
      "eyebrow": "p",
      "why": "p",
      "cta": "h2"
    },
    "introHeading": "Dubai's trusted Construction Fencing Experts Since 2006",
    "solutions": {
      "eyebrow": "Construction Fencing",
      "heading": "💡 Our Professional Construction Fencing in Dubai"
    },
    "gallery": [
      {
        "src": "/wp-content/uploads/elementor/thumbs/Emg-Caution5-600x380-1-3-rusi9bgg7p3814to3oyr14ju5t8k0qw0itfeetrkbk.jpg",
        "alt": "Construction site fencing and hoarding installed by Professional Neon, photo 1"
      },
      {
        "src": "/wp-content/uploads/elementor/thumbs/Restuarant-Sign13-600x380-3-1-rusi7vrbrt4gakwrhkm9pzlhhmbd9e6rzpjp0lw7ts.jpg",
        "alt": "Construction site fencing and hoarding installed by Professional Neon, photo 2"
      },
      {
        "src": "/wp-content/uploads/elementor/thumbs/Building-Dirctory14-600x380-4-rusi9om6vdl8joajyunj018ah7fp0ic98mk74p81wg.jpg",
        "alt": "Construction site fencing and hoarding installed by Professional Neon, photo 3"
      },
      {
        "src": "/wp-content/uploads/elementor/thumbs/Traffic-Parking2-1-rusi906dxons5ta1xk3877eb16s5gdn8h9lkni8ae8.jpg",
        "alt": "Construction site fencing and hoarding installed by Professional Neon, photo 4"
      },
      {
        "src": "/wp-content/uploads/elementor/thumbs/Vehicle-Branding10-600x380-1-3-rusi9aim0v1xpiv196k4gmsdkfd6t1sa6orwxjsyhs.jpg",
        "alt": "Construction site fencing and hoarding installed by Professional Neon, photo 5"
      },
      {
        "src": "/wp-content/uploads/elementor/thumbs/Acrylic-Sign13-600x380-1-2-rusi83a1aheqvglu9nva9xp68paayz0moqrkutl2g0.jpg",
        "alt": "Construction site fencing and hoarding installed by Professional Neon, photo 6"
      },
      {
        "src": "/wp-content/uploads/elementor/thumbs/Building-Dirctory6-1-rusi9yyeyjze3dvjah4f9gmd0g0qd6hay1qjeqsq00.jpg",
        "alt": "Construction site fencing and hoarding installed by Professional Neon, photo 7"
      },
      {
        "src": "/wp-content/uploads/elementor/thumbs/Construction-Sign1-rusia8csuwc9bhhvrl6oye8yyaqei5imbc9e7ies9s.jpg",
        "alt": "Construction site fencing and hoarding installed by Professional Neon, photo 8"
      },
      {
        "src": "/wp-content/uploads/elementor/thumbs/Construction-Sign2-600x380-1-2-rusi9nocojjy82bx4c8wfjgtvtkbst8iwhwpnf9g2o.jpg",
        "alt": "Construction site fencing and hoarding installed by Professional Neon, photo 9"
      },
      {
        "src": "/wp-content/uploads/elementor/thumbs/Construction-Sign3-1-rusia8csuwc9bhhvrl6oye8yyaqei5imbc9e7ies9s.jpg",
        "alt": "Construction site fencing and hoarding installed by Professional Neon, photo 10"
      },
      {
        "src": "/wp-content/uploads/elementor/thumbs/Construction-Sign5-600x380-1-rusia2prpw4jdtq2oiqxjfo7dzi77yw8akchbun5b4.jpg",
        "alt": "Construction site fencing and hoarding installed by Professional Neon, photo 11"
      },
      {
        "src": "/wp-content/uploads/elementor/thumbs/Construction-Sign7-rusia7eyo2ayzvj8x2s2dwhicwv1agevz7lwq8g6g0.jpg",
        "alt": "Construction site fencing and hoarding installed by Professional Neon, photo 12"
      },
      {
        "src": "/wp-content/uploads/elementor/thumbs/Construction-Sign8-rusia6h4h89oo9km2kdfteq1rizo2rb5n2yf8yhkm8.jpg",
        "alt": "Construction site fencing and hoarding installed by Professional Neon, photo 13"
      },
      {
        "src": "/wp-content/uploads/elementor/thumbs/Directional-Sign18-1-2-pxel8aqkjg1nt16ebim6nrg9u1wmi88oag6zj099k0.jpg",
        "alt": "Construction site fencing and hoarding installed by Professional Neon, photo 14"
      }
    ],
    "article": [
      {
        "type": "h2",
        "text": "Professional Construction Fencing in Dubai"
      },
      {
        "type": "p",
        "text": "Professional Neon offers reliable solutions for construction fencing in Dubai. We have experience working with [contractors](/exhibition-stands-dubai/), developers, and construction companies all over the UAE. With 20+ years of experience in construction and industrial products, we are experts at providing fencing. We offer an efficient and compliant solution all while making sure the site is safe for trailers, scopes of work, and the public."
      },
      {
        "type": "p",
        "text": "Our fencing systems are designed to meet industry standards. It is engineered to provide a secure barrier against unauthorized entry, site-access, or injury to construction workers, equipment, or the public. Professional Neon offers short term rentals and long-term solutions throughout all of Dubai, Abu Dhabi, and Sharjah anywhere you need Fencing."
      },
      {
        "type": "p",
        "text": "For clients looking for an alternative or a durable option, we also supply PVC fencing with weather resistance and durability for rough climate. Connect with us today to get PVC or construction fencing in Dubai."
      },
      {
        "type": "h2",
        "text": "Temporary Construction Fence Solutions"
      },
      {
        "type": "p",
        "text": "Construction sites require fencing that protects against unauthorized access and potential hazards. Professional Neon delivers temporary construction fencing that has strength with flexibility. Our fences allow contractors to manage projects efficiently without permanent infrastructure."
      },
      {
        "type": "p",
        "text": "Each temporary construction fence is fabricated using high-quality materials. Our fences are suitable for safety as well as promotional purposes."
      },
      {
        "type": "p",
        "text": "Want to learn more about our safety solutions? Check out our temporary construction fencing portfolio to see examples of how we have helped ensure secure and compliant operations across the UAE."
      },
      {
        "type": "h2",
        "text": "Construction Site Safety & Security"
      },
      {
        "type": "p",
        "text": "At any job site, safety and compliance are necessary concerns. Professional Neon supplies temporary construction fencing that is compliant with UAE regulations for construction sites. Our fences also help contractors comply with safety requirements. They provide perimeter protection to establish protection for workers, pedestrians, and surrounding equipment, lessening risks while construction is in progress."
      },
      {
        "type": "p",
        "text": "A temporary fencing construction site offers intervention for safety reasons. It’s also a fundamental aspect of site security. Delayed work and theft of materials and machines will be costly for the contractor due to unauthorized access. When contractors partner with Professional Neon for construction fencing, they can focus on work while knowing their site is completely secure."
      },
      {
        "type": "p",
        "text": "To facilitate efficiency in set up, our team will use the most efficient equipment, along with qualified labor. For businesses in Dubai, Abu Dhabi and Sharjah, this will allow less time that the site is wasted, therefore more time delivering on projects. Reach out to us and set up a temporary fencing construction site without any hassle."
      },
      {
        "type": "h3",
        "text": "Temporary Fencing Installation"
      },
      {
        "type": "p",
        "text": "Professional Neon focuses on quick, temporary fencing construction site setup at commercial projects by having an efficient process. Every phase of the project, from the initial consultation to on-site setup, is designed to promote safety. We have a trusted team who works with compliance and efficiency. They have years of experience and work closely with contractors and developers. They are well-equipped to provide fencing solutions that enhance security and meet the needs of the project requirements."
      },
      {
        "type": "p",
        "text": "What sets apart our service is our extremely fast delivery without compromising on durability. There are many deadlines on construction projects and temporary construction sites may need fencing at short notice. Professional Neon is ready to serve. Every fence is designed to withstand the heat, dust and heavy use, with the fluctuations of conditions in Dubai during the project lifecycle."
      },
      {
        "type": "p",
        "text": "The flexibility of our fencing products is another major benefit of our systems. Being modular and adjustable, these systems can be modified, moved, or expanded at the direction of the construction site. All large-scale developments will be aided by this flexibility, as layouts may vary from phase-to-phase during construction. Instead of facing delays or costly replacements, contractors can easily modify the fencing to reflect their new needs and conditions."
      },
      {
        "type": "p",
        "text": "With 20+ years of experience and advanced machinery at our disposal, clients can have confidence that Professional Neon will be on-site delivering reliable fencing the moment it is needed. No matter if it is a small-scale task or a complicated development, we ensure every installation will assist in the safety and security of a site. We are your reliable choice for temporary fencing in Dubai and the UAE."
      },
      {
        "type": "h3",
        "text": "Construction Fence Rental Options"
      },
      {
        "type": "p",
        "text": "Professional Neon understands that not all projects will require permanent fencing. That is why we offer construction fence rental options. Renting is a great option for contractors looking for enhanced flexibility and cost savings. No need for sacrificing the safety and compliance they are required to provide on site due to budget constraints."
      },
      {
        "type": "p",
        "text": "Rental fences are a great option that provide all the benefits of secure, high-quality construction fencing which contractors need. Upon the project completion, you can get them removed which eliminates storage costs in the long term and additional investment."
      },
      {
        "type": "p",
        "text": "For clients managing multiple projects across the UAE, rental options will ensure consistency of quality and availability whenever you need them. You can trust that Professional Neon can support your project schedule and budget with each rental fence application."
      },
      {
        "type": "p",
        "text": "Connect if you are a contractor who would like to discuss rental vs. purchase for your next project. Reach out directly through our contact page for a temporary construction fence and we will customize any advisory for your project requirements."
      }
    ],
    "specialize": "Comprehensive Signage Advertising Solutions",
    "why": "💪 Why Professional Neon Advertising Is the Right Choice for Construction Fencing"
  },
  {
    "slug": "outdoor-signage-dubai",
    "path": "/outdoor-signage-dubai/",
    "title": "Outdoor Signage Company in Dubai | Professional Neon",
    "description": "Top outdoor signage company in Dubai specializing in external signs, LED displays & building signage. Premium quality & professional installation.",
    "banner": "Outdoor Signage Companies in Dubai",
    "bannerAs": "h1",
    "bannerImage": "/images/hero/slide-10.webp",
    "crumb": "Outdoor Signage",
    "tags": {
      "aboutEyebrow": "p",
      "introHeading": "h2",
      "consult": "p",
      "eyebrow": "p",
      "why": "p",
      "cta": "h2"
    },
    "introHeading": "Dubai's trusted Outdoor Signage Experts Since 2006",
    "solutions": {
      "eyebrow": "Outdoor Signage",
      "heading": "💡 Our Outdoor Signage Solutions"
    },
    "gallery": [
      {
        "src": "/wp-content/uploads/elementor/thumbs/banner-1-q1yi10olucy7jilwsi0gdm4t71s3xmjc6zw6pw2q3k.jpeg",
        "alt": "Outdoor sign made and installed by Professional Neon, photo 1"
      },
      {
        "src": "/wp-content/uploads/elementor/thumbs/About-Us-banner-1-scaled-rc6no57cdb67x52pdt73nhn77bpwte4j25d8bbm3z4.jpg",
        "alt": "Outdoor sign made and installed by Professional Neon, photo 2"
      },
      {
        "src": "/wp-content/uploads/elementor/thumbs/banner-2-q1yi12ka810s6qj6hitpilnqdtiud0qsv975ofzxr4.jpeg",
        "alt": "Outdoor sign made and installed by Professional Neon, photo 3"
      },
      {
        "src": "/wp-content/uploads/elementor/thumbs/banner-8-q1yi1cwib7exqg45t5als11sx23vpovukodhyhkluo.jpeg",
        "alt": "Outdoor sign made and installed by Professional Neon, photo 4"
      },
      {
        "src": "/wp-content/uploads/elementor/thumbs/banner-q1yi1wn4aq5yi9bhlvtrqe2he5el7c27ne2p1arc80.jpeg",
        "alt": "Outdoor sign made and installed by Professional Neon, photo 5"
      },
      {
        "src": "/wp-content/uploads/elementor/thumbs/banner-18-q1yi1ttlq823jffl2clw0ws3lzshk8r0n048lgviqo.jpeg",
        "alt": "Outdoor sign made and installed by Professional Neon, photo 6"
      },
      {
        "src": "/wp-content/uploads/elementor/thumbs/banner-11-q1yi1jhdn1nxzpulqq4zrhe12r7g7klyxkxwbfaun4.jpeg",
        "alt": "Outdoor sign made and installed by Professional Neon, photo 7"
      },
      {
        "src": "/wp-content/uploads/elementor/thumbs/banner-3-q1yi14fylp3ctygg6jmynl6nkl9ksey9jii4mzx5eo.jpeg",
        "alt": "Outdoor sign made and installed by Professional Neon, photo 8"
      },
      {
        "src": "/wp-content/uploads/elementor/thumbs/banner-5-rushw7lgwv5a4vv2n1019fmfyduaoourdxxnhx7734.jpeg",
        "alt": "Outdoor sign made and installed by Professional Neon, photo 9"
      },
      {
        "src": "/wp-content/uploads/elementor/thumbs/banner-4-rushw8jb3p6kghtphjentxdwjrpnwdyhq2l4z75sww.jpeg",
        "alt": "Outdoor sign made and installed by Professional Neon, photo 10"
      }
    ],
    "article": [
      {
        "type": "h2",
        "text": "Leading Outdoor Signage Company in Dubai"
      },
      {
        "type": "p",
        "text": "Professional Neon is a prominent outdoor signage companies in Dubai. We are well-versed in creating tough, high-visibility durable signs that are effective in building brand recognition throughout the UAE. With 20+ years in business, Professional Neon has completed numerous external signage programs for companies in retail, hospitality, real estate and events."
      },
      {
        "type": "p",
        "text": "The complete service provided at Professional Neon is by hand at our in-house sign manufacturing center. This boasts a full range of CNC routers, laser cutters, and large format printers ensuring precision and finish."
      },
      {
        "type": "p",
        "text": "Professional Neon is regarded as one of the leading outdoor signage companies in Dubai. We are proud to deliver design creativity and engineering accuracy. Our signage solutions are designed and engineered to meet and withstand Dubai’s climate. We also focus on aesthetic considerations as a long-term branding and advertising solution."
      },
      {
        "type": "h2",
        "text": "External Signage Solutions"
      },
      {
        "type": "p",
        "text": "Professional Neon provides complete external signage services. We offer everything from design and fabrication to installation and maintenance. The team’s skilled professionals work alongside clients to gain an understanding of their business objectives. That is how we create visual identity prior to developing signage that conveys their message to the public."
      },
      {
        "type": "p",
        "text": "Outdoor signage is significant in creating a positive first impression. Each sign is manufactured using quality materials and finishes that are weather resistant. They are built to withstand all of the elements (heat, dust, humidity) while still looking fresh and newer, not faded or corroded."
      },
      {
        "type": "p",
        "text": "Be an illuminated sign for a retail space, signage for commercial buildings, or a universal advertisement display, we are ready to serve. Professional Neon makes sure that every design is functional and attractive while being constructed with quality materials."
      },
      {
        "type": "h2",
        "text": "Types of Outdoor Signage We Offer"
      },
      {
        "type": "p",
        "text": "As a full-service sign manufacturer in Dubai, Professional Neon has all your outdoor signage needs covered for a variety of branding and visibility needs."
      },
      {
        "type": "h3",
        "text": "LED Outdoor Displays"
      },
      {
        "type": "p",
        "text": "Professional Neon’s LED outdoor displays integrate bright images with energy-efficient lighting technology. They are the ideal sign option for any business that wants to attract attention day or night, all while delivering high brightness and customizable formats. Weatherproof materials ensure performance in extreme Dubai conditions, even making it one of the most prescribed signage options for clients."
      },
      {
        "type": "h3",
        "text": "Building Signage"
      },
      {
        "type": "p",
        "text": "For corporate offices, retail centers and hospitality functions, Professional Neon can design and install high-quality building signage that accents any architectural detail. Building signage systems are produced in a variety of materials, including acrylic, stainless steel and aluminum, that can provide a premium appearance and visibility from afar. A building sign is designed and engineered for extended durability, allowing a business to maintain visual identity all year long."
      },
      {
        "type": "h3",
        "text": "Roadside Advertising Signs"
      },
      {
        "type": "p",
        "text": "Professional Neon handles roadside advertising signs. We assist businesses in attracting driver and pedestrian attention. Our team designed them as large format displays. These roadside advertisements are made with heightened brand exposure in mind and placed in high traffic locations. All advertisements are thoroughly designed to ensure compliance with safety standards and local code, allowing for outdoor exposure without compromising structural integrity. We are one of the most trusted outdoor signage companies in Dubai that you can connect anytime for the best services."
      }
    ],
    "specialize": "Comprehensive Signage Advertising Solutions",
    "why": "💪 Why Choose Professional Neon Advertising for Outdoor Signage"
  },
  {
    "slug": "pvc-fencing-dubai",
    "path": "/pvc-fencing-dubai/",
    "title": "PVC Fence Supplier in Dubai & UAE | Professional Neon",
    "description": "Leading PVC fence supplier in Dubai & UAE. Quality fencing solutions for residential & commercial properties. Free installation quotes available.",
    "banner": "Fence Supplier in UAE",
    "bannerAs": "h1",
    "bannerImage": "/images/hero/banner-fence.webp",
    "crumb": "PVC Fence",
    "tags": {
      "aboutEyebrow": "p",
      "introHeading": "p",
      "consult": "p",
      "eyebrow": "p",
      "why": "p",
      "cta": "p"
    },
    "introHeading": "Your Trusted Fence Supplier In UAE",
    "intro": {
      "text": "Custom PVC site fencing, construction fence, chain link fence, branding for fence, hoarding and complete solutions across the UAE.",
      "image": { "src": "/images/pages/fence/about.webp", "alt": "Branded Professional Neon site fencing being installed along a road" },
      "second": { "label": "View Portfolio", "href": "/portfolio/pvc-fence/" },
      "facts": [
        { "icon": "award", "title": "Since 2006", "note": "Company experience" },
        { "icon": "fence", "title": "In-House Fabrication", "note": "Custom design & production" },
        { "icon": "pin", "title": "Across UAE", "note": "Delivery & installation" }
      ]
    },
    "solutions": {
      "eyebrow": "Professional Neon • Fencing & Hoarding Solutions",
      "heading": "Comprehensive Fencing & Hoarding Solutions across UAE",
      "text": "State-of-the-art in-house design, fabrication, and installation for construction, events, and perimeter security"
    },
    "solutionTiles": [{ "title": "PVC Echo Panel Fencing", "note": "Reusable noise-dampening PVC modular panels" }, { "title": "Temporary Site Fencing", "note": "Fast-deployment perimeter security mesh" }, { "title": "Construction Fence", "note": "Heavy-duty boundary security & framing" }, { "title": "Corrugated GI Fence", "note": "Weather-resistant galvanized sheet fencing" }, { "title": "Chain Link Fence", "note": "High-security galvanized & PVC-coated wire" }, { "title": "Fence Contractor", "note": "Certified installation & turnkey management" }, { "title": "Construction Hoarding", "note": "Branded hoarding walls & site enclosures" }, { "title": "PVC Fencing Installation", "note": "Expert assembly & site preparation" }, { "title": "Temporary Site Fencing Supply UAE", "note": "Rapid delivery & rental supply across UAE" }, { "title": "Fence Branding & Banner Printing", "note": "Large-format banner & fence wraps" }],
    "gallery": [
      {
        "src": "/images/projects/fence-work-hd/101.webp",
        "alt": "Site hoarding and fencing project by Professional Neon, photo 1"
      },
      {
        "src": "/images/projects/fence-work-hd/102.webp",
        "alt": "Site hoarding and fencing project by Professional Neon, photo 2"
      },
      {
        "src": "/images/projects/fence-work-hd/103.webp",
        "alt": "Site hoarding and fencing project by Professional Neon, photo 3"
      },
      {
        "src": "/images/projects/fence-work-hd/104.webp",
        "alt": "Site hoarding and fencing project by Professional Neon, photo 4"
      },
      {
        "src": "/images/projects/fence-work-hd/105.webp",
        "alt": "Site hoarding and fencing project by Professional Neon, photo 5"
      },
      {
        "src": "/images/projects/fence-work-hd/106.webp",
        "alt": "Site hoarding and fencing project by Professional Neon, photo 6"
      },
      {
        "src": "/images/projects/fence-work-hd/107.webp",
        "alt": "Site hoarding and fencing project by Professional Neon, photo 7"
      },
      {
        "src": "/images/projects/fence-work-hd/108.webp",
        "alt": "Site hoarding and fencing project by Professional Neon, photo 8"
      },
      {
        "src": "/images/projects/fence-work-hd/109.webp",
        "alt": "Site hoarding and fencing project by Professional Neon, photo 9"
      },
      {
        "src": "/images/projects/fence-work-hd/110.webp",
        "alt": "Site hoarding and fencing project by Professional Neon, photo 10"
      },
      {
        "src": "/images/projects/fence-work-hd/111.webp",
        "alt": "Site hoarding and fencing project by Professional Neon, photo 11"
      },
      {
        "src": "/images/projects/fence-work-hd/112.webp",
        "alt": "Site hoarding and fencing project by Professional Neon, photo 12"
      },
      {
        "src": "/images/projects/fence-work-hd/113.webp",
        "alt": "Site hoarding and fencing project by Professional Neon, photo 13"
      },
      {
        "src": "/images/projects/fence-work-hd/114.webp",
        "alt": "Site hoarding and fencing project by Professional Neon, photo 14"
      },
      {
        "src": "/images/projects/fence-work-hd/115.webp",
        "alt": "Site hoarding and fencing project by Professional Neon, photo 15"
      },
      {
        "src": "/images/projects/fence-work-hd/116.webp",
        "alt": "Site hoarding and fencing project by Professional Neon, photo 16"
      },
      {
        "src": "/images/projects/fence-work-hd/117.webp",
        "alt": "Site hoarding and fencing project by Professional Neon, photo 17"
      },
      {
        "src": "/images/projects/fence-work-hd/118.webp",
        "alt": "Site hoarding and fencing project by Professional Neon, photo 18"
      },
      {
        "src": "/images/projects/fence-work-hd/119.webp",
        "alt": "Site hoarding and fencing project by Professional Neon, photo 19"
      },
      {
        "src": "/images/projects/fence-work-hd/120.webp",
        "alt": "Site hoarding and fencing project by Professional Neon, photo 20"
      },
      {
        "src": "/images/projects/fence-work-hd/121.webp",
        "alt": "Site hoarding and fencing project by Professional Neon, photo 21"
      },
      {
        "src": "/images/projects/fence-work-hd/122.webp",
        "alt": "Site hoarding and fencing project by Professional Neon, photo 22"
      },
      {
        "src": "/images/projects/fence-work-hd/123.webp",
        "alt": "Site hoarding and fencing project by Professional Neon, photo 23"
      },
      {
        "src": "/images/projects/fence-work-hd/124.webp",
        "alt": "Site hoarding and fencing project by Professional Neon, photo 24"
      },
      {
        "src": "/images/projects/fence-work-hd/125.webp",
        "alt": "Site hoarding and fencing project by Professional Neon, photo 25"
      },
      {
        "src": "/images/projects/fence-work-hd/126.webp",
        "alt": "Site hoarding and fencing project by Professional Neon, photo 26"
      },
      {
        "src": "/images/projects/fence-work-hd/127.webp",
        "alt": "Site hoarding and fencing project by Professional Neon, photo 27"
      },
      {
        "src": "/images/projects/fence-work-hd/128.webp",
        "alt": "Site hoarding and fencing project by Professional Neon, photo 28"
      },
      {
        "src": "/images/projects/fence-work-hd/129.webp",
        "alt": "Site hoarding and fencing project by Professional Neon, photo 29"
      },
      {
        "src": "/images/projects/fence-work-hd/130.webp",
        "alt": "Site hoarding and fencing project by Professional Neon, photo 30"
      },
      {
        "src": "/images/projects/fence-work-hd/131.webp",
        "alt": "Site hoarding and fencing project by Professional Neon, photo 31"
      },
      {
        "src": "/images/projects/fence-work-hd/132.webp",
        "alt": "Site hoarding and fencing project by Professional Neon, photo 32"
      },
      {
        "src": "/images/projects/fence-work-hd/133.webp",
        "alt": "Site hoarding and fencing project by Professional Neon, photo 33"
      },
      {
        "src": "/images/projects/fence-work-hd/134.webp",
        "alt": "Site hoarding and fencing project by Professional Neon, photo 34"
      },
      {
        "src": "/images/projects/fence-work-hd/135.webp",
        "alt": "Site hoarding and fencing project by Professional Neon, photo 35"
      },
      {
        "src": "/images/projects/fence-work-hd/136.webp",
        "alt": "Site hoarding and fencing project by Professional Neon, photo 36"
      },
      {
        "src": "/images/projects/fence-work-hd/137.webp",
        "alt": "Site hoarding and fencing project by Professional Neon, photo 37"
      },
      {
        "src": "/images/projects/fence-work-hd/138.webp",
        "alt": "Site hoarding and fencing project by Professional Neon, photo 38"
      }
    ],
    "article": [
      {
        "type": "h2",
        "text": "PVC Fencing in Dubai That Draws the Line Clearly"
      },
      {
        "type": "p",
        "text": "A site without a proper edge invites questions. Where can people walk? Where does the work begin? Who is allowed past this point? PVC fencing in Dubai answers them before anyone has to ask."
      },
      {
        "type": "p",
        "text": "Professional Neon is a fencing company in Dubai, established in 2006. As a PVC fence supplier in the UAE, we design, fabricate, supply and install PVC fencing for contractors, developers, businesses and construction projects."
      },
      {
        "type": "p",
        "text": "You may need to close off a work zone, separate people from a restricted area or give a project boundary a tidier face. Tell us how long the line is, where people need to get in and how you want it to look, and we’ll start from there."
      },
      {
        "type": "h2",
        "text": "PVC Fencing Services in Dubai Planned Around Your Site"
      },
      {
        "type": "p",
        "text": "A fence that looks simple on a drawing has to deal with a real site: entrances, corners, footpaths and vehicles coming and going. We look at your dimensions and site conditions before suggesting a system."
      },
      {
        "type": "p",
        "text": "How long you need it matters too. Temporary PVC fencing suits a boundary that has a job to do for a set period. Modular and removable panels are worth considering when the layout of your site is likely to change."
      },
      {
        "type": "p",
        "text": "Then comes the face of the fence. Plain panels may be all you need. If the boundary looks onto a busy street, printed PVC fence panels can carry your logo, project details or a promotional message."
      },
      {
        "type": "p",
        "text": "With in-house fabrication, the fence and its branding can be planned together, so graphics are designed with the panels in mind."
      },
      {
        "type": "p",
        "text": "Our team supports you from fabrication to supply and PVC fencing installation in Dubai, subject to your project requirements."
      },
      {
        "type": "h2",
        "text": "Choose the PVC Fencing Your Project Needs"
      },
      {
        "type": "p",
        "text": "As a PVC fence supplier in Dubai, we cover temporary site boundaries, branded panels and hoarding. Start with the job your fence has to do."
      },
      {
        "type": "h3",
        "text": "Temporary PVC Fencing That Keeps Sites in Order"
      },
      {
        "type": "p",
        "text": "Building work needs a clear perimeter. Our PVC temporary site fencing services help separate restricted areas and keep the site organised. It can be planned for building, infrastructure and commercial projects."
      },
      {
        "type": "li",
        "text": "PVC temporary site fencing"
      },
      {
        "type": "li",
        "text": "Temporary construction fence panels"
      },
      {
        "type": "li",
        "text": "Portable and modular fence systems"
      },
      {
        "type": "li",
        "text": "Removable site fence panels"
      },
      {
        "type": "li",
        "text": "Temporary fence installation"
      },
      {
        "type": "h3",
        "text": "Boundary and Perimeter Fencing With a Clear Purpose"
      },
      {
        "type": "p",
        "text": "Some boundaries guide people, while others mark where access stops. We plan perimeter fencing around your layout and the way people move near it. This helps establish controlled, clearly defined site boundaries."
      },
      {
        "type": "li",
        "text": "Construction boundary fencing"
      },
      {
        "type": "li",
        "text": "Temporary perimeter fencing"
      },
      {
        "type": "li",
        "text": "Building site fencing"
      },
      {
        "type": "li",
        "text": "Construction project fencing"
      },
      {
        "type": "li",
        "text": "Site boundary protection"
      },
      {
        "type": "h3",
        "text": "Branded PVC Fence Panels People Actually Notice"
      },
      {
        "type": "p",
        "text": "A long, blank fence is a missed chance to introduce yourself. Branded PVC fence panels can show who is building and what is coming. Developers and contractors can use them to make the project easier to recognise."
      },
      {
        "type": "li",
        "text": "Printed temporary fence panels"
      },
      {
        "type": "li",
        "text": "Developer and contractor branding"
      },
      {
        "type": "li",
        "text": "Custom advertising fence panels"
      },
      {
        "type": "li",
        "text": "Construction site graphics"
      },
      {
        "type": "li",
        "text": "Project information boards"
      },
      {
        "type": "h3",
        "text": "PVC Hoarding Fence for a More Covered Boundary"
      },
      {
        "type": "p",
        "text": "When you want construction areas out of view, PVC hoarding panels are an option. A PVC hoarding fence helps improve how the site looks from outside. Printed panels can also turn the boundary into advertising space."
      },
      {
        "type": "li",
        "text": "PVC hoarding panels"
      },
      {
        "type": "li",
        "text": "Printed construction hoarding"
      },
      {
        "type": "li",
        "text": "Custom hoarding fabrication"
      },
      {
        "type": "li",
        "text": "Perimeter hoarding systems"
      },
      {
        "type": "li",
        "text": "Construction hoarding installation"
      },
      {
        "type": "h2",
        "text": "PVC Fence Suppliers Serving Dubai, Sharjah & Abu Dhabi"
      },
      {
        "type": "h3",
        "text": "Where Your Fence Can Go"
      },
      {
        "type": "p",
        "text": "As a PVC fence supplier in the UAE, we serve Dubai, Sharjah, Abu Dhabi, Ajman, Ras Al Khaimah, Fujairah and Umm Al Quwain, subject to project requirements."
      },
      {
        "type": "p",
        "text": "You might be securing the edge of a building project in Dubai, organising a work zone at a Sharjah property or branding a development boundary in Abu Dhabi. Share the location and measurements, and we’ll plan from there."
      },
      {
        "type": "h3",
        "text": "What to Send for a Quote"
      },
      {
        "type": "p",
        "text": "A few details help us plan your PVC fencing installation in Dubai."
      },
      {
        "type": "p",
        "text": "Send your site location, approximate fence length and preferred height. Tell us where access is needed, how long the fence should stay and whether you want printed branding."
      },
      {
        "type": "p",
        "text": "A site plan or photos will help. If you don’t have every measurement yet, share what you know."
      },
      {
        "type": "h2",
        "text": "Why Choose Professional Neon for PVC Fencing in UAE?"
      },
      {
        "type": "li",
        "text": "Experience in the industry since 2006"
      },
      {
        "type": "li",
        "text": "PVC fencing tailored to your project and site conditions"
      },
      {
        "type": "li",
        "text": "In-house design, fabrication and production"
      },
      {
        "type": "li",
        "text": "Supply and professional installation support"
      },
      {
        "type": "li",
        "text": "Printed and branded fence panel options"
      },
      {
        "type": "li",
        "text": "Solutions for contractors, developers and commercial businesses"
      },
      {
        "type": "li",
        "text": "UAE-wide service, including Dubai, Sharjah and Abu Dhabi"
      },
      {
        "type": "h3",
        "text": "Looking for PVC Fence Suppliers in Dubai?"
      },
      {
        "type": "p",
        "text": "Contact Professional Neon, your PVC fence supplier in UAE, for a free consultation and quotation. Tell us what you need to enclose, and we’ll help you plan the fence around it."
      },
      {
        "type": "h2",
        "text": "Who We Fence For in Dubai and UAE"
      },
      {
        "type": "li",
        "text": "Construction companies: site perimeters and work zones"
      },
      {
        "type": "li",
        "text": "Contractors: temporary and removable fence panels"
      },
      {
        "type": "li",
        "text": "Property developers: branded project boundaries"
      },
      {
        "type": "li",
        "text": "Infrastructure projects: temporary site fencing"
      },
      {
        "type": "li",
        "text": "Industrial businesses: separation of restricted areas"
      },
      {
        "type": "li",
        "text": "Commercial establishments: boundary and printed fencing"
      },
      {
        "type": "li",
        "text": "Event organisers: temporary fencing to mark out event areas"
      }
    ],
    "specialize": "Comprehensive Signage Advertising Solutions",
    "why": "💪 Why Choose Professional Neon Advertising for PVC Fencing?",
    "faqs": [
      {
        "q": "What are the benefits of PVC fencing in Dubai's climate?",
        "a": "PVC fencing stands up to Dubai’s hot and demanding climate. PVC will not rust, fade, or crack in extreme sun and sandstorm conditions. At Professional Neon, we offer high quality PVC fencing designed and manufactured for UAE’s conditions. We bring you a long-lasting durable fence that requires minimal maintenance to protect and enhance your property."
      },
      {
        "q": "How much does PVC fence installation cost in UAE?",
        "a": "The cost of installing a PVC fence depends on the size of the project and the design you pick. As a reliable PVC fence supplier in UAE, we offer competitive rates and will create pricing that is tailored to your exact project. To get a custom quote for PVC fence Dubai, Abu Dhabi, or Sharjah, get in touch with our team today."
      },
      {
        "q": "Are PVC fence maintenance services available?",
        "a": "Our PVC fences have been manufactured and designed to be durable and low-maintenance, making them a great long-term investment for businesses throughout the UAE. We provide the services of Professional Neon in the provision, fabrication, and installation but part of the support for our clients is to help guide them in dealing with their own fences to keep them in good condition. If they have questions once the fence is installed, a member of our team is available by phone to answer their fencing related questions."
      }
    ]
  },
  {
    "slug": "signage",
    "path": "/signage/",
    "title": "Signage Company in Dubai | Professional Neon",
    "description": "Custom 3D illuminated letters, neon signs, building facade branding, pylon structures, and wayfinding solutions across the UAE.",
    "banner": "Signage Company In UAE",
    "bannerAs": "h1",
    "bannerImage": "/images/hero/banner-signage.webp",
    "sectionImage": "/images/images/about-fsfsd.jpeg",
    "crumb": "Signage",
    "tags": {
      "aboutEyebrow": "p",
      "introHeading": "h2",
      "consult": "p",
      "eyebrow": "p",
      "why": "h2",
      "cta": "h2"
    },
    "introHeading": "Your Trusted Signage Manufacturing & Installation Partner in UAE",
    "intro": {
      "text": "Custom 3D illuminated letters, neon signs, building facade branding, pylon structures, and wayfinding solutions across the UAE.",
      "image": { "src": "/images/pages/signage/about.webp", "alt": "Illuminated Professional Neon sign being installed on a building facade", "caption": "Signage Manufacturing & installation Project" },
      "second": { "label": "View Portfolio", "href": "/portfolios/" },
      "facts": [
        { "icon": "award", "title": "Since 2006", "note": "Company experience" },
        { "icon": "factory", "title": "In-House Fabrication", "note": "Custom design & production" },
        { "icon": "pin", "title": "Across UAE", "note": "Delivery & installation" }
      ]
    },

    "solutions": {
      "eyebrow": "Signage",
      "heading": "💡 Our Signage Solutions"
    },
    "solutionTileIcon": "sign",
    "solutionTiles": [{ "title": "3D Illuminated Signage", "note": "Precision 3D letters & halo-lit logos" }, { "title": "Facade & Rooftop Signage", "note": "High-rise rooftop & architectural signs" }, { "title": "Pylons & Wayfinding", "note": "External directional & pylon totems" }, { "title": "Indoor & Safety Signage", "note": "Office directories & HSE compliant signs" }, { "title": "Building Facade Signage", "note": "Full-scale exterior facade branding" }, { "title": "ACP Cladding", "note": "Architectural composite panel facade wraps" }, { "title": "Lightboxes & Flex Face", "note": "Evenly backlit signage & lightboxes" }, { "title": "Totem Signs", "note": "Freestanding totem & monument signs" }, { "title": "Neon & LED Signs", "note": "Custom glass neon, flexible LED signs & LED digital displays" }, { "title": "Parking & Traffic Signage", "note": "Parking lot guides, poles & traffic signage" }],
    "gallery": [
      {
        "src": "/images/projects/signage-work/00.webp",
        "alt": "Illuminated DAMAC rooftop sign on a Dubai tower at dusk, by Professional Neon"
      },
      {
        "src": "/images/projects/signage-work/18.webp",
        "alt": "Signage project by Professional Neon, photo 18"
      },
      {
        "src": "/images/projects/signage-work/01.webp",
        "alt": "Signage project by Professional Neon, photo 1"
      },
      {
        "src": "/images/projects/signage-work/02.webp",
        "alt": "Signage project by Professional Neon, photo 2"
      },
      {
        "src": "/images/projects/signage-work/03.webp",
        "alt": "Signage project by Professional Neon, photo 3"
      },
      {
        "src": "/images/projects/signage-work/04.webp",
        "alt": "Signage project by Professional Neon, photo 4"
      },
      {
        "src": "/images/projects/signage-work/05.webp",
        "alt": "Signage project by Professional Neon, photo 5"
      },
      {
        "src": "/images/projects/signage-work/06.webp",
        "alt": "Signage project by Professional Neon, photo 6"
      },
      {
        "src": "/images/projects/signage-work/09.webp",
        "alt": "Signage project by Professional Neon, photo 9"
      },
      {
        "src": "/images/projects/signage-work/10.webp",
        "alt": "Signage project by Professional Neon, photo 10"
      },
      {
        "src": "/images/projects/signage-work/11.webp",
        "alt": "Signage project by Professional Neon, photo 11"
      },
      {
        "src": "/images/projects/signage-work/12.webp",
        "alt": "Signage project by Professional Neon, photo 12"
      },
      {
        "src": "/images/projects/signage-work/13.webp",
        "alt": "Signage project by Professional Neon, photo 13"
      },
      {
        "src": "/images/projects/signage-work/14.webp",
        "alt": "Signage project by Professional Neon, photo 14"
      },
      {
        "src": "/images/projects/signage-work/15.webp",
        "alt": "Signage project by Professional Neon, photo 15"
      },
      {
        "src": "/images/projects/signage-work/16.webp",
        "alt": "Signage project by Professional Neon, photo 16"
      },
      {
        "src": "/images/projects/signage-work/17.webp",
        "alt": "Signage project by Professional Neon, photo 17"
      }
    ],
    "articleLayout": "sections",
    "article": [
      {
        "type": "h2",
        "text": "Leading Exhibition Stand Contractor in UAE"
      },
      {
        "type": "p",
        "text": "Maybe you're opening a café and the shopfront is still blank. Maybe visitors keep stopping at your reception to ask where to go, or one of your illuminated signs has gone dark and you notice it every evening. If you're searching for a signage company in Dubai, it probably started with a moment like that."
      },
      {
        "type": "p",
        "text": "Professional Neon Advertising have been making signs since 2006, and we like to begin with simple questions. Where will people see it from? Will they be walking or driving? Does it need to work after dark? Your answers help decide whether you need 3D letter signage, LED displays, neon signs, building facade signage, pylon signs or clear wayfinding signage."
      },
      {
        "type": "p",
        "text": "Then we get to work. As a signage supplier in Dubai and the UAE, with our own factory in Sharjah, we handle custom signage design, fabrication and signage installation. Whether you need a shopfront sign or a custom signboard supplier in Sharjah, a photo of the wall and a rough idea are a good place to start."
      },
      {
        "type": "h2",
        "text": "Custom Signage Design & Manufacturing in Dubai"
      },
      {
        "type": "p",
        "text": "Every sign starts with your site. A restaurant on a busy road needs something drivers can read in seconds, while an office reception can reward a closer look. We learn about your brand thoroughly then your building and your budget first, and then comes the design of a custom signage that fits all three."
      },
      {
        "type": "p",
        "text": "Letters are a big part of what we do. We make 3D channel letters that are front-lit, halo-lit, dual-lit or trimless, along with acrylic, stainless steel, aluminum and brass lettering. For shopfront signage, you can choose unlimited options like a mirror, brushed, gold or bronze look, or edge-lit and push-through acrylic."
      },
      {
        "type": "p",
        "text": "For brands and companies that want to glow, we offer glass neon signs, LED neon flex, LED screens, ticker signs and programmable menu boards. Outdoors, our work covers rooftop signs, building facade signage, lightboxes, pylon signs and totems, sized and positioned around how people approach your building."
      },
      {
        "type": "p",
        "text": "Some signs are there to guide and protect. We produce wayfinding signage, lobby directories, room nameplates, parking signs, fire exit maps and hazard warnings. Inside your business, we also take care of reception logos, wall graphics and glass frosting."
      },
      {
        "type": "p",
        "text": "Our Sharjah signage supplier factory is equipped for CNC routing, laser cutting, water-jet cutting and large-format printing. From there, our team delivers signage installation in Dubai and across the UAE. And when an existing sign needs attention, we provide signage maintenance too."
      },
      {
        "type": "h2",
        "text": "Our Signage Design & Fabrication Services"
      },
      {
        "type": "p",
        "text": "As a full-service signage company in Dubai, Professional Neon provides custom signage design, manufacturing, fabrication and installation. Our signage services cover indoor and outdoor signage work for shops, offices, hotels, malls and industrial facilities. Choose the category below that fits your project."
      },
      {
        "type": "h3",
        "text": "3D Letters & Illuminated Signage"
      },
      {
        "type": "p",
        "text": "Raised letters give your business name depth and presence. They suit building facades, shopfronts, corporate offices and reception areas. We make them to match your brand, with a choice of materials, finishes and lighting styles."
      },
      {
        "type": "li",
        "text": "Front-lit, halo-lit, dual-lit and trimless channel letters"
      },
      {
        "type": "li",
        "text": "3D acrylic, aluminum and brass letters"
      },
      {
        "type": "li",
        "text": "Stainless steel letters in mirror or brushed finishes"
      },
      {
        "type": "li",
        "text": "PVC gold and bronze finishes"
      },
      {
        "type": "li",
        "text": "Edge-lit and push-through acrylic signage"
      },
      {
        "type": "h3",
        "text": "Neon & LED Signage"
      },
      {
        "type": "p",
        "text": "Neon and LED signs help your business get noticed indoors and out. Choose a fixed neon design for character, or a digital display for messages that change. Both can be planned around your space and what you want to promote."
      },
      {
        "type": "li",
        "text": "Glass neon signs"
      },
      {
        "type": "li",
        "text": "LED neon flex signs"
      },
      {
        "type": "li",
        "text": "Indoor and outdoor LED screens"
      },
      {
        "type": "li",
        "text": "3D LED digital displays"
      },
      {
        "type": "li",
        "text": "Ticker signs and programmable menu boards"
      },
      {
        "type": "h3",
        "text": "Building Facade & Outdoor Signage"
      },
      {
        "type": "p",
        "text": "Outdoor signs need to be clear from the street and suited to the building. Our work covers commercial towers, shopping centres, hotels, restaurants and industrial sites. We use weather-resistant materials and finishes made for heat, dust and humidity."
      },
      {
        "type": "li",
        "text": "Rooftop and building facade signage"
      },
      {
        "type": "li",
        "text": "ACP cladding fascia and shopfront signs"
      },
      {
        "type": "li",
        "text": "Lightboxes and projecting blade signs"
      },
      {
        "type": "li",
        "text": "Pylon, monument and totem signs"
      },
      {
        "type": "li",
        "text": "Billboards, awnings and canopy signage"
      },
      {
        "type": "h3",
        "text": "Wayfinding, Interior & Safety Signage"
      },
      {
        "type": "p",
        "text": "Clear signs help visitors find their way and keep people informed on site. Inside your business, branding and wall graphics create a consistent look. For warehouses, factories and construction sites, we provide safety and compliance signage."
      },
      {
        "type": "li",
        "text": "Directional signs and lobby directories"
      },
      {
        "type": "li",
        "text": "Room nameplates, door and parking signs"
      },
      {
        "type": "li",
        "text": "Reception signage, wall graphics and glass frosting"
      },
      {
        "type": "li",
        "text": "HSE, hazard and warning signs"
      },
      {
        "type": "li",
        "text": "Fire exit and evacuation maps"
      },
      {
        "type": "h2",
        "text": "Professional Signage Suppliers in Dubai, Sharjah & Abu Dhabi"
      },
      {
        "type": "h3",
        "text": "Why Choose Professional Neon for Signage in Dubai"
      },
      {
        "type": "p",
        "text": "Signage design to installation, one team. A drawing can look right on screen and still be hard to build or fit. As a signage supplier in Dubai and the UAE, we design, make and install, so those questions can be raised early and you have one company to call."
      },
      {
        "type": "p",
        "text": "Custom signage made for your site. 3D letter signage with a halo-lit finish can suit a hotel entrance, while a roadside business may need pylon signs that read at speed. We weigh viewing distance, surroundings and budget before recommending an option."
      },
      {
        "type": "p",
        "text": "Signage maintenance after installation. Outdoor signage faces heat, dust and humidity, and illuminated signs can need attention over time. We maintain existing signs, so you have somewhere to turn when something stops looking its best."
      },
      {
        "type": "p",
        "text": "Room to grow. Today you may need shopfront signage; later it could be vehicle branding, a hoarding or an exhibition stand. A signage company in Dubai that handles these too makes it easier to keep your branding consistent."
      },
      {
        "type": "h3",
        "text": "Before You Request a Quote for Your Custom Signage"
      },
      {
        "type": "p",
        "text": "Two signs with the same name on them can cost very different amounts. This section explains why, so you know what you're comparing when quotes arrive and where you can adjust to suit your budget."
      },
      {
        "type": "p",
        "text": "Size and height. A larger sign uses more material, and a higher one can need special access equipment to install. Bigger isn't always better if people will read it from a few steps away."
      },
      {
        "type": "p",
        "text": "Sign Lighting. A non-lit sign, front-lit letters and a halo effect are built differently. Decide whether you need the sign to work after dark before paying for light."
      },
      {
        "type": "p",
        "text": "Material and finish. Acrylic, aluminum, stainless steel and brass each give a different look. If one is beyond your budget, ask what else could achieve a similar effect."
      },
      {
        "type": "p",
        "text": "What the quote includes. Check whether design, fabrication, installation, approvals and maintenance are covered or charged separately. A lower figure may simply leave something out."
      },
      {
        "type": "p",
        "text": "Not sure what you need? Contact Professional Neon for a free consultation and quotation, and tell us the budget you want to work within."
      },
      {
        "type": "h2",
        "text": "Businesses We Serve with Signage Company in Dubai"
      },
      {
        "type": "li",
        "text": "Retail stores and shopping malls: shopfront signs and lightboxes"
      },
      {
        "type": "li",
        "text": "Restaurants: illuminated signs and programmable menu boards"
      },
      {
        "type": "li",
        "text": "Corporate offices: reception logos, wall graphics and door signs"
      },
      {
        "type": "li",
        "text": "Hotels: facade signage and wayfinding"
      },
      {
        "type": "li",
        "text": "Hospitals: directional signs and lobby directories"
      },
      {
        "type": "li",
        "text": "Construction sites: hoarding and safety signage"
      },
      {
        "type": "li",
        "text": "Factories and warehouses: hazard signs and equipment ID tags"
      }
    ],
    "specialize": "🏗️ Beyond Signage – Complete Advertising Solutions",
    "why": "💪 Why Choose Professional Neon Advertising",
    "cards": [
      {
        "title": "3D Letters",
        "href": "/portfolio/3d-letters/",
        "image": "/wp-content/uploads/2025/10/signboard-15-768x576.jpeg"
      },
      {
        "title": "Acrylic Signs",
        "href": "/portfolio/acrylic-sign/",
        "image": "/wp-content/uploads/2025/10/indoor-sticker-4-768x576.jpeg"
      },
      {
        "title": "External Signage",
        "href": "/portfolio/external-signage/",
        "image": "/wp-content/uploads/2025/10/damac-sign-3-768x810.jpg"
      },
      {
        "title": "Building & Directory Signs",
        "href": "/portfolio/building-directory-sign/",
        "image": "/wp-content/uploads/2022/11/Building-Dirctory4.jpg"
      },
      {
        "title": "Construction Sign",
        "href": "/portfolio/construction-sign/",
        "image": "/wp-content/uploads/2022/11/Construction-Sign2.jpg"
      },
      {
        "title": "Directional Sign",
        "href": "/portfolio/directional-sign/",
        "image": "/wp-content/uploads/2025/10/direction-sign-4.jpg"
      },
      {
        "title": "EMG & Caution Sign",
        "href": "/portfolio/emg-caution-signs/",
        "image": "/wp-content/uploads/2022/11/Emg-Caution9.jpg"
      },
      {
        "title": "Traffic & Car Parking Sign",
        "href": "/portfolio/traffic-car-parking-signs/",
        "image": "/wp-content/uploads/2025/10/traffic-sign.jpeg"
      },
      {
        "title": "Restaurant Sign",
        "href": "/portfolio/restaurant-sign/",
        "image": "/wp-content/uploads/2025/10/siganage-21-768x576.jpeg"
      },
      {
        "title": "Reception Sign",
        "href": "/portfolio/reception-sign/",
        "image": "/wp-content/uploads/2025/10/signage-6.jpeg"
      },
      {
        "title": "Metal Sign",
        "href": "/portfolio/metal-signs/",
        "image": "/wp-content/uploads/2022/11/Metal-Sign9.jpg"
      }
    ]
  },
  {
    "slug": "event-production-dubai",
    "path": "/event-production-dubai/",
    "title": "Event Production Company in Dubai | Professional Neon",
    "description": "Professional event production and event setup services in Dubai: stage production, event backdrops, branding, fabrication and AV solutions across the UAE.",
    "banner": "Event Production Company in Dubai",
    "bannerAs": "h1",
    "bannerImage": "/images/hero/banner-events.webp",
    "crumb": "Event Production",
    "tags": {
      "aboutEyebrow": "p",
      "introHeading": "h2",
      "consult": "p",
      "eyebrow": "p",
      "why": "p",
      "cta": "h2"
    },
    "introHeading": "Your Trusted Event Production & Management Partner in UAE",
    "intro": {
      "text": "Custom stage design, creative lighting, audiovisual production, and seamless event execution across the UAE.",
      "image": {
        "src": "/images/pages/event-production-stage.webp",
        "alt": "Golden Professional Neon event stage with LED screens, lighting and red carpet",
        "caption": "Real completed event production project"
      },
      "second": {
        "label": "View Events",
        "href": "/portfolio/event-backdrop/"
      },
      "features": [
        "Event Setup & Fabrication",
        "In-House Production",
        "Event Management",
        "Concept to Reality",
        "Custom Stage & Set Design",
        "AV, Lighting & LED Screens",
        "On-Site Technical Support",
        "Trusted by Leading Clients"
      ],
      "facts": [
        {
          "icon": "award",
          "title": "Since 2006",
          "note": "Company experience"
        },
        {
          "icon": "factory",
          "title": "Production & Setup",
          "note": "In-house execution"
        },
        {
          "icon": "pin",
          "title": "Across UAE",
          "note": "Event coverage"
        }
      ]
    },
    "solutions": {
      "eyebrow": "Event Production",
      "heading": "Our Event Production & Setup Solutions"
    },
    "gallery": [
      {
        "src": "/images/projects/events/hikma.webp",
        "alt": "Hikma event stage with LED screens, by Professional Neon"
      },
      {
        "src": "/images/projects/events/iris.webp",
        "alt": "I.R.I.S event stage with LED screens and seating, by Professional Neon"
      },
      {
        "src": "/images/projects/events/etihad.webp",
        "alt": "Etihad event hall with LED screen and stage set, by Professional Neon"
      },
      {
        "src": "/images/projects/events/microsoft.webp",
        "alt": "Microsoft event stage with LED screen and branded lectern, by Professional Neon"
      },
      {
        "src": "/images/projects/events/newbridge.webp",
        "alt": "NewBridge event stage and gala seating, by Professional Neon"
      },
      {
        "src": "/images/projects/events/rkg.webp",
        "alt": "RKG outdoor event stage with LED screen and dining tables, by Professional Neon"
      },
      {
        "src": "/images/projects/events/iris-stage.webp",
        "alt": "I.R.I.S event hall with stage and LED screens, by Professional Neon"
      },
      {
        "src": "/images/projects/events/mea.webp",
        "alt": "MEA event room with LED screen and seating, by Professional Neon"
      }
    ],
    "article": [
      {
        "type": "h2",
        "text": "Professional Neon: The Event Production Company Behind the Moment"
      },
      {
        "type": "p",
        "text": "Your guests won’t remember the run sheet. They’ll remember what they walked into. As an event production company in Dubai, Professional Neon builds that first view: the backdrop behind your speaker, the stage under the lights and the branding people stand beside for photos."
      },
      {
        "type": "p",
        "text": "We’ve worked in signage and advertising since 2006, and we bring printing, fabrication and branding to corporate events, product launches, conferences, exhibitions and promotions."
      },
      {
        "type": "p",
        "text": "Tell us what the occasion is, where it’s happening and what you want people to leave remembering. A useful event contractor in Dubai starts there, not with a catalogue."
      },
      {
        "type": "h2",
        "text": "Custom Event Setup, Planned Around Your Venue"
      },
      {
        "type": "p",
        "text": "A hotel ballroom, an exhibition hall and an office foyer each ask for something different. We begin with your event concept, brand guidelines, venue dimensions and technical needs."
      },
      {
        "type": "p",
        "text": "Then we shape the space. As an event setup company in Dubai, we look at what guests see on arrival, where eyes should go during the programme and where people are likely to gather."
      },
      {
        "type": "p",
        "text": "Stages, media walls, displays and signs are planned as one look, so your brand doesn’t change style from one corner of the room to another."
      },
      {
        "type": "p",
        "text": "Screens and lights need a place in that plan too. We can bring audiovisual equipment rental in Dubai into the setup according to your project requirements."
      },
      {
        "type": "p",
        "text": "Once the design is agreed, our event fabrication and installation support takes it from drawings to the venue."
      },
      {
        "type": "h2",
        "text": "Professional Neon’s Event Production & Setup Services"
      },
      {
        "type": "p",
        "text": "As an event setup company in Dubai, we work on everything from a single branded wall to a full stage environment. Choose the part of your event you need help with."
      },
      {
        "type": "h3",
        "text": "Corporate, Conference & Exhibition Setups"
      },
      {
        "type": "p",
        "text": "A conference, an award night and a trade show don’t share the same mood, but each should look unmistakably like your company. Our corporate event setup in Dubai covers seminars, business meetings, ceremonies and company functions."
      },
      {
        "type": "p",
        "text": "For exhibitions and gatherings, we create counters, booth structures and displays that give your team somewhere to present products and start conversations. Theme, brand identity and venue requirements guide the design."
      },
      {
        "type": "li",
        "text": "Branded corporate environments"
      },
      {
        "type": "li",
        "text": "Conference and seminar setups"
      },
      {
        "type": "li",
        "text": "Award ceremony displays"
      },
      {
        "type": "li",
        "text": "Exhibition booth structures"
      },
      {
        "type": "li",
        "text": "Promotional counters and event signage"
      },
      {
        "type": "h3",
        "text": "Backdrops & Media Walls Made for the Camera"
      },
      {
        "type": "p",
        "text": "The backdrop is often what travels furthest, through speaker photos, guest selfies and event coverage. It needs a clean layout and branding that stays readable in a crowded frame."
      },
      {
        "type": "p",
        "text": "We provide event backdrop printing in Dubai using large-format printing and custom fabrication. Designs can suit a formal conference stage, a launch or a relaxed photo corner."
      },
      {
        "type": "li",
        "text": "Corporate and conference backdrops"
      },
      {
        "type": "li",
        "text": "Stage backdrop design and printing"
      },
      {
        "type": "li",
        "text": "Media walls and branded photo walls"
      },
      {
        "type": "li",
        "text": "Step-and-repeat backdrops"
      },
      {
        "type": "li",
        "text": "Promotional display graphics"
      },
      {
        "type": "h3",
        "text": "Stages, 3D Sets & Branding That Hold Attention"
      },
      {
        "type": "p",
        "text": "The stage tells guests where to look. Our stage setup and branding in Dubai combines backdrops, panels, structures and graphics to suit speakers, performers and audiences."
      },
      {
        "type": "p",
        "text": "To carry the idea beyond the stage, we can add freestanding logos, 3D lettering, neon, flags and floor graphics. Wayfinding helps guests move through the venue with less guesswork."
      },
      {
        "type": "li",
        "text": "Custom stages and podiums"
      },
      {
        "type": "li",
        "text": "Entrance arches and 3D set pieces"
      },
      {
        "type": "li",
        "text": "Freestanding logos and 3D lettering"
      },
      {
        "type": "li",
        "text": "Neon, flags and floor graphics"
      },
      {
        "type": "li",
        "text": "LED screen framing and venue wayfinding"
      },
      {
        "type": "h3",
        "text": "AV, Fabrication & On-Site Delivery"
      },
      {
        "type": "p",
        "text": "A strong design still has to work on the day. We offer audiovisual equipment rental in Dubai, including screens, display systems, sound and lighting, according to your specifications."
      },
      {
        "type": "p",
        "text": "Our event fabrication and installation support can cover production coordination, transport, on-site setup and dismantling. Materials, finishes and branding placement are checked against the agreed requirements."
      },
      {
        "type": "li",
        "text": "LED screens and display systems"
      },
      {
        "type": "li",
        "text": "Sound and lighting"
      },
      {
        "type": "li",
        "text": "Custom structures and printed panels"
      },
      {
        "type": "li",
        "text": "Transport and installation"
      },
      {
        "type": "li",
        "text": "Project coordination and dismantling"
      },
      {
        "type": "h2",
        "text": "Event Production in Dubai, Sharjah & Abu Dhabi"
      },
      {
        "type": "h3",
        "text": "Wherever You Host, Professional Neon Sets the Scene"
      },
      {
        "type": "p",
        "text": "It might be a conference in Dubai, a product launch in Abu Dhabi or a promotion in Sharjah. We also take on project requirements elsewhere in the UAE, depending on the scope."
      },
      {
        "type": "p",
        "text": "Share the venue, date and floor plan so production can be planned around the real space."
      },
      {
        "type": "h3",
        "text": "One Event Manager and Partner for the Look of Your Event"
      },
      {
        "type": "p",
        "text": "Need stage setup and branding in Dubai along with printed displays and signage? We can bring those pieces together, so colours, logos and messages match from the entrance to the stage."
      },
      {
        "type": "p",
        "text": "As your event contractor in Dubai, we keep design, production and installation connected to the same brief."
      },
      {
        "type": "h2",
        "text": "Why Choose Professional Neon for Event Production?"
      },
      {
        "type": "li",
        "text": "More than 20 years of event production experience"
      },
      {
        "type": "li",
        "text": "Designs and services tailored to your brand and event requirements"
      },
      {
        "type": "li",
        "text": "Backdrop printing and custom fabrication provided"
      },
      {
        "type": "li",
        "text": "Branding, staging and audiovisual support"
      },
      {
        "type": "li",
        "text": "Installation and project coordination"
      },
      {
        "type": "li",
        "text": "Customised quotations based on your scope"
      },
      {
        "type": "li",
        "text": "Coverage across Dubai, Sharjah, Abu Dhabi and the UAE"
      },
      {
        "type": "h2",
        "text": "Looking for an Event Production Company in Dubai?"
      },
      {
        "type": "p",
        "text": "Contact Professional Neon with your date, venue and ideas. We’ll discuss what your event needs and prepare a customised quotation."
      },
      {
        "type": "h2",
        "text": "Who We Produce Events For"
      },
      {
        "type": "li",
        "text": "Corporate teams: conferences, meetings and company functions"
      },
      {
        "type": "li",
        "text": "Brands: product launches and promotional campaigns"
      },
      {
        "type": "li",
        "text": "Exhibitors: branded displays and counters"
      },
      {
        "type": "li",
        "text": "Seminar hosts: stages and presentation backdrops"
      },
      {
        "type": "li",
        "text": "Award organisers: ceremony setups and media walls"
      }
    ],
    "faqs": [
      {
        "q": "What event production services does Professional Neon provide?",
        "a": "We provide event setup, event branding, backdrop printing, stage branding, customized fabrication, promotional displays and audiovisual production support."
      },
      {
        "q": "Do you provide corporate event setup in Dubai?",
        "a": "Yes. We provide customized corporate event branding and setup solutions for conferences, seminars, business meetings, award ceremonies and company functions."
      },
      {
        "q": "Do you provide event backdrop printing in Dubai?",
        "a": "Yes. We provide customized event backdrop printing, stage backdrops, media walls, corporate branding backdrops and promotional display graphics."
      },
      {
        "q": "Can you provide stage branding and event fabrication?",
        "a": "Yes. Our capabilities include customized stage backdrops, branded panels, event signage, display structures and fabrication solutions."
      },
      {
        "q": "Do you provide event production services outside Dubai?",
        "a": "Yes. We serve project requirements in Dubai, Sharjah, Abu Dhabi and other UAE locations, depending on the scope of work."
      },
      {
        "q": "How much do event production services cost in Dubai?",
        "a": "Event production costs depend on event size, design, materials, printing, fabrication, equipment and installation requirements. Contact our team for a customized quotation."
      }
    ],
    "specialize": "Event Production Company in Dubai",
    "why": "Why Choose Professional Neon for Your Event Production?"
  },
  {
    "slug": "hoarding-dubai",
    "path": "/hoarding-dubai/",
    "title": "Hoarding Company in Dubai & UAE | Professional Neon",
    "description": "Hoarding supplier in Dubai and the UAE: construction site hoarding, advertising and branded hoarding, printed PVC, metal and ACP panels, made and installed in-house.",
    "banner": "Hoarding Supplier in UAE",
    "bannerAs": "h1",
    "bannerImage": "/images/hero/banner-hoarding.webp",
    "crumb": "Hoarding",
    "tags": {
      "aboutEyebrow": "p",
      "introHeading": "h2",
      "consult": "p",
      "eyebrow": "p",
      "why": "p",
      "cta": "h2"
    },
    "introHeading": "Your Trusted Hoarding Partner In UAE",
    "intro": {
      "text": "Custom construction site hoardings, branded perimeter hoardings, mall & retail fit-out hoardings, building wraps, and complete solutions across the UAE.",
      "image": {
        "src": "/images/pages/hoarding/about.webp",
        "alt": "Large branded Professional Neon hoarding on a steel frame at a development site"
      },
      "second": {
        "label": "View Portfolio",
        "href": "/portfolio/fencing-hoardings/"
      },
      "facts": [
        {
          "icon": "award",
          "title": "Since 2006",
          "note": "Company experience"
        },
        {
          "icon": "fence",
          "title": "In-House Fabrication",
          "note": "Custom design & production"
        },
        {
          "icon": "pin",
          "title": "Across UAE",
          "note": "Delivery & installation"
        }
      ]
    },
    "solutions": {
      "eyebrow": "Professional Neon • Hoarding & Branding Solutions",
      "heading": "Comprehensive Hoarding Solutions across UAE",
      "text": "State-of-the-art in-house design, fabrication, and installation for construction, retail, and real estate"
    },
    "solutionTileIcon": "sign",
    "solutionTiles": [
      {
        "title": "Construction Site Hoardings",
        "note": "Heavy-duty perimeter walls & site enclosures"
      },
      {
        "title": "Brand Hoardings",
        "note": "Custom corporate & campaign hoarding graphics"
      },
      {
        "title": "Printed Vinyl Hoarding Wraps",
        "note": "High-resolution weatherproof PVC wrap panels"
      },
      {
        "title": "Mall & Retail Fit-Out Hoardings",
        "note": "Clean retail barricades & store launches"
      },
      {
        "title": "Outdoor Advertising Hoardings",
        "note": "High-visibility roadside & highway boards"
      },
      {
        "title": "Building Wraps",
        "note": "Large-scale facade & scaffolding mesh"
      },
      {
        "title": "Project Development Signage",
        "note": "Real estate masterplan & launch boards"
      },
      {
        "title": "Illuminated Hoarding Signs",
        "note": "LED backlit & spotlighted perimeter displays"
      },
      {
        "title": "Temporary Site Hoarding",
        "note": "Rapid-deploy modular enclosure systems"
      },
      {
        "title": "Project Signboard",
        "note": "HSE-compliant contractor & site boards"
      },
      {
        "title": "Corporate & Real Estate Hoardings",
        "note": "Architectural developer branding & renders"
      },
      {
        "title": "Aluminum Composite Panel Hoarding",
        "note": "Rigid ACP weather-resistant hoarding sheets"
      }
    ],
    "gallery": [
      {
        "src": "/images/projects/hoarding-work/01.webp",
        "alt": "Hoarding project by Professional Neon, photo 1"
      },
      {
        "src": "/images/projects/hoarding-work/02.webp",
        "alt": "Hoarding project by Professional Neon, photo 2"
      },
      {
        "src": "/images/projects/hoarding-work/03.webp",
        "alt": "Hoarding project by Professional Neon, photo 3"
      },
      {
        "src": "/images/projects/hoarding-work/05.webp",
        "alt": "Hoarding project by Professional Neon, photo 5"
      },
      {
        "src": "/images/projects/hoarding-work/06.webp",
        "alt": "Hoarding project by Professional Neon, photo 6"
      },
      {
        "src": "/images/projects/hoarding-work/09.webp",
        "alt": "Hoarding project by Professional Neon, photo 9"
      },
      {
        "src": "/images/projects/hoarding-work/10.webp",
        "alt": "Hoarding project by Professional Neon, photo 10"
      },
      {
        "src": "/images/projects/hoarding-work/13.webp",
        "alt": "BCI villa renovation project hoarding in Dubai Hills, by Professional Neon"
      }
    ],
    "article": [
      {
        "type": "h2",
        "text": "A Hoarding Company in Dubai for Sites People Walk Past"
      },
      {
        "type": "p",
        "text": "Before a building has a front door, it has a hoarding. It keeps the site separate from the street, and for months it may be the only thing passers-by see of your project. As a hoarding company in Dubai, we think it should do both jobs well."
      },
      {
        "type": "p",
        "text": "Professional Neon has been in the industry since 2006. We design, fabricate, supply and install construction site hoarding, advertising hoarding and PVC fencing for contractors, property developers and businesses across the UAE."
      },
      {
        "type": "p",
        "text": "Some sites need a plain, solid boundary. Others need printed panels that show what’s being built and who is building it. Tell us the length of your boundary, where the gates go and what you want people to see, and we’ll start from there."
      },
      {
        "type": "h2",
        "text": "Custom Hoarding Design That Fits How Your Site Works"
      },
      {
        "type": "p",
        "text": "No two site boundaries behave the same way. One runs straight along an open road, another turns corners, works around access gates and sits beside a busy pavement. We look at your dimensions, site layout and conditions before recommending a hoarding system."
      },
      {
        "type": "p",
        "text": "Purpose comes next. A renovation may call for temporary panels that can be removed, while a property launch may need branded hoarding with architectural visuals. Knowing how the boundary will be used helps us choose suitable materials and finishes."
      },
      {
        "type": "p",
        "text": "Branding is planned around the panels, not stretched across them afterwards. Logos, project details and promotional messages need to stay readable for someone walking or driving past, so layout matters as much as print quality."
      },
      {
        "type": "p",
        "text": "As a hoarding manufacturer in the UAE with in-house fabrication, we keep hoarding design, printing and production connected. Questions about sizes, joints or graphics can be raised before the panels reach your site."
      },
      {
        "type": "p",
        "text": "As hoarding contractors in Dubai, we then handle hoarding supply and hoarding installation in Dubai to your project requirements, with one team to speak to from the first measurement onwards."
      },
      {
        "type": "h2",
        "text": "Find the Hoarding or Fencing Your Project Needs"
      },
      {
        "type": "p",
        "text": "As a hoarding manufacturer, supplier and installer in Dubai, we cover temporary site boundaries, advertising displays and PVC fencing. Choose the service closest to what your project needs."
      },
      {
        "type": "h3",
        "text": "Construction Site Hoarding That Holds the Line"
      },
      {
        "type": "p",
        "text": "A clear boundary shows where the site begins and keeps construction work out of view. As construction hoarding suppliers, we provide construction hoarding in Dubai for building, infrastructure, commercial and residential projects, including temporary construction hoarding. Temporary systems are planned around your dimensions and site layout."
      },
      {
        "type": "li",
        "text": "Construction site and building site hoarding"
      },
      {
        "type": "li",
        "text": "Temporary site boundary and perimeter hoarding"
      },
      {
        "type": "li",
        "text": "Modular, removable and portable hoarding panels"
      },
      {
        "type": "li",
        "text": "Heavy-duty construction hoarding"
      },
      {
        "type": "li",
        "text": "Renovation and commercial site enclosures and barriers"
      },
      {
        "type": "h3",
        "text": "Printed Hoarding That Shows What’s Coming"
      },
      {
        "type": "p",
        "text": "Your site boundary is also space to say something. Advertising hoarding in Dubai can introduce a development or promote a business, while branded construction hoarding keeps your name on site. We handle hoarding graphics, large-format hoarding printing in Dubai, fabrication and installation."
      },
      {
        "type": "li",
        "text": "Outdoor advertising and promotional hoarding"
      },
      {
        "type": "li",
        "text": "Developer, contractor, corporate and logo branding"
      },
      {
        "type": "li",
        "text": "Real estate project information panels"
      },
      {
        "type": "li",
        "text": "Architectural visualisation graphics"
      },
      {
        "type": "li",
        "text": "Full-colour, large-format hoarding printing"
      },
      {
        "type": "h3",
        "text": "PVC, Steel or ACP: Pick Your Hoarding Panels"
      },
      {
        "type": "p",
        "text": "The right material depends on how the panels will be used and how they should look. Choose from PVC hoarding, metal construction hoarding or ACP hoarding in Dubai, based on your site and branding. We fabricate and supply hoarding boards and panels to suit."
      },
      {
        "type": "li",
        "text": "PVC and printed PVC hoarding panels"
      },
      {
        "type": "li",
        "text": "Galvanised steel and GI sheet hoarding panels"
      },
      {
        "type": "li",
        "text": "Custom metal construction hoarding"
      },
      {
        "type": "li",
        "text": "ACP (aluminium composite panel) hoarding"
      },
      {
        "type": "li",
        "text": "Custom panel fabrication and hoarding material supply"
      },
      {
        "type": "h3",
        "text": "PVC Fencing for Privacy and Tidy Boundaries"
      },
      {
        "type": "p",
        "text": "When you need privacy or a smart boundary for an outdoor area, PVC eco panel fencing is a practical option. As a PVC fence supplier in Dubai, we offer a durable, weather-resistant and low-maintenance system. It suits commercial and residential properties."
      },
      {
        "type": "li",
        "text": "PVC eco panel fence supply"
      },
      {
        "type": "li",
        "text": "Boundary and privacy fencing"
      },
      {
        "type": "li",
        "text": "Matching gates and accessories"
      },
      {
        "type": "li",
        "text": "Quick installation"
      },
      {
        "type": "h2",
        "text": "Reliable Hoarding Company Serving Dubai, Sharjah & Abu Dhabi"
      },
      {
        "type": "h3",
        "text": "Wherever Your Site Is, We Can Plan for It"
      },
      {
        "type": "p",
        "text": "Start here to check we cover your location and see how a project begins."
      },
      {
        "type": "p",
        "text": "Professional Neon supplies and installs hoarding in Dubai, Sharjah, Abu Dhabi, Ajman, Ras Al Khaimah, Fujairah and Umm Al Quwain, subject to project requirements."
      },
      {
        "type": "p",
        "text": "You might be enclosing a tower site in Dubai, fencing a property in Abu Dhabi or branding a new development in Sharjah. We start with the location and site measurements, then plan the panels around them."
      },
      {
        "type": "p",
        "text": "Looking for hoarding companies in the UAE or professional hoarding installation services? Tell us where your site is and when you need the boundary in place."
      },
      {
        "type": "h3",
        "text": "Why Hand Us Your Hoarding Responsiblity?"
      },
      {
        "type": "p",
        "text": "Here is what you get by trusting one team with the whole job."
      },
      {
        "type": "p",
        "text": "One company to call. We handle design, fabrication and installation, with in-house production at our Sharjah factory."
      },
      {
        "type": "p",
        "text": "Panels planned around your site. Gates, corners and uneven boundaries are considered alongside your dimensions and materials, including PVC, metal, steel and ACP."
      },
      {
        "type": "p",
        "text": "A boundary that works for your brand. Branded construction hoarding tells people what is coming and who is behind it."
      },
      {
        "type": "p",
        "text": "Experience since 2006. More than 20 years in the industry, serving contractors, developers, real estate companies and advertising agencies."
      },
      {
        "type": "h2",
        "text": "Why Trust Us with Your Hoarding in Dubai?"
      },
      {
        "type": "li",
        "text": "Custom hoarding planned around your site dimensions and layout"
      },
      {
        "type": "li",
        "text": "Design, fabrication and installation from one team"
      },
      {
        "type": "li",
        "text": "In-house hoarding fabrication for your project"
      },
      {
        "type": "li",
        "text": "PVC, metal, steel and ACP hoarding options"
      },
      {
        "type": "li",
        "text": "Branded construction hoarding with printed graphics"
      },
      {
        "type": "li",
        "text": "Experience in the industry since 2006"
      },
      {
        "type": "li",
        "text": "Project support across Dubai, Sharjah, Abu Dhabi and other Emirates"
      },
      {
        "type": "h2",
        "text": "Wherever Your Site Is: Hoarding Suppliers in the UAE"
      },
      {
        "type": "p",
        "text": "Professional Neon supplies and installs hoarding in Dubai, Sharjah, Abu Dhabi, Ajman, Ras Al Khaimah, Fujairah and Umm Al Quwain, subject to project requirements. Our factory is in Emirates Industrial City, Sharjah, with in-house fabrication for custom hoarding."
      },
      {
        "type": "p",
        "text": "Looking for hoarding companies in the UAE or professional hoarding installation services? Contact us for a free consultation and quotation, and tell us where your site is and when you need the boundary in place."
      },
      {
        "type": "h2",
        "text": "Who We Build Hoarding For in Dubai"
      },
      {
        "type": "li",
        "text": "Construction companies and contractors: site enclosures and perimeter hoarding"
      },
      {
        "type": "li",
        "text": "Property developers: project branding and architectural visuals"
      },
      {
        "type": "li",
        "text": "Real estate companies: advertising and project information panels"
      },
      {
        "type": "li",
        "text": "Advertising agencies: printed hoarding for outdoor campaigns"
      },
      {
        "type": "li",
        "text": "Retail and commercial businesses: promotional hoarding"
      },
      {
        "type": "li",
        "text": "Infrastructure projects: temporary site boundaries"
      },
      {
        "type": "li",
        "text": "Residential and commercial properties: PVC privacy and boundary fencing"
      }
    ],
    "specialize": "Hoarding Company in Dubai",
    "why": "Why Choose Professional Neon for Your Hoarding?"
  },
  {
    "slug": "printing-dubai",
    "path": "/printing-dubai/",
    "title": "Printing Company in Dubai & UAE | Professional Neon",
    "description": "Printing company in Dubai and the UAE: sticker, banner, flex and UV printing, vehicle graphics, window graphics, exhibition graphics, roll-up and pop-up stands, produced in-house.",
    "banner": "Large Format Printing Supplier in UAE",
    "bannerAs": "h1",
    "bannerImage": "/images/hero/banner-printing.webp",
    "crumb": "Printing",
    "tags": {
      "aboutEyebrow": "p",
      "introHeading": "h2",
      "consult": "p",
      "eyebrow": "p",
      "why": "p",
      "cta": "h2"
    },
    "introHeading": "Your Trusted Printing Partner In UAE",
    "intro": {
      "text": "Large-Format Banner Printing, Vehicle Branding, Window Graphics, Wall Murals, Exhibition Displays, and Complete Printing Solutions Across the UAE.",
      "image": {
        "src": "/images/pages/printing/about.webp",
        "alt": "Large-format printers producing Professional Neon banners in a print workshop"
      },
      "second": {
        "label": "View Portfolio",
        "href": "/portfolios/"
      },
      "facts": [
        {
          "icon": "award",
          "title": "Since 2006",
          "note": "Company experience"
        },
        {
          "icon": "fence",
          "title": "In-House Production",
          "note": "Custom design & printing"
        },
        {
          "icon": "pin",
          "title": "Across UAE",
          "note": "Delivery & installation"
        }
      ]
    },
    "solutions": {
      "eyebrow": "",
      "heading": ""
    },
    "gallery": [
      {
        "src": "/images/projects/printing-work/slide-01.webp",
        "alt": "Perfume delivery truck with full printed vehicle wrap, by Professional Neon"
      },
      {
        "src": "/images/projects/printing-work/slide-02.webp",
        "alt": "Staff bus with printed side graphics, by Professional Neon"
      },
      {
        "src": "/images/projects/printing-work/slide-03.webp",
        "alt": "Large printed exhibition backwall at an event venue, by Professional Neon"
      },
      {
        "src": "/images/projects/printing-work/slide-04.webp",
        "alt": "Printed feather flags at an event, by Professional Neon"
      },
      {
        "src": "/images/projects/printing-work/slide-05.webp",
        "alt": "Car with printed branding and roof sign, by Professional Neon"
      },
      {
        "src": "/images/projects/printing-work/slide-06.webp",
        "alt": "Company bus with printed fleet graphics, by Professional Neon"
      },
      {
        "src": "/images/projects/printing-work/slide-07.webp",
        "alt": "Large printed wall banner being installed, by Professional Neon"
      },
      {
        "src": "/images/projects/printing-work/slide-08.webp",
        "alt": "Refrigerated truck with printed box graphics, by Professional Neon"
      },
      {
        "src": "/images/projects/printing-work/slide-09.webp",
        "alt": "Printed truck graphics being applied by installers, by Professional Neon"
      },
      {
        "src": "/images/projects/printing-work/slide-10.webp",
        "alt": "Van with printed logo graphics, by Professional Neon"
      }
    ],
    "article": [
      {
        "type": "h2",
        "text": "Professional Neon: Printing for Things That Need to Be Seen"
      },
      {
        "type": "p",
        "text": "The shop opens on Thursday and the window is still bare. The van is on the road with no name on it. The exhibition is next week and someone has just asked, “Who’s doing the backdrop?” As a printing company in Dubai, we are ready for exactly this kind of job."
      },
      {
        "type": "p",
        "text": "We’ve been in the industry since 2006. Our digital printing and large-format printing cover everything from a small product label to graphics for a building or a construction site."
      },
      {
        "type": "p",
        "text": "You may want banner printing in Dubai for a promotion, or roll-up stand printing for an event. Tell us what it is, where it’s going and when you need it. We’ll help with the rest."
      },
      {
        "type": "h2",
        "text": "Printing Planned Around Where It Will Live"
      },
      {
        "type": "p",
        "text": "A sticker on a juice bottle, a graphic on a delivery van and a banner on scaffolding face very different lives. Before suggesting a material, we ask where your print will go and how you’ll use it."
      },
      {
        "type": "p",
        "text": "Size comes next. Artwork that looks sharp on a laptop can struggle when stretched across a wall, so send us the best file you have and the finished dimensions."
      },
      {
        "type": "p",
        "text": "For short runs and detailed artwork, digital printing may suit the job. For building graphics where air needs to pass through, mesh banner printing is worth considering."
      },
      {
        "type": "p",
        "text": "Then comes finishing: die-cut or kiss-cut stickers, frosted film, rigid panels or a portable display. Each changes how the final piece looks and works."
      },
      {
        "type": "p",
        "text": "We can help with artwork preparation, printing, finishing and installation where your project requires it."
      },
      {
        "type": "h2",
        "text": "What Do You Need Printed?"
      },
      {
        "type": "p",
        "text": "Pick the job closest to yours. If it touches more than one, bring them together and keep your colours and branding consistent."
      },
      {
        "type": "h3",
        "text": "Stickers, Windows & Vehicle Graphics"
      },
      {
        "type": "p",
        "text": "Some of the most useful advertising sits on things you already own. Our sticker printing in Dubai covers labels, packaging, promotions, walls and floors, with different shapes, materials and finishes."
      },
      {
        "type": "p",
        "text": "For shops and offices, window graphics can carry your brand, while frosted glass stickers add privacy without building a wall. On the road, our vehicle graphics in Dubai put your name and contact details on cars, vans, trucks and company fleets."
      },
      {
        "type": "li",
        "text": "Die-cut, kiss-cut, clear and vinyl stickers"
      },
      {
        "type": "li",
        "text": "Product labels and packaging stickers"
      },
      {
        "type": "li",
        "text": "Frosted film and one-way vision graphics"
      },
      {
        "type": "li",
        "text": "Full and partial vehicle wraps"
      },
      {
        "type": "li",
        "text": "Fleet branding and graphics installation"
      },
      {
        "type": "h3",
        "text": "Banner, Flex & Mesh Printing"
      },
      {
        "type": "p",
        "text": "When the message has to carry across a street or a busy shop floor, size and layout matter. We provide banner printing in Dubai for retail offers, events, property projects and outdoor campaigns."
      },
      {
        "type": "p",
        "text": "Flex printing suits advertising boards, shopfront displays and large promotions. For facades and scaffolding, mesh banner printing lets air pass through the material while carrying your graphics. Tell us the viewing distance so the important words get enough room."
      },
      {
        "type": "li",
        "text": "Indoor and outdoor PVC banners"
      },
      {
        "type": "li",
        "text": "Frontlit and backlit flex"
      },
      {
        "type": "li",
        "text": "Construction and real estate banners"
      },
      {
        "type": "li",
        "text": "Scaffolding and building mesh"
      },
      {
        "type": "li",
        "text": "Large-format printing in full colour"
      },
      {
        "type": "h3",
        "text": "UV, Acrylic, Backlit & Canvas Printing"
      },
      {
        "type": "p",
        "text": "Not every message belongs on a banner. UV printing in Dubai can put detailed graphics directly onto suitable rigid and flat materials, including acrylic, foam board, wood and glass."
      },
      {
        "type": "p",
        "text": "Backlit prints bring lightboxes and retail displays to life. For offices, hotels and restaurants, canvas offers a softer way to show artwork, photography or brand stories. Sizes, thicknesses and finishes depend on the project."
      },
      {
        "type": "li",
        "text": "Printed acrylic panels and signs"
      },
      {
        "type": "li",
        "text": "Foam board display graphics"
      },
      {
        "type": "li",
        "text": "UV printing on PVC and ACP sheets"
      },
      {
        "type": "li",
        "text": "Backlit film and lightbox graphics"
      },
      {
        "type": "li",
        "text": "Photo and artwork canvas printing"
      },
      {
        "type": "h3",
        "text": "Exhibition, Roll-Up & Pop-Up Printing"
      },
      {
        "type": "p",
        "text": "At an event, visitors should know who you are before someone hands them a brochure. Our exhibition graphics include booth panels, backdrops and product information designed around your brand."
      },
      {
        "type": "p",
        "text": "Need something you can carry between events? Roll-up stand printing gives you a compact display with quick setup. Pop-up stands provide a wider branded background for conferences, launches and trade shows, in curved or straight styles."
      },
      {
        "type": "li",
        "text": "Exhibition wall and booth graphics"
      },
      {
        "type": "li",
        "text": "Event and conference backdrops"
      },
      {
        "type": "li",
        "text": "Retractable roll-up banners"
      },
      {
        "type": "li",
        "text": "Curved and straight pop-up displays"
      },
      {
        "type": "li",
        "text": "Fabric display printing"
      },
      {
        "type": "h2",
        "text": "Printing Company in Dubai, Sharjah & Across the UAE"
      },
      {
        "type": "h3",
        "text": "Wherever the Print Needs to Go, We Can Help"
      },
      {
        "type": "p",
        "text": "We support projects in Dubai, Sharjah, Abu Dhabi, Ajman, Ras Al Khaimah, Fujairah and Umm Al Quwain, subject to project requirements."
      },
      {
        "type": "p",
        "text": "Share the location early, especially if the graphics need installation."
      },
      {
        "type": "h3",
        "text": "From One Sticker Job to a Whole Campaign"
      },
      {
        "type": "p",
        "text": "Start with sticker printing in Dubai for your packaging, then add banners, window graphics or event displays as your plans grow."
      },
      {
        "type": "p",
        "text": "Keeping them with one team makes it easier to check that your logo and colours stay consistent."
      },
      {
        "type": "h2",
        "text": "Why Choose Professional Neon for Printing?"
      },
      {
        "type": "li",
        "text": "Industry experience since 2006"
      },
      {
        "type": "li",
        "text": "Sticker, banner, flex printing and exhibition services"
      },
      {
        "type": "li",
        "text": "UV printing in Dubai on suitable rigid materials"
      },
      {
        "type": "li",
        "text": "Vehicle graphics in Dubai for single vehicles and fleets"
      },
      {
        "type": "li",
        "text": "Materials for indoor and outdoor applications"
      },
      {
        "type": "li",
        "text": "Artwork preparation, finishing and installation where required"
      },
      {
        "type": "li",
        "text": "Service across Dubai, Sharjah, Abu Dhabi and the UAE"
      },
      {
        "type": "h3",
        "text": "Looking for a Best Printing Company in Dubai?"
      },
      {
        "type": "p",
        "text": "Send Professional Neon your artwork, dimensions, quantity, preferred material and deadline. If you aren’t sure about some of them, tell us what you’re trying to do and we’ll help you work it out."
      },
      {
        "type": "h2",
        "text": "Whose Print Jobs Land With Us"
      },
      {
        "type": "li",
        "text": "The shop owner with an opening date and an empty front, ready for window graphics."
      },
      {
        "type": "li",
        "text": "The office manager whose meeting room needs privacy from frosted glass stickers."
      },
      {
        "type": "li",
        "text": "The exhibitor who needs exhibition graphics that say more than a logo."
      },
      {
        "type": "li",
        "text": "The business with plain vans and plenty of kilometres ahead of them."
      },
      {
        "type": "li",
        "text": "The developer with a long site boundary and a project worth announcing."
      },
      {
        "type": "li",
        "text": "The brand owner whose product is ready, except for the label."
      }
    ],
    "specialize": "",
    "why": ""
  }
];

export function getLandingPage(slug: string) {
  return landingPages.find((p) => p.slug === slug);
}
