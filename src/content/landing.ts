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
    facts: { icon: "award" | "factory" | "pin"; title: string; note: string }[];
  };
  solutions: { eyebrow: string; heading: string };
  /** Project photos shown in the solutions carousel. */
  gallery: { src: string; alt: string }[];
  /** Signage page: category cards instead of a carousel. */
  cards?: { title: string; href: string; image: string }[];
  article: { type: "h2" | "h3" | "p" | "li"; text: string }[];
  faqs?: { q: string; a: string }[];
  specialize: string;
  why: string;
};

/** "We also specialize in" cards shared by all landing pages. */
export const specialties = [
  {
    "title": "Hoarding & Fencing",
    "href": "/portfolio/fencing-hoardings/",
    "image": "/wp-content/uploads/2022/11/26FH.jpg"
  },
  {
    "title": "Events & Exhibition Booths",
    "href": "/exhibition-stands-dubai/",
    "image": "/wp-content/uploads/2022/11/11EE.jpg"
  },
  {
    "title": "A/V Equipment Rental & Setup",
    "href": "/portfolio/audio-visual/",
    "image": "/wp-content/uploads/2022/11/banner-2-768x432.jpeg"
  },
  {
    "title": "Outdoor & Indoor Advertising",
    "href": "/outdoor-signage-dubai/",
    "image": "/wp-content/uploads/2022/11/banner-5-768x432.jpeg"
  },
  {
    "title": "Construction Branding Solutions",
    "href": "/portfolio/construction-sign/",
    "image": "/wp-content/uploads/2022/11/Construction-Sign2.jpg"
  }
];

