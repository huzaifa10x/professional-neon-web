/**
 * Service landing pages (Exhibition Stands, Construction Fencing, Outdoor Signage,
 * PVC Fencing, Signage). Text, headings and heading levels are taken from the live
 * professionalneon.ae pages, which already rank; edit with care.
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
    "href": "/portfolio/fenching-hoardings/",
    "image": "https://professionalneon.ae/wp-content/uploads/2022/11/26FH.jpg"
  },
  {
    "title": "Events & Exhibition Booths",
    "href": "/exhibition-stands-dubai/",
    "image": "https://professionalneon.ae/wp-content/uploads/2022/11/11EE.jpg"
  },
  {
    "title": "A/V Equipment Rental & Setup",
    "href": "/portfolio/audio-visual/",
    "image": "https://professionalneon.ae/wp-content/uploads/2022/11/banner-2-768x432.jpeg"
  },
  {
    "title": "Outdoor & Indoor Advertising",
    "href": "/outdoor-signage-dubai/",
    "image": "https://professionalneon.ae/wp-content/uploads/2022/11/banner-5-768x432.jpeg"
  },
  {
    "title": "Construction Branding Solutions",
    "href": "/portfolio/construction-sign/",
    "image": "https://professionalneon.ae/wp-content/uploads/2022/11/Construction-Sign2.jpg"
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
    "title": "Exhibition Stand Manufacturers Dubai | Exhibition Stand Contractor in Dubai",
    "description": "Professional exhibition stand contractor in Dubai. Custom trade show displays, booth design & construction. Contact us for exhibition solutions.",
    "banner": "Exhibition Stand Design Company in Dubai",
    "bannerAs": "h1",
    "bannerImage": "/images/hero/slide-06.webp",
    "crumb": "Exhibition",
    "tags": {
      "aboutEyebrow": "h1",
      "introHeading": "h2",
      "consult": "h3",
      "eyebrow": "p",
      "why": "p",
      "cta": "h2"
    },
    "introHeading": "Dubai's trusted Exhibition Stand Experts Since 2007",
    "solutions": {
      "eyebrow": "Exhibition",
      "heading": "💡 Exhibition Stand Suppliers in Dubai - Our Exhibition Solutions"
    },
    "gallery": [
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Event-Backdrop1-rusibn433y9qqfg5j74jp1fv13s81t44ibhm4gbixs.jpg",
        "alt": "exhibition stand design company in dubai"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Event-Backdrop-rusibo1xasb121esdpj69j7bmhnl9i7uug53lqa4rk.jpg",
        "alt": "exhibition stand contractor dubai"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Event-Backdrop7-600x380-2-rusia3nlwq5tpfopj15k3xfnzddkfnzymozyt4lr4w.jpg",
        "alt": "exhibition stand design company in dubai"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Event-Backdrop17-rusibjcqcm4lfzlm55i1f2e0nkar70p75svo7ch3mo.jpg",
        "alt": "exhibition stand contractor in dubai"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Event-Backdrop16-rusibjcqcm4lfzlm55i1f2e0nkar70p75svo7ch3mo.jpg",
        "alt": "exhibition stand contractor dubai"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Event-Backdrop15-rusibkakjg5vrlk8znwnzk5h8y64epsxhxj5omfpgg.jpg",
        "alt": "exhibition stand suppliers in dubai"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Event-Backdrop14-rusibkakjg5vrlk8znwnzk5h8y64epsxhxj5omfpgg.jpg",
        "alt": "exhibition stand manufacturers dubai"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Event-Backdrop11-rusibkakjg5vrlk8znwnzk5h8y64epsxhxj5omfpgg.jpg",
        "alt": "exhibition stand design company in dubai"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Event-Backdrop9-rusibl8eqa7637ivu6bak1wxuc1hmewnu26n5weba8.jpg",
        "alt": "exhibition stand contractor in dubai"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Event-Backdrop8-rusibl8eqa7637ivu6bak1wxuc1hmewnu26n5weba8.jpg",
        "alt": "exhibition stand contractor dubai"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Event-Backdrop6-rusibn433y9qqfg5j74jp1fv13s81t44ibhm4gbixs.jpg",
        "alt": "exhibition stand suppliers in dubai"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Event-Backdrop4-rusibn433y9qqfg5j74jp1fv13s81t44ibhm4gbixs.jpg",
        "alt": "exhibition stand manufacturers dubai"
      }
    ],
    "article": [
      {
        "type": "h2",
        "text": "Leading Exhibition Stand Contractor in Dubai"
      },
      {
        "type": "p",
        "text": "Professional Neon is your trusted exhibition stand design company in Dubai that creates an impact through strong design and perfect execution for companies. We have been assisting brands in showcasing their company at trade shows and exhibitions by designing booths that strike creative design, functionality and longevity for the booth."
      },
      {
        "type": "p",
        "text": "During the design and construction of the stands our team engages with our clients. We build a stand that serves the purpose to draw attention. They express the core value of your brand. Our exhibition stand contractor Dubai remains a valued partner to companies looking to ensure meaningful presence at any exhibit or configuration."
      },
      {
        "type": "h2",
        "text": "Custom Exhibition Stand Design & Build"
      },
      {
        "type": "p",
        "text": "We are an experienced exhibition stand design company in Dubai. Professional Neon specializes in developing tailor-made solutions for every client. The process begins with a detailed consultation to understand your brand objectives, target audience, and event requirements. Our designers then translate your vision into practical 3D concepts. They ensure that every element works cohesively to deliver maximum impact."
      },
      {
        "type": "p",
        "text": "When it comes to materials, Our exhibition stand design company in Dubai uses only high-quality and durable parts. Our designs withstand the demands of frequent transport, setup, and challenging weather conditions. From lightweight aluminum frames to premium panels and finishes, every detail is chosen to balance strength and aesthetics. Whether you require a modular solution for multiple events or a one-time custom build, we are the best choice."
      },
      {
        "type": "p",
        "text": "Professional Neon also adds branding elements such as large-format prints, lighting effects, and AV technology to enhance visibility. As one of the leading exhibition stand suppliers in Dubai, our priority is to ensure your booth looks outstanding and also functions easily during busy trade show hours."
      },
      {
        "type": "p",
        "text": "As per our clients our work has always exceeded their expectations. Our design team understood exactly what they needed. We delivered a stand that was creative and practical, helping them to attract a large number of visitors."
      },
      {
        "type": "h2",
        "text": "Our Exhibition Services"
      },
      {
        "type": "p",
        "text": "As your exhibition stand contractor in Dubai, we provide complete exhibition services that consider all stages of the project. Our services include manufacturing, installation, and project management services altogether to provide assurance to the customers and a wonderful result."
      },
      {
        "type": "h3",
        "text": "Trade Show Display Solutions"
      },
      {
        "type": "p",
        "text": "Attending trade shows is a competitive environment, so it is essential to work with exhibition stand suppliers in Dubai that understand the way things work. Professional Neon creates display solutions that capture the uniqueness of your brand, whether it be a modern product-centric booth or a sensory experiential stand. Available throughout our business are materials engineered for optimal durability and resistance to weather, which promote your space to remain intact and aesthetically neutral even under heavy foot traffic."
      },
      {
        "type": "p",
        "text": "The timeline for trade show display delivery is purposely organized in alignment with event schedules. We ensure our elements are not only designed, but signed off well in advance, while production and installation adhere to designated timelines. This way we allow our clients to concentrate on their participation and have zero last minute stress."
      },
      {
        "type": "h3",
        "text": "Exhibition Stand Manufacturing"
      },
      {
        "type": "p",
        "text": "Among exhibition stand manufacturers Dubai, Professional Neon is exceptional in its dedication to quality. Our modern workshop is equipped to perform CNC routing, laser cutting, large-format printing, and much more through which we are able to build highly customized stands. Each phase of the manufacturing process is supervised for precision."
      },
      {
        "type": "p",
        "text": "We are mindful that participating in an exhibition is a substantial investment, so our pricing is both transparent and tailored. While each project is priced according to its size, complexity of design, materials, etc., we ensure our rates are competitive while not sacrificing quality. Clients can get tailored fee quotes from us via our [contact page](/contact-us/)."
      },
      {
        "type": "h3",
        "text": "Installation & Project Management"
      },
      {
        "type": "p",
        "text": "Creating an exhibition stand involves more than a great design. It requires proper installation and management of the project. Professional Neon provides you with a complete service which can transport, set up, pack the stand down  with great care. Our experienced exhibition stand manufacturers Dubai team on-site keeps a close eye on every little detail. So you can relax and not worry about delays or teething problems."
      },
      {
        "type": "p",
        "text": "Clients across Dubai, Abu Dhabi and Sharjah appreciate our capability to manage all their projects in a seamless manner. Complete services see clients saving time and cost while ensuring their stands are impressionable. Our superior commitment to customer service allows us to now be recognized as one of the top exhibition stand contractors in Dubai. Our portfolio includes a wide variety of projects across retail, hospitality and real estate. Details from previous customer comments on our web page reflect professionalism, and creativity to every project."
      },
      {
        "type": "p",
        "text": "Professional Neon is pleased to offer services to customers throughout Dubai, Abu Dhabi, Sharjah, and the UAE. Our service areas highlight our commitment to everyone in our area and our ability to adjust to the requirements of different markets and industries. Whether you are preparing for an international trade fair in Dubai or a corporate exhibition in Abu Dhabi, our team makes sure you’re given specialized assistance to keep you in line with your objectives."
      },
      {
        "type": "p",
        "text": "As your full-service exhibition stand contractor Dubai businesses can depend on, we continue to be committed to producing forward-thinking designs that support your brand, last a long time, and leave a lasting impression. If you are interested in learning more about our comprehensive external signage services, we would be happy to help. Don’t hesitate to get in touch with our team by visiting our contact page. They will sit and would like to discuss the details of your upcoming project. We look forward to hearing from you and providing you with excellent exhibition stands that offer a clear picture of what your company and service is about."
      }
    ],
    "specialize": "Exhibition Stand Design Company in Dubai",
    "why": "💪 Why Choose Professional Neon Advertising for Your Exhibition Stand?"
  },
  {
    "slug": "construction-fencing-dubai",
    "path": "/construction-fencing-dubai/",
    "title": "Construction Fencing in Dubai | Temporary Fencing Construction Site",
    "description": "Professional construction fencing in Dubai. Secure temporary fencing for construction sites across UAE. Fast installation & competitive rates.",
    "banner": "Construction Fencing in Dubai",
    "bannerAs": "h1",
    "bannerImage": "/images/hero/slide-12.webp",
    "crumb": "Construction Fencing",
    "tags": {
      "aboutEyebrow": "h1",
      "introHeading": "h2",
      "consult": "h3",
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
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Emg-Caution5-600x380-1-3-rusi9bgg7p3814to3oyr14ju5t8k0qw0itfeetrkbk.jpg",
        "alt": "temporary construction fencing"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Restuarant-Sign13-600x380-3-1-rusi7vrbrt4gakwrhkm9pzlhhmbd9e6rzpjp0lw7ts.jpg",
        "alt": "construction fencing in dubai"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Building-Dirctory14-600x380-4-rusi9om6vdl8joajyunj018ah7fp0ic98mk74p81wg.jpg",
        "alt": "construction fencing in dubai"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Traffic-Parking2-1-rusi906dxons5ta1xk3877eb16s5gdn8h9lkni8ae8.jpg",
        "alt": "temporary fencing construction site"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Vehicle-Branding10-600x380-1-3-rusi9aim0v1xpiv196k4gmsdkfd6t1sa6orwxjsyhs.jpg",
        "alt": "temporary construction fence"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Acrylic-Sign13-600x380-1-2-rusi83a1aheqvglu9nva9xp68paayz0moqrkutl2g0.jpg",
        "alt": "temporary construction fencing"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Building-Dirctory6-1-rusi9yyeyjze3dvjah4f9gmd0g0qd6hay1qjeqsq00.jpg",
        "alt": "construction fencing in dubai"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Construction-Sign1-rusia8csuwc9bhhvrl6oye8yyaqei5imbc9e7ies9s.jpg",
        "alt": "construction fencing in dubai"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Construction-Sign2-600x380-1-2-rusi9nocojjy82bx4c8wfjgtvtkbst8iwhwpnf9g2o.jpg",
        "alt": "temporary fencing construction site"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Construction-Sign3-1-rusia8csuwc9bhhvrl6oye8yyaqei5imbc9e7ies9s.jpg",
        "alt": "temporary construction fence"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Construction-Sign5-600x380-1-rusia2prpw4jdtq2oiqxjfo7dzi77yw8akchbun5b4.jpg",
        "alt": "temporary construction fencing"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Construction-Sign7-rusia7eyo2ayzvj8x2s2dwhicwv1agevz7lwq8g6g0.jpg",
        "alt": "construction fencing in dubai"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Construction-Sign8-rusia6h4h89oo9km2kdfteq1rizo2rb5n2yf8yhkm8.jpg",
        "alt": "temporary fencing construction site"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/Directional-Sign18-1-2-pxel8aqkjg1nt16ebim6nrg9u1wmi88oag6zj099k0.jpg",
        "alt": "temporary construction fence"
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
    "title": "Outdoor Signage Companies in Dubai | External Signs - Professional",
    "description": "Top outdoor signage company in Dubai specializing in external signs, LED displays & building signage. Premium quality & professional installation.",
    "banner": "Outdoor Signage Companies in Dubai",
    "bannerAs": "h1",
    "bannerImage": "/images/hero/slide-10.webp",
    "crumb": "Outdoor Signage",
    "tags": {
      "aboutEyebrow": "h1",
      "introHeading": "h2",
      "consult": "h3",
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
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/banner-1-q1yi10olucy7jilwsi0gdm4t71s3xmjc6zw6pw2q3k.jpeg",
        "alt": "outdoor signage companies in dubai"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/About-Us-banner-1-scaled-rc6no57cdb67x52pdt73nhn77bpwte4j25d8bbm3z4.jpg",
        "alt": "outdoor signage companies in dubai"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/banner-2-q1yi12ka810s6qj6hitpilnqdtiud0qsv975ofzxr4.jpeg",
        "alt": "outdoor signage companies in dubai"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/banner-8-q1yi1cwib7exqg45t5als11sx23vpovukodhyhkluo.jpeg",
        "alt": "outdoor signage companies in dubai"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/banner-q1yi1wn4aq5yi9bhlvtrqe2he5el7c27ne2p1arc80.jpeg",
        "alt": "outdoor signage companies in dubai"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/banner-18-q1yi1ttlq823jffl2clw0ws3lzshk8r0n048lgviqo.jpeg",
        "alt": "outdoor signage companies in dubai"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/banner-11-q1yi1jhdn1nxzpulqq4zrhe12r7g7klyxkxwbfaun4.jpeg",
        "alt": "outdoor signage companies in dubai"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/banner-3-q1yi14fylp3ctygg6jmynl6nkl9ksey9jii4mzx5eo.jpeg",
        "alt": "outdoor signage companies in dubai"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/banner-5-rushw7lgwv5a4vv2n1019fmfyduaoourdxxnhx7734.jpeg",
        "alt": "outdoor signage companies in dubai"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/banner-4-rushw8jb3p6kghtphjentxdwjrpnwdyhq2l4z75sww.jpeg",
        "alt": "outdoor signage companies in dubai"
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
    "title": "PVC Fence Supplier in Dubai | PVC Fence Dubai | PVC Fence Supplier in UAE",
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
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/PVC-Fencing-2-rushuo4zpn1d3w3mmv11obm8wnfn2jqlibg06lhfa8.jpeg",
        "alt": "pvc fence dubai"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/PVC-Fencing-3-rushun75it02sa4zscmf3tusb9k9uumv66sipbitgg.jpeg",
        "alt": "pvc fence supplier in uae"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/PVC-Fencing-1-rushup2twh2nfi29hdfo8tdpi1b0a8ubug3hnvg140.jpeg",
        "alt": "pvc fence supplier in Dubai"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/PVC-Fencing-7-rushukdmyaw7tg938tejeckej3y67rbo5su29hmzz4.jpeg",
        "alt": "pvc fence dubai"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/PVC-Fencing-6-rcgva2gud7f0i228k8wqxyebsje55bvx7zoquhjjxc.jpeg",
        "alt": "pvc fence supplier Abu Dhabi"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/PVC-Fencing-8-rushujfsrguxhuageazwtusxxq2t027xto6ks7oe5c.jpeg",
        "alt": "pvc fence supplier in uae"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/PVC-Fencing-9-rushuihykmtn68btjsla9d1hcc7fsd47hjj3axpsbk.jpeg",
        "alt": "pvc fence supplier in Dubai"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/PVC-Fencing-10-rushuhk4dsscumd6pa6nova0qyc2ko0h5evltnr6hs.jpeg",
        "alt": "Dubai construction fencing"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/PVC-Fencing-11-rushugma6yr2j0ejurs14dik5kgpcywqta84cdsko0.jpeg",
        "alt": "pvc fence supplier Abu Dhabi"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/PVC-Fencing-5-rushulbh54xi527q3bt5yubv4htjfgfehxhjqrllsw.jpeg",
        "alt": "Dubai construction fencing"
      },
      {
        "src": "https://professionalneon.ae/wp-content/uploads/elementor/thumbs/PVC-Fencing-4-rushum9bbyysgo6cxu7sjc3bpvown5j4u25181k7mo.jpeg",
        "alt": "pvc fence supplier in Dubai"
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
    "title": "Signage - Professional Neon",
    "description": "Signage company in Dubai and Sharjah: 3D letters, acrylic, external, building and directory, directional, caution, parking, restaurant, reception and metal signs, made in our own workshop.",
    "banner": "Signage",
    "bannerAs": "h2",
    "bannerImage": "/images/hero/slide-04.webp",
    "crumb": "Signage",
    "tags": {
      "aboutEyebrow": "h1",
      "introHeading": "h2",
      "consult": "h3",
      "eyebrow": "h5",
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
        "image": "https://professionalneon.ae/wp-content/uploads/2025/10/signboard-15-768x576.jpeg"
      },
      {
        "title": "Acrylic Signs",
        "href": "/portfolio/acrylic-sign/",
        "image": "https://professionalneon.ae/wp-content/uploads/2025/10/indoor-sticker-4-768x576.jpeg"
      },
      {
        "title": "External Signage",
        "href": "/portfolio/external-signage/",
        "image": "https://professionalneon.ae/wp-content/uploads/2025/10/damac-sign-3-768x810.jpg"
      },
      {
        "title": "Building & Directory Signs",
        "href": "/portfolio/building-directory-sign/",
        "image": "https://professionalneon.ae/wp-content/uploads/2022/11/Building-Dirctory4.jpg"
      },
      {
        "title": "Construction Sign",
        "href": "/portfolio/construction-sign/",
        "image": "https://professionalneon.ae/wp-content/uploads/2022/11/Construction-Sign2.jpg"
      },
      {
        "title": "Directional Sign",
        "href": "/portfolio/directional-sign/",
        "image": "https://professionalneon.ae/wp-content/uploads/2025/10/direction-sign-4.jpg"
      },
      {
        "title": "EMG & Caution Sign",
        "href": "/portfolio/emg-caution-signs/",
        "image": "https://professionalneon.ae/wp-content/uploads/2022/11/Emg-Caution9.jpg"
      },
      {
        "title": "Traffic & Car Parking Sign",
        "href": "/portfolio/traffic-car-parking-signs/",
        "image": "https://professionalneon.ae/wp-content/uploads/2025/10/traffic-sign.jpeg"
      },
      {
        "title": "Restaurant Sign",
        "href": "/portfolio/restaurant-sign/",
        "image": "https://professionalneon.ae/wp-content/uploads/2025/10/siganage-21-768x576.jpeg"
      },
      {
        "title": "Reception Sign",
        "href": "/portfolio/reception-sign/",
        "image": "https://professionalneon.ae/wp-content/uploads/2025/10/signage-6.jpeg"
      },
      {
        "title": "Metal Sign",
        "href": "/portfolio/metal-signs/",
        "image": "https://professionalneon.ae/wp-content/uploads/2022/11/Metal-Sign9.jpg"
      }
    ]
  }
];

export function getLandingPage(slug: string) {
  return landingPages.find((p) => p.slug === slug);
}
