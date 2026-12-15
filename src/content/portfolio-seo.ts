/**
 * Search titles, descriptions and h1s for the portfolio pages. The page text in
 * portfolio.ts is the WordPress copy (most pages share the same opening paragraph),
 * so each page gets its own wording here. Where a service page targets the same
 * keyword, the portfolio page is framed as a project gallery and links up to it.
 */
export type PortfolioSeo = {
  h1: string;
  title: string;
  description: string;
  /** Service page this gallery supports. */
  service?: { label: string; href: string };
};

const signage = { label: "Our signage services", href: "/signage/" };

export const portfolioSeo: Record<string, PortfolioSeo> = {
  "event-backdrop": {
    h1: "Event Backdrops & Stage Branding",
    title: "Event Backdrops & Stage Branding | Professional Neon",
    description:
      "Custom event backdrops, media walls and stage branding, designed, printed and built in-house by Professional Neon for events across Dubai and the UAE.",
  },
  "3d-letters": {
    h1: "3D Letter Signs",
    title: "3D Letter Signs in Dubai & Sharjah | Professional Neon",
    description:
      "Illuminated and non-lit 3D letter signs in stainless steel, aluminium and acrylic, made in our Sharjah factory and installed across Dubai and the UAE.",
    service: signage,
  },
  "acrylic-sign": {
    h1: "Acrylic Signs",
    title: "Acrylic Signs in Dubai & Sharjah | Professional Neon",
    description:
      "Acrylic signs for offices, shops and receptions: laser-cut, printed or illuminated, made in our Sharjah workshop. See recent projects and get a quote.",
    service: signage,
  },
  "external-signage": {
    h1: "External Signage Projects",
    title: "External Signage Projects in Dubai | Professional Neon",
    description:
      "Shop signs, light boxes and facade signage we have built for brands in Dubai and Sharjah. Weatherproof, made in-house and installed by our own team.",
    service: { label: "Our outdoor signage service", href: "/outdoor-signage-dubai/" },
  },
  "building-directory-sign": {
    h1: "Building & Directory Signs",
    title: "Building & Directory Signs in Dubai | Professional Neon",
    description:
      "Building name signs, floor directories and tenant boards for towers and offices in Dubai and Sharjah, designed, made and installed by Professional Neon.",
    service: signage,
  },
  "construction-sign": {
    h1: "Construction Site Signs",
    title: "Construction Site Signs in Dubai | Professional Neon",
    description:
      "Safety, project information and site signs for construction projects in Dubai and the UAE, printed on durable boards and installed by our own team.",
    service: signage,
  },
  "directional-sign": {
    h1: "Directional & Wayfinding Signs",
    title: "Wayfinding & Directional Signs | Professional Neon",
    description:
      "Wayfinding and directional signs that guide visitors through buildings, car parks and sites, made in our Sharjah factory for clients across the UAE.",
    service: signage,
  },
  "emg-caution-signs": {
    h1: "Emergency & Caution Signs",
    title: "Emergency & Caution Signs in Dubai | Professional Neon",
    description:
      "Emergency exit, fire safety and caution signs for buildings and work sites in Dubai and Sharjah, made in-house by Professional Neon and installed fast.",
    service: signage,
  },
  "traffic-car-parking-signs": {
    h1: "Traffic & Car Parking Signs",
    title: "Traffic & Car Parking Signs in Dubai | Professional Neon",
    description:
      "Traffic, road and car parking signs for malls, buildings and sites across Dubai and the UAE, made and installed by Professional Neon's own team.",
    service: signage,
  },
  "restaurant-sign": {
    h1: "Restaurant Signs",
    title: "Restaurant Signs in Dubai & Sharjah | Professional Neon",
    description:
      "Restaurant and café signs, illuminated logos and menu boards made to match your brand, built in Sharjah and installed across Dubai and the UAE.",
    service: signage,
  },
  "reception-sign": {
    h1: "Reception & Office Logo Signs",
    title: "Reception & Office Logo Signs | Professional Neon",
    description:
      "Reception logo walls and office signs in acrylic, metal and 3D letters that welcome visitors, made in our Sharjah workshop for offices across the UAE.",
    service: signage,
  },
  "metal-signs": {
    h1: "Metal Signs",
    title: "Metal Signs in Dubai & Sharjah | Professional Neon",
    description:
      "Stainless steel, brass and aluminium signs cut, finished and installed by Professional Neon for buildings, offices and shops in Dubai and Sharjah.",
    service: signage,
  },
  "3d-mockup": {
    h1: "3D Mockups for Events & Stands",
    title: "3D Mockups for Events & Stands | Professional Neon",
    description:
      "3D mockups and renders of event setups and exhibition stands, so you can see the design before we build it. Designed by Professional Neon in Sharjah.",
  },
  "fenching-hoardings": {
    h1: "Site Hoarding & Fencing Projects",
    title: "Site Hoarding & Fencing Projects | Professional Neon",
    description:
      "Branded site hoardings and construction fencing we have built across Dubai and the UAE. See our recent projects, then explore our fencing services.",
    service: { label: "Our construction fencing service", href: "/construction-fencing-dubai/" },
  },
  "pvc-fence": {
    h1: "PVC Fence Projects",
    title: "PVC Fence Projects in the UAE | Professional Neon",
    description:
      "PVC eco panel fences we have supplied and installed for homes, sites and commercial projects in the UAE. See the work, then ask us for a quote.",
    service: { label: "Our PVC fencing service", href: "/pvc-fencing-dubai/" },
  },
  "audio-visual": {
    h1: "Audio Visual for Events",
    title: "Event Audio Visual & LED Screens | Professional Neon",
    description:
      "Sound, lighting, LED screens and video equipment for events, set up by Professional Neon's crew in Dubai and Sharjah. See our recent event AV work.",
  },
  fencing: {
    h1: "Construction Fencing Projects",
    title: "Construction Fencing Projects | Professional Neon",
    description:
      "Temporary and permanent construction fencing we have installed on sites in Dubai and the UAE. See recent projects and explore our fencing services.",
    service: { label: "Our construction fencing service", href: "/construction-fencing-dubai/" },
  },
  "vehicle-branding": {
    h1: "Vehicle Branding & Wraps",
    title: "Vehicle Branding & Wraps in Dubai | Professional Neon",
    description:
      "Vehicle wraps and fleet branding for vans, cars and trucks, printed on our large format printers in Sharjah and applied by our team across the UAE.",
  },
  "exhibtion-stands-dubai": {
    h1: "Exhibition Stand Projects",
    title: "Exhibition Stand Projects in Dubai | Professional Neon",
    description:
      "Custom exhibition stands we have designed and built for shows in Dubai and Abu Dhabi. See recent projects, then explore our stand design service.",
    service: { label: "Our exhibition stand service", href: "/exhibition-stands-dubai/" },
  },
};