export const whyPoints = [
  "17+ years of proven expertise in the UAE market",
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
      "image": { "src": "/images/hero/banner-exhibition.webp", "alt": "Large custom Hikma exhibition stand with LED screen and seating, built by Professional Neon", "position": "72% 50%" },
      "second": { "label": "View Projects", "href": "/portfolio/event-backdrop/" },
      "facts": [
        { "icon": "award", "title": "Since 2007", "note": "Company experience" },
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
        "src": "/wp-content/uploads/elementor/thumbs/Event-Backdrop1-rusibn433y9qqfg5j74jp1fv13s81t44ibhm4gbixs.jpg",
        "alt": "Exhibition stand and event set built by Professional Neon, photo 1"
      },
      {
        "src": "/wp-content/uploads/elementor/thumbs/Event-Backdrop-rusibo1xasb121esdpj69j7bmhnl9i7uug53lqa4rk.jpg",
        "alt": "Exhibition stand and event set built by Professional Neon, photo 2"
      },
      {
        "src": "/wp-content/uploads/elementor/thumbs/Event-Backdrop7-600x380-2-rusia3nlwq5tpfopj15k3xfnzddkfnzymozyt4lr4w.jpg",
        "alt": "Exhibition stand and event set built by Professional Neon, photo 3"
      },
      {
        "src": "/wp-content/uploads/elementor/thumbs/Event-Backdrop17-rusibjcqcm4lfzlm55i1f2e0nkar70p75svo7ch3mo.jpg",
        "alt": "Exhibition stand and event set built by Professional Neon, photo 4"
      },
      {
        "src": "/wp-content/uploads/elementor/thumbs/Event-Backdrop16-rusibjcqcm4lfzlm55i1f2e0nkar70p75svo7ch3mo.jpg",
        "alt": "Exhibition stand and event set built by Professional Neon, photo 5"
      },
      {
        "src": "/wp-content/uploads/elementor/thumbs/Event-Backdrop15-rusibkakjg5vrlk8znwnzk5h8y64epsxhxj5omfpgg.jpg",
        "alt": "Exhibition stand and event set built by Professional Neon, photo 6"
      },
      {
        "src": "/wp-content/uploads/elementor/thumbs/Event-Backdrop14-rusibkakjg5vrlk8znwnzk5h8y64epsxhxj5omfpgg.jpg",
        "alt": "Exhibition stand and event set built by Professional Neon, photo 7"
      },
      {
        "src": "/wp-content/uploads/elementor/thumbs/Event-Backdrop11-rusibkakjg5vrlk8znwnzk5h8y64epsxhxj5omfpgg.jpg",
        "alt": "Exhibition stand and event set built by Professional Neon, photo 8"
      },
      {
        "src": "/wp-content/uploads/elementor/thumbs/Event-Backdrop9-rusibl8eqa7637ivu6bak1wxuc1hmewnu26n5weba8.jpg",
        "alt": "Exhibition stand and event set built by Professional Neon, photo 9"
      },
      {
        "src": "/wp-content/uploads/elementor/thumbs/Event-Backdrop8-rusibl8eqa7637ivu6bak1wxuc1hmewnu26n5weba8.jpg",
        "alt": "Exhibition stand and event set built by Professional Neon, photo 10"
      },
      {
        "src": "/wp-content/uploads/elementor/thumbs/Event-Backdrop6-rusibn433y9qqfg5j74jp1fv13s81t44ibhm4gbixs.jpg",
        "alt": "Exhibition stand and event set built by Professional Neon, photo 11"
      },
      {
        "src": "/wp-content/uploads/elementor/thumbs/Event-Backdrop4-rusibn433y9qqfg5j74jp1fv13s81t44ibhm4gbixs.jpg",
        "alt": "Exhibition stand and event set built by Professional Neon, photo 12"
      }
    ],
    "article": [
      {
        "type": "h2",
        "text": "Leading Exhibition Stand Contractor in UAE"
      },
      {
        "type": "p",
        "text": "Professional Neon is a trusted exhibition stand contractor in UAE, providing professional exhibition stand design, fabrication and installation services for businesses across the UAE. As an experienced exhibition stand design company in Dubai, we create customized exhibition booths that help brands attract visitors, showcase their products and establish a strong presence at trade shows, exhibitions and corporate events."
      },
      {
        "type": "p",
        "text": "Our team works closely with clients to understand their brand identity, business objectives and exhibition requirements. From creative concepts and 3D exhibition stand design to manufacturing and final installation, we deliver complete exhibition stand design and build solutions in Dubai that combine creativity, functionality and quality craftsmanship."
      },
      {
        "type": "p",
        "text": "Whether you are looking for a reliable exhibition stand builder in Dubai, a custom exhibition booth manufacturer or a professional exhibition stand fabrication company, Professional Neon provides tailored solutions designed around your brand and project requirements."
      },
      {
        "type": "h2",
        "text": "Custom Exhibition Stand Design & Build in Dubai"
      },
      {
        "type": "p",
        "text": "Professional Neon specializes in custom exhibition stand design in Dubai, developing unique exhibition booths that reflect your brand identity and create a memorable impression. Our process begins with a detailed consultation to understand your objectives, target audience, exhibition space, design preferences and budget."
      },
      {
        "type": "p",
        "text": "Our creative team transforms your ideas into professional 3D exhibition stand designs, allowing you to visualize your booth before manufacturing begins. Every element, including booth layout, branding, display counters, lighting and visitor areas, is carefully planned to create an attractive and functional exhibition environment."
      },
      {
        "type": "p",
        "text": "As a professional exhibition stand design and build company in Dubai, we focus on using quality materials and durable components to deliver visually appealing and practical exhibition structures. From lightweight aluminium frames and customized panels to premium finishes and branded display elements, our solutions are developed to meet different exhibition requirements."
      },
      {
        "type": "p",
        "text": "Whether you need a custom exhibition stand builder in Dubai for a major trade show, a modular exhibition booth for multiple events or a large-scale branded exhibition structure, we provide customized solutions to suit your business needs."
      },
      {
        "type": "p",
        "text": "We also integrate large-format printing, illuminated signage, LED lighting, creative graphics and audiovisual technology to enhance your exhibition booth. As one of the experienced exhibition stand suppliers in Dubai, our focus is on delivering exhibition stands that combine impressive visual presentation with practical functionality."
      },
      {
        "type": "h2",
        "text": "Our Exhibition Stand Design & Fabrication Services"
      },
      {
        "type": "p",
        "text": "As a full-service exhibition stand contractor in Dubai, Professional Neon offers comprehensive exhibition solutions, including custom booth design, stand manufacturing, fabrication, branding, transportation, installation and project management."
      },
      {
        "type": "p",
        "text": "Our exhibition services are designed to support businesses throughout the different stages of their exhibition projects, from the initial concept to the final installation."
      },
      {
        "type": "h3",
        "text": "Trade Show Booth Design & Display Solutions"
      },
      {
        "type": "p",
        "text": "Trade shows and exhibitions provide valuable opportunities for businesses to introduce their products, connect with potential customers and strengthen their market presence. Professional Neon provides professional trade show booth design in Dubai, creating customized exhibition displays that help brands stand out in competitive exhibition environments."
      },
      {
        "type": "p",
        "text": "Our trade show exhibition solutions include branded exhibition booths, promotional backdrops, customized display counters, product presentation areas and attractive visual branding."
      },
      {
        "type": "p",
        "text": "We carefully consider booth layout, graphics, lighting, materials and display arrangements to create an engaging exhibition space that represents your business professionally."
      },
      {
        "type": "p",
        "text": "Whether you require a custom trade show booth, promotional exhibition display or branded exhibition setup, our team provides tailored solutions to meet your event requirements."
      },
      {
        "type": "h3",
        "text": "Exhibition Stand Manufacturing & Fabrication"
      },
      {
        "type": "p",
        "text": "Professional Neon provides professional exhibition stand manufacturing in Dubai for businesses looking for customized exhibition structures and quality fabrication solutions."
      },
      {
        "type": "p",
        "text": "Our manufacturing capabilities include CNC routing, laser cutting, large-format printing and customized fabrication. These capabilities allow us to produce exhibition booth structures, display panels, branded components and customized exhibition elements according to approved designs."
      },
      {
        "type": "p",
        "text": "As an experienced exhibition stand manufacturer in Dubai, we pay attention to material selection, fabrication accuracy, finishing and overall presentation throughout the production process."
      },
      {
        "type": "p",
        "text": "From individual exhibition display components to complete custom exhibition booths, our focus is on delivering professional manufacturing and finishing solutions."
      },
      {
        "type": "p",
        "text": "We understand that every exhibition project has different requirements and budget considerations. Our exhibition stand fabrication quotations are tailored according to booth dimensions, design complexity, materials, branding, lighting and installation requirements."
      },
      {
        "type": "p",
        "text": "If you are searching for exhibition stand manufacturers in Dubai or reliable exhibition stand fabrication companies in UAE, contact Professional Neon to discuss your project and receive a customized quotation through our [Contact Us page](/contact-us/)."
      },
      {
        "type": "h3",
        "text": "Modular & Double Decker Exhibition Stands"
      },
      {
        "type": "p",
        "text": "Professional Neon can also support customized exhibition stand requirements, including modular display structures and larger exhibition booth concepts, according to project specifications."
      },
      {
        "type": "p",
        "text": "Modular exhibition stands offer flexible display solutions for businesses participating in multiple exhibitions and trade shows. Their adaptable layouts can help businesses reuse and reconfigure display components for different exhibition spaces."
      },
      {
        "type": "p",
        "text": "For larger exhibition spaces, double decker exhibition stands provide additional opportunities for product displays, private meeting areas, hospitality spaces and brand presentations."
      },
      {
        "type": "p",
        "text": "Our team can help develop suitable exhibition concepts based on your available space, brand requirements and project budget."
      },
      {
        "type": "h3",
        "text": "Exhibition Stand Installation & Project Management"
      },
      {
        "type": "p",
        "text": "A successful exhibition stand requires more than creative design and quality manufacturing. Professional installation, transportation and project coordination are equally important."
      },
      {
        "type": "p",
        "text": "Professional Neon provides exhibition stand installation in Dubai and project management support to help businesses organize their exhibition requirements efficiently."
      },
      {
        "type": "p",
        "text": "Our services can include transportation, booth assembly, on-site installation, branding placement, lighting coordination and final presentation checks, depending on the agreed project scope."
      },
      {
        "type": "p",
        "text": "Our team pays close attention to structural components, finishing, graphics and overall presentation to ensure that the completed exhibition stand reflects the approved design."
      },
      {
        "type": "p",
        "text": "From initial planning and production coordination to on-site setup and dismantling, we aim to provide a smooth and organized exhibition project experience."
      },
      {
        "type": "p",
        "text": "If you need a reliable exhibition stand installation company in Dubai, Professional Neon can help coordinate your project requirements."
      },
      {
        "type": "h2",
        "text": "Exhibition Stand Contractor Serving Dubai, Sharjah & Abu Dhabi"
      },
      {
        "type": "p",
        "text": "Professional Neon provides exhibition stand design and fabrication services across the UAE, serving businesses in Dubai, Sharjah, Abu Dhabi and other locations."
      },
      {
        "type": "p",
        "text": "Whether you are preparing for an international trade fair in Dubai, a corporate exhibition in Abu Dhabi or a promotional event in Sharjah, our team works to understand your requirements and develop suitable exhibition solutions."
      },
      {
        "type": "p",
        "text": "Our experience in signage manufacturing, branding, fabrication and event production also allows us to support different aspects of exhibition presentation."
      },
      {
        "type": "p",
        "text": "From customized exhibition booths and branded backdrops to display structures and integrated visual branding, we provide solutions that help businesses present their brands professionally."
      },
      {
        "type": "p",
        "text": "Choose Professional Neon when looking for an experienced exhibition stand contractor in Dubai, offering customized exhibition stand design, manufacturing, fabrication and installation solutions across the UAE."
      },
      {
        "type": "h2",
        "text": "Why Choose Professional Neon for Exhibition Stand Design in Dubai?"
      },
      {
        "type": "li",
        "text": "Customized exhibition stand design based on your brand identity."
      },
      {
        "type": "li",
        "text": "Creative 3D exhibition booth concepts."
      },
      {
        "type": "li",
        "text": "Professional exhibition stand fabrication and manufacturing."
      },
      {
        "type": "li",
        "text": "Branding, graphics and illuminated display solutions."
      },
      {
        "type": "li",
        "text": "Exhibition transportation and installation coordination."
      },
      {
        "type": "li",
        "text": "Solutions for trade shows, corporate events and exhibitions."
      },
      {
        "type": "li",
        "text": "Project support across Dubai, Sharjah and Abu Dhabi."
      },
      {
        "type": "h3",
        "text": "Looking for a professional exhibition stand builder in Dubai?"
      },
      {
        "type": "p",
        "text": "Contact Professional Neon today to discuss your exhibition requirements and request a customized quotation. Let our team help you create an exhibition stand that attracts attention, represents your brand and makes a lasting impression."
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
    "introHeading": "Dubai's trusted Construction Fencing Experts Since 2007",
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
        "text": "Professional Neon offers reliable solutions for construction fencing in Dubai. We have experience working with [contractors](/exhibition-stands-dubai/), developers, and construction companies all over the UAE. With over 19 years of experience in construction and industrial products, we are experts at providing fencing. We offer an efficient and compliant solution all while making sure the site is safe for trailers, scopes of work, and the public."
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
        "text": "With close to two decades of experience and advanced machinery at our disposal, clients can have confidence that Professional Neon will be on-site delivering reliable fencing the moment it is needed. No matter if it is a small-scale task or a complicated development, we ensure every installation will assist in the safety and security of a site. We are your reliable choice for temporary fencing in Dubai and the UAE."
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
    "introHeading": "Dubai's trusted Outdoor Signage Experts Since 2007",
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
        "text": "Professional Neon is a prominent outdoor signage companies in Dubai. We are well-versed in creating tough, high-visibility durable signs that are effective in building brand recognition throughout the UAE. With over 19 years in business, Professional Neon has completed numerous external signage programs for companies in retail, hospitality, real estate and events."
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
    "banner": "PVC Fence Supplier in Dubai",
    "bannerAs": "h1",
    "bannerImage": "/images/hero/slide-05.webp",
    "crumb": "PVC Fence",
    "tags": {
      "aboutEyebrow": "p",
      "introHeading": "p",
      "consult": "p",
      "eyebrow": "p",
      "why": "p",
      "cta": "p"
    },
    "introHeading": "Dubai's trusted PVC Fence Supplier Experts Since 2007",
    "solutions": {
      "eyebrow": "PVC Fence",
      "heading": "💡 Professional PVC Fence Dubai"
    },
    "gallery": [
      {
        "src": "/wp-content/uploads/elementor/thumbs/PVC-Fencing-2-rushuo4zpn1d3w3mmv11obm8wnfn2jqlibg06lhfa8.jpeg",
        "alt": "PVC fence installed by Professional Neon, photo 1"
      },
      {
        "src": "/wp-content/uploads/elementor/thumbs/PVC-Fencing-3-rushun75it02sa4zscmf3tusb9k9uumv66sipbitgg.jpeg",
        "alt": "PVC fence installed by Professional Neon, photo 2"
      },
      {
        "src": "/wp-content/uploads/elementor/thumbs/PVC-Fencing-1-rushup2twh2nfi29hdfo8tdpi1b0a8ubug3hnvg140.jpeg",
        "alt": "PVC fence installed by Professional Neon, photo 3"
      },
      {
        "src": "/wp-content/uploads/elementor/thumbs/PVC-Fencing-7-rushukdmyaw7tg938tejeckej3y67rbo5su29hmzz4.jpeg",
        "alt": "PVC fence installed by Professional Neon, photo 4"
      },
      {
        "src": "/wp-content/uploads/elementor/thumbs/PVC-Fencing-6-rcgva2gud7f0i228k8wqxyebsje55bvx7zoquhjjxc.jpeg",
        "alt": "PVC fence installed by Professional Neon, photo 5"
      },
      {
        "src": "/wp-content/uploads/elementor/thumbs/PVC-Fencing-8-rushujfsrguxhuageazwtusxxq2t027xto6ks7oe5c.jpeg",
        "alt": "PVC fence installed by Professional Neon, photo 6"
      },
      {
        "src": "/wp-content/uploads/elementor/thumbs/PVC-Fencing-9-rushuihykmtn68btjsla9d1hcc7fsd47hjj3axpsbk.jpeg",
        "alt": "PVC fence installed by Professional Neon, photo 7"
      },
      {
        "src": "/wp-content/uploads/elementor/thumbs/PVC-Fencing-10-rushuhk4dsscumd6pa6nova0qyc2ko0h5evltnr6hs.jpeg",
        "alt": "PVC fence installed by Professional Neon, photo 8"
      },
      {
        "src": "/wp-content/uploads/elementor/thumbs/PVC-Fencing-11-rushugma6yr2j0ejurs14dik5kgpcywqta84cdsko0.jpeg",
        "alt": "PVC fence installed by Professional Neon, photo 9"
      },
      {
        "src": "/wp-content/uploads/elementor/thumbs/PVC-Fencing-5-rushulbh54xi527q3bt5yubv4htjfgfehxhjqrllsw.jpeg",
        "alt": "PVC fence installed by Professional Neon, photo 10"
      },
      {
        "src": "/wp-content/uploads/elementor/thumbs/PVC-Fencing-4-rushum9bbyysgo6cxu7sjc3bpvown5j4u25181k7mo.jpeg",
        "alt": "PVC fence installed by Professional Neon, photo 11"
      }
    ],
    "article": [
      {
        "type": "h2",
        "text": "Premium PVC Fence Supplier in Dubai & UAE"
      },
      {
        "type": "p",
        "text": "Professional Neon is a reputable organization in the signage and construction sector. Over the years, we have gained an esteemed reputation as a premium PVC fence supplier in Dubai and throughout the UAE."
      },
      {
        "type": "p",
        "text": "Our Dubai PVC fencing is well-known for its superior durability, strength, and weather features. We design PVC fencing solutions for the harsh climates of the region to deliver an attractive product while maintaining performance, regardless of the application. We will help simplify the complex process of delivery and professional installation in whatever parts of Dubai, Abu Dhabi, Sharjah, and anywhere in the UAE might be relevant for your project. Be it for commercial, industrial, or some temporary application, we are here to assist."
      },
      {
        "type": "p",
        "text": "Over the years, PVC fencing has been increasingly accepted as the practical solution for businesses that require strong borders and protection that is built to last without sacrificing design. As the best PVC fence supplier in UAE, all of our fences are ideally fabricated and tested against the standards. We ensure that each solution is effectively built to withstand the challenges that the sand, sun, and humidity present, year after year."
      },
      {
        "type": "h2",
        "text": "Why Choose Professional Neon for PVC Fencing"
      },
      {
        "type": "p",
        "text": "When choosing a PVC fence supplier in Dubai, knowledge and technology become essential. Professional Neon has almost 20 years’ experience with innovative manufacturing techniques in making fences that last. We have an advanced workshop in Sharjah and we are equipped with CNC routers, laser cutters and water-jet machines. This way we ensure every piece we fabricate receives the attention and detail it deserves."
      },
      {
        "type": "p",
        "text": "A critical part of every project is lasting durability. Our PVC fence Dubai is extremely durable and won’t crack, fade or rust even during the extreme summer conditions in the city.\nLong-lasting durable PVC requires quite less maintenance to continue to look new and is as strong as the day it was installed. Our PVC fence Dubai will last through the heat, blowing sandstorms and heavy use, making it an excellent business investment."
      },
      {
        "type": "p",
        "text": "Although commercial quality is just one reason for clients choosing us, the professional installation that accompanies our fencing and durable materials is another. Our professional staff manages everything from measurement and fabrication to installation. They ensure your fence fits your project scope, purpose and specifics perfectly. Professional Neon is a superior option for companies looking for a reliable, durable, and aesthetically pleasing fencing option in the UAE."
      },
      {
        "type": "h2",
        "text": "PVC Fencing Solutions Across UAE"
      },
      {
        "type": "p",
        "text": "PVC fencing is not limited to one application, at Professional Neon we can offer a flexible fence option for all sorts of industries and size projects. Our fences can act as a barrier or a branding opportunity to a [construction](/construction-fencing-dubai/) site or commercial building. Take a look at the portfolio section to demonstrate the surrounding industries in the UAE that use our PVC fences that we have completed."
      },
      {
        "type": "p",
        "text": "As a PVC fence supplier in Dubai, we understand that durability and design are both important. Our PVC fences are engineered, we provide fencing that withstands the elements, also looks clean and professional. Our frames have been used successfully at construction sites effectively in safety and appearance. Our team can create customized options for businesses that seek larger scale selections."
      },
      {
        "type": "p",
        "text": "We can provide fencing solutions across the UAE. If a business seeks a certain level of consistency across the nation, Professional Neon can offer smooth supply and installation no matter the location."
      },
      {
        "type": "h2",
        "text": "Dubai PVC Fence Installation"
      },
      {
        "type": "p",
        "text": "Dubai’s construction industry is booming, and it requires a functional and reliable fence. Professional Neon provides Dubai PVC fencing installation services that meet the highest standards. Our fences are lightweight, strong, and easy to install. Built for the desert climate of Dubai, these fences do not allow sand, UV light, or heat to damage them."
      },
      {
        "type": "p",
        "text": "Connect with us if you require temporary fencing around a construction site, or a permanent solution. Our team guarantees speedy delivery and professional results. By working with Professional Neon, you’re partnering with a company that understands the needs of industries. That’s why we’re here providing PVC fence solutions suited and aligned with those needs. As a full-service company providing signage and construction support, we provide fencing solutions that resonate to other parts of the project. Our professionals will ensure they have project concerns in mind."
      },
      {
        "type": "h2",
        "text": "Cost-Effective Durability & Minimal Maintenance Requirements"
      },
      {
        "type": "p",
        "text": "With us as your PVC fence supplier Abu Dhabi & Dubai, you are making an investment that will provide you with long-term value. Our PVC fence solutions are a low-maintenance option for fencing compared to traditional wooden or metal fences."
      },
      {
        "type": "p",
        "text": "Our PVC fence Dubai is an economical solution for property managers who are trying to cut back on their on-going operating expenses. Well-made PVC fence materials from Professional Neon can withstand extreme heat, UV radiation without deteriorating."
      },
      {
        "type": "p",
        "text": "The money saved by eliminating the need to maintain your PVC Fence will pay off for you over time. This is an excellent choice for residential and commercial customers. Since Professional Neon has made a commitment to quality, you can rest assured that your fence will remain strong and beautiful."
      },
      {
        "type": "h2",
        "text": "Custom Design Solutions for Residential & Commercial Properties"
      },
      {
        "type": "p",
        "text": "As the top PVC fence supplier in Dubai and throughout the UAE, we recognize that each property has its own set of specific requirements. Enhance the aesthetic appeal of a residential villa or improve the functional security of an apartment building or commercial property. Our team of experts will provide a custom design consultation based on your specific needs. We work in collaboration with property owners and developers to offer custom fence designs that sync with the architectural style of each property. Our team ensures to meet all local building code requirements."
      },
      {
        "type": "p",
        "text": "Our PVC fencing solutions provide you with options that will work in any type of landscape, terrain, height and specification, anywhere in Dubai, Abu Dhabi, and throughout the Emirates. As a reputable PVC fence supplier in UAE, we will guarantee that your investment in fencing will provide both physical protection and visual enhancement for many years."
      },
      {
        "type": "h3",
        "text": "Commercial PVC Fencing"
      },
      {
        "type": "p",
        "text": "Aside from [construction](/construction-fencing-dubai/) and temporary barriers, PVC fencing is an outstanding option for commercial use. As your [PVC fence supplier Abu Dhabi](/portfolio/pvc-fence/), we provide products designed to provide a clean, professional look while withstanding heavy use."
      },
      {
        "type": "p",
        "text": "PVC products remain stable in looks and character throughout their useful life. This makes it a smart purchase for any company seeking a long-term solution. Professional Neon has completed many projects in Dubai, Sharjah, and Abu Dhabi, becoming the leading PVC fence supplier in UAE."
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
    "description": "Signage company in Dubai and Sharjah: 3D letters, acrylic, external, directory, wayfinding, restaurant and metal signs, all made in our own workshop.",
    "banner": "Signage Company in Dubai",
    "bannerAs": "h1",
    "bannerImage": "/images/hero/banner-signage.webp",
    "crumb": "Signage",
    "tags": {
      "aboutEyebrow": "p",
      "introHeading": "h2",
      "consult": "p",
      "eyebrow": "p",
      "why": "h2",
      "cta": "h2"
    },
    "introHeading": "Dubai’s Trusted Signage & Advertising Experts Since 2007",
    "solutions": {
      "eyebrow": "Signage",
      "heading": "💡 Our Signage Solutions"
    },
    "gallery": [],
    "article": [],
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
              "src": "/wp-content/uploads/elementor/thumbs/Event-Backdrop1-rusibn433y9qqfg5j74jp1fv13s81t44ibhm4gbixs.jpg",
              "alt": "Event production, stage and backdrop setup by Professional Neon, photo 1"
          },
          {
              "src": "/wp-content/uploads/elementor/thumbs/Event-Backdrop-rusibo1xasb121esdpj69j7bmhnl9i7uug53lqa4rk.jpg",
              "alt": "Event production, stage and backdrop setup by Professional Neon, photo 2"
          },
          {
              "src": "/wp-content/uploads/elementor/thumbs/Event-Backdrop7-600x380-2-rusia3nlwq5tpfopj15k3xfnzddkfnzymozyt4lr4w.jpg",
              "alt": "Event production, stage and backdrop setup by Professional Neon, photo 3"
          },
          {
              "src": "/wp-content/uploads/elementor/thumbs/Event-Backdrop17-rusibjcqcm4lfzlm55i1f2e0nkar70p75svo7ch3mo.jpg",
              "alt": "Event production, stage and backdrop setup by Professional Neon, photo 4"
          },
          {
              "src": "/wp-content/uploads/elementor/thumbs/Event-Backdrop16-rusibjcqcm4lfzlm55i1f2e0nkar70p75svo7ch3mo.jpg",
              "alt": "Event production, stage and backdrop setup by Professional Neon, photo 5"
          },
          {
              "src": "/wp-content/uploads/elementor/thumbs/Event-Backdrop15-rusibkakjg5vrlk8znwnzk5h8y64epsxhxj5omfpgg.jpg",
              "alt": "Event production, stage and backdrop setup by Professional Neon, photo 6"
          },
          {
              "src": "/wp-content/uploads/elementor/thumbs/Event-Backdrop14-rusibkakjg5vrlk8znwnzk5h8y64epsxhxj5omfpgg.jpg",
              "alt": "Event production, stage and backdrop setup by Professional Neon, photo 7"
          },
          {
              "src": "/wp-content/uploads/elementor/thumbs/Event-Backdrop11-rusibkakjg5vrlk8znwnzk5h8y64epsxhxj5omfpgg.jpg",
              "alt": "Event production, stage and backdrop setup by Professional Neon, photo 8"
          },
          {
              "src": "/wp-content/uploads/elementor/thumbs/Event-Backdrop9-rusibl8eqa7637ivu6bak1wxuc1hmewnu26n5weba8.jpg",
              "alt": "Event production, stage and backdrop setup by Professional Neon, photo 9"
          },
          {
              "src": "/wp-content/uploads/elementor/thumbs/Event-Backdrop8-rusibl8eqa7637ivu6bak1wxuc1hmewnu26n5weba8.jpg",
              "alt": "Event production, stage and backdrop setup by Professional Neon, photo 10"
          },
          {
              "src": "/wp-content/uploads/elementor/thumbs/Event-Backdrop6-rusibn433y9qqfg5j74jp1fv13s81t44ibhm4gbixs.jpg",
              "alt": "Event production, stage and backdrop setup by Professional Neon, photo 11"
          },
          {
              "src": "/wp-content/uploads/elementor/thumbs/Event-Backdrop4-rusibn433y9qqfg5j74jp1fv13s81t44ibhm4gbixs.jpg",
              "alt": "Event production, stage and backdrop setup by Professional Neon, photo 12"
          }
      ],
      "article": [
          {
              "type": "h2",
              "text": "Professional Event Production & Event Setup Services in Dubai"
          },
          {
              "type": "p",
              "text": "Make every event memorable with Professional Neon, an experienced event production company in Dubai providing creative event setup, event branding, stage production, backdrop fabrication and audiovisual solutions across the UAE."
          },
          {
              "type": "p",
              "text": "Established in 2006, we bring over 20 years of industry experience in signage, advertising, event production and branding solutions. Our team combines creative ideas, professional fabrication and technical expertise to deliver customized event setups that bring your brand to life."
          },
          {
              "type": "p",
              "text": "From corporate events and product launches to conferences, exhibitions and promotional events, we provide complete event production solutions designed to create a professional and memorable experience."
          },
          {
              "type": "p",
              "text": "Whether you need a branded event backdrop, customized stage setup, promotional display or complete event branding solution, Professional Neon is your trusted event production partner in Dubai."
          },
          {
              "type": "p",
              "text": "From creative concepts to professional production and installation, we help bring your events to life."
          },
          {
              "type": "h2",
              "text": "Leading Event Production Company in Dubai"
          },
          {
              "type": "p",
              "text": "Professional Neon is a trusted event production company in Dubai, specializing in customized event setups, stage branding, event backdrops, promotional displays and complete event production support."
          },
          {
              "type": "p",
              "text": "We understand that every event is an opportunity to showcase your brand, connect with your audience and create a lasting impression. Our team works closely with clients to understand their event objectives, branding requirements, venue specifications and production needs."
          },
          {
              "type": "p",
              "text": "As an experienced event contractor in Dubai, we focus on delivering creative, functional and visually appealing event environments that represent your business professionally."
          },
          {
              "type": "p",
              "text": "Our event production capabilities combine signage, printing, fabrication and branding expertise to provide customized solutions for corporate functions, conferences, exhibitions, product launches and promotional campaigns."
          },
          {
              "type": "h2",
              "text": "Custom Event Setup & Production Solutions"
          },
          {
              "type": "p",
              "text": "Professional Neon provides customized event setup services in Dubai, helping businesses create attractive and professionally branded event spaces."
          },
          {
              "type": "p",
              "text": "Our process begins with understanding your event concept, branding guidelines, venue dimensions and technical requirements. We then develop suitable production solutions to transform your ideas into impressive event environments."
          },
          {
              "type": "p",
              "text": "Our customized event setup solutions can include:"
          },
          {
              "type": "li",
              "text": "Corporate event setups and branded environments."
          },
          {
              "type": "li",
              "text": "Custom event backdrops and media walls."
          },
          {
              "type": "li",
              "text": "Stage branding and promotional displays."
          },
          {
              "type": "li",
              "text": "Exhibition and conference setups."
          },
          {
              "type": "li",
              "text": "Product launch event branding."
          },
          {
              "type": "li",
              "text": "Customized display structures and signage."
          },
          {
              "type": "li",
              "text": "Event graphics and large-format printing."
          },
          {
              "type": "li",
              "text": "Audio visual and lighting integration."
          },
          {
              "type": "p",
              "text": "From small corporate functions to large promotional events, we provide event production support tailored to your requirements."
          },
          {
              "type": "h2",
              "text": "Our Event Production & Setup Services"
          },
          {
              "type": "p",
              "text": "As a professional event setup company in Dubai, Professional Neon provides a range of services to support different event production and branding requirements."
          },
          {
              "type": "h3",
              "text": "Corporate Event Setup & Branding"
          },
          {
              "type": "p",
              "text": "Corporate events require professional presentation and consistent branding. We provide corporate event setup services in Dubai, helping businesses create branded environments for conferences, business meetings, award ceremonies, seminars and company functions."
          },
          {
              "type": "p",
              "text": "Our solutions include branded backdrops, stage graphics, promotional displays, media walls, signage and customized event structures."
          },
          {
              "type": "p",
              "text": "We carefully consider your brand identity, event theme and venue requirements to create a professional environment that represents your company."
          },
          {
              "type": "h3",
              "text": "Event Backdrop Design & Printing"
          },
          {
              "type": "p",
              "text": "A professionally designed event backdrop helps establish your brand presence and creates an attractive focal point for guests, speakers and visitors."
          },
          {
              "type": "p",
              "text": "Professional Neon provides custom event backdrop design and printing in Dubai, offering customized branding solutions for corporate events, conferences, product launches, exhibitions and promotional activities."
          },
          {
              "type": "p",
              "text": "Our event backdrop solutions include:"
          },
          {
              "type": "li",
              "text": "Custom event backdrop printing."
          },
          {
              "type": "li",
              "text": "Corporate event backdrops."
          },
          {
              "type": "li",
              "text": "Stage backdrop design."
          },
          {
              "type": "li",
              "text": "Conference backdrop printing."
          },
          {
              "type": "li",
              "text": "Media walls and branded photo walls."
          },
          {
              "type": "li",
              "text": "Step-and-repeat backdrops."
          },
          {
              "type": "li",
              "text": "Promotional event display graphics."
          },
          {
              "type": "li",
              "text": "Event Backdrops & Media Walls"
          },
          {
              "type": "li",
              "text": "Custom Stage & 3D Set Fabrication (stages, podiums, entrance arches)"
          },
          {
              "type": "li",
              "text": "3D Lettering, Neon & Venue Wayfinding (freestanding logos, totems, flags, floor graphics)"
          },
          {
              "type": "li",
              "text": "LED Screen Framing & Event Production (AV integration, lighting, full installation across UAE)"
          },
          {
              "type": "p",
              "text": "We use professional large-format printing and customized fabrication techniques to create visually appealing event branding displays."
          },
          {
              "type": "h3",
              "text": "Stage Design, Setup & Branding"
          },
          {
              "type": "p",
              "text": "Professional Neon provides stage setup and branding solutions in Dubai for corporate events, conferences, product launches, award ceremonies and promotional events."
          },
          {
              "type": "p",
              "text": "Our stage branding services can include customized stage backdrops, branded panels, display structures, graphics, illuminated signage and LED screen integration."
          },
          {
              "type": "p",
              "text": "We focus on creating attractive stage environments that complement the event theme and provide a professional presentation for speakers, performers and audiences."
          },
          {
              "type": "h3",
              "text": "Exhibition & Conference Event Setup"
          },
          {
              "type": "p",
              "text": "Professional Neon provides customized exhibition and conference setup solutions for businesses participating in trade shows, corporate gatherings and promotional events."
          },
          {
              "type": "p",
              "text": "Our services include branded exhibition displays, conference backdrops, promotional counters, customized booth structures and event signage."
          },
          {
              "type": "p",
              "text": "Combining exhibition fabrication and event branding expertise, we help businesses create engaging spaces that showcase their products and communicate their brand message effectively."
          },
          {
              "type": "h3",
              "text": "Audio Visual Equipment & Event Production Support"
          },
          {
              "type": "p",
              "text": "Technical presentation plays an important role in creating successful events. Professional Neon can support event requirements with audiovisual equipment rental and setup solutions according to project specifications."
          },
          {
              "type": "p",
              "text": "Our event AV solutions can include LED screens, display systems, sound equipment, lighting and other technical components required for professional event presentations."
          },
          {
              "type": "p",
              "text": "From corporate conferences and presentations to promotional events and stage productions, our team can coordinate suitable audiovisual and branding elements to support your event setup."
          },
          {
              "type": "h3",
              "text": "Event Fabrication, Installation & Project Management"
          },
          {
              "type": "p",
              "text": "Successful event production requires careful planning, accurate fabrication and professional installation."
          },
          {
              "type": "p",
              "text": "Professional Neon provides event fabrication and installation support, helping businesses manage their event branding and production requirements efficiently."
          },
          {
              "type": "p",
              "text": "Our capabilities include customized structures, branded panels, printed graphics, signage, display components and event backdrop fabrication."
          },
          {
              "type": "p",
              "text": "Depending on the project scope, our services can include production coordination, transportation, installation, on-site setup and dismantling."
          },
          {
              "type": "p",
              "text": "We pay attention to materials, finishing, branding placement and presentation to ensure every component meets the agreed project requirements."
          },
          {
              "type": "h2",
              "text": "Event Production Services Across Dubai, Sharjah & Abu Dhabi"
          },
          {
              "type": "p",
              "text": "Professional Neon provides event production, event setup, event branding and fabrication solutions across Dubai, Sharjah, Abu Dhabi and other locations throughout the UAE."
          },
          {
              "type": "p",
              "text": "Whether you are organizing a corporate conference in Dubai, a product launch in Abu Dhabi, a promotional event in Sharjah or an exhibition anywhere in the UAE, our team is ready to discuss your production and branding requirements."
          },
          {
              "type": "p",
              "text": "Our experience in signage, advertising, fabrication and customized display solutions allows us to support different industries and event types."
          },
          {
              "type": "p",
              "text": "We work to deliver practical and creative event solutions that help businesses create professional environments and strengthen their brand visibility."
          },
          {
              "type": "h2",
              "text": "Why Choose Professional Neon for Event Production in Dubai?"
          },
          {
              "type": "p",
              "text": "Choosing the right event production company is important for delivering a successful and professionally presented event."
          },
          {
              "type": "p",
              "text": "Professional Neon combines more than two decades of industry experience with creative design, manufacturing and branding expertise."
          },
          {
              "type": "li",
              "text": "20+ Years of Industry Experience: Established in 2006, providing signage, advertising, branding and event production solutions."
          },
          {
              "type": "li",
              "text": "Complete Event Solutions: From event branding and backdrop printing to fabrication and installation."
          },
          {
              "type": "li",
              "text": "Customized Event Designs: Solutions tailored to your brand identity and event requirements."
          },
          {
              "type": "li",
              "text": "Professional Fabrication: Quality manufacturing, printing and finishing capabilities."
          },
          {
              "type": "li",
              "text": "Experienced Project Support: Assistance with event production, installation and coordination."
          },
          {
              "type": "li",
              "text": "Competitive Pricing: Customized quotations based on project specifications."
          },
          {
              "type": "li",
              "text": "UAE-Wide Coverage: Serving Dubai, Sharjah, Abu Dhabi and other UAE locations."
          },
          {
              "type": "h2",
              "text": "Professional Neon – Your Trusted Event Production Partner in Dubai"
          },
          {
              "type": "p",
              "text": "Looking for a reliable event production company in Dubai for your next corporate event, conference, product launch or promotional activity?"
          },
          {
              "type": "p",
              "text": "Professional Neon provides customized event setup, event branding, backdrop printing, stage branding and fabrication solutions to help businesses create impressive event experiences."
          },
          {
              "type": "p",
              "text": "With over 20 years of industry experience since 2006, we understand the importance of quality, creativity and professional execution."
          },
          {
              "type": "p",
              "text": "Contact Professional Neon today to discuss your upcoming event and receive a customized quotation."
          },
          {
              "type": "p",
              "text": "Let's create an event experience that makes your brand stand out."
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
  }
];

export function getLandingPage(slug: string) {
  return landingPages.find((p) => p.slug === slug);
}
