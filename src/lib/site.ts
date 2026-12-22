// Single source of truth for all copy and data.
// Facts marked TODO(client) are placeholders: replace them with the client's real details before launch.

export const site = {
  name: "Global Pipeline",
  legalName: "Global Pipeline Line Technical Support FZE LLC",
  url: "https://www.globalpipeline.example", // TODO(client): live domain
  tagline: "Oil and gas consultancy, equipment and chemicals trading",
  description:
    "Global Pipeline Line Technical Support FZE LLC provides oil and gas facilities consultancy, project management, and trading of oilfield equipment, spare parts, oilfield chemicals and water treatment chemicals.",
  email: "info@gpts-ae.com",
  salesEmail: "sales@gpts-ae.com", // quotations and trading enquiries
  phone: "+971 00 000 0000", // TODO(client)
  phoneHref: "tel:+971000000000", // TODO(client)
  whatsapp: "971000000000", // TODO(client): digits only, used for wa.me links
  address: "Free Zone, United Arab Emirates", // TODO(client): street and free zone
  mapQuery: "United Arab Emirates", // TODO(client): exact address or Google Maps place name
  hours: "Monday to Friday, 9:00 to 18:00 (GST)", // TODO(client)
  licence: { authority: "Free zone authority (TODO)", number: "TODO", form: "Free Zone Establishment with Limited Liability (FZE LLC)" },
  profilePdf: "/company-profile.pdf", // TODO(client): drop the real PDF into /public
  socials: [
    { label: "LinkedIn", href: "#" }, // TODO(client)
    { label: "Facebook", href: "#" },
    { label: "Instagram", href: "#" },
  ],
};

export const nav = [
  { label: "About", href: "/about" },
  { label: "Services", href: "/services", mega: true },
  { label: "Industries", href: "/industries" },
  { label: "Products", href: "/products" },
  { label: "Projects", href: "/projects" },
  { label: "Contact", href: "/contact" },
];

export const photos = {
  platform: { src: "/img/photo-f5621984.jpg", alt: "Offshore production platform at sea with supply vessels alongside" },
  risers: { src: "/img/photo-f151709190.jpg", alt: "Steel risers dropping from a platform deck into clear blue water" },
  pipeline: { src: "/img/photo-f156088320-960.jpg", alt: "Coated steel pipe sections laid end to end along a cleared route" },
  refinery: { src: "/img/photo-f151416137.jpg", alt: "Process columns and storage tanks at a coastal oil facility" },
  port: { src: "/img/photo-f202328617-960.jpg", alt: "Ship-to-shore container cranes along a deep-water quay" },
  valve: { src: "/img/photo-f195963587.jpg", alt: "Brass ball valve with a red handle on a steel pipe beside a pressure gauge" },
  pumpjack: { src: "/img/photo-f22658974-960.jpg", alt: "Oilfield pumpjack at a fenced well site" },
  ship: { src: "/img/photo-f100100301.jpg", alt: "Container ship loaded with cargo at sea" },
};

export type PhotoKey = keyof typeof photos;

export type Service = {
  slug: string;
  no: string;
  name: string;
  short: string;
  intro: string;
  photo: PhotoKey;
  group: "Consultancy" | "Trading";
  scope: string[];
  forWho: string;
};

// The eight registered business activities from the scope of work.
export const services: Service[] = [
  {
    slug: "oil-gas-facilities-consultancy",
    no: "01",
    name: "Oil and Gas Facilities Consultancy",
    short: "Technical advice for upstream, midstream and downstream facilities.",
    intro:
      "Our engineers review facility design, operations and maintenance practice for operators and contractors, and give clear recommendations you can act on.",
    photo: "refinery",
    group: "Consultancy",
    scope: [
      "Facility condition and integrity assessments",
      "Pipeline and station technical reviews",
      "Operations and maintenance procedures",
      "HSE and regulatory compliance support",
      "Technical due diligence for acquisitions",
    ],
    forWho: "Operators, EPC contractors and investors in oil and gas assets",
  },
  {
    slug: "oilfield-equipment-spare-parts",
    no: "02",
    name: "Oilfield & Natural Gas Equipment and Spare Parts Trading",
    short: "Valves, fittings, pumps and spares sourced to your specification.",
    intro:
      "We source and supply equipment and spare parts for oilfield and natural gas operations, matched to your datasheets and delivered with full documentation.",
    photo: "valve",
    group: "Trading",
    scope: [
      "Valves, flanges, fittings and gaskets",
      "Pumps, compressors and their spare parts",
      "Wellhead and pipeline components",
      "Instrumentation and pressure gauges",
      "Mill test certificates and traceability",
    ],
    forWho: "Maintenance teams, procurement departments and contractors",
  },
  {
    slug: "oilfield-chemicals-trading",
    no: "03",
    name: "Oilfield Chemicals Trading",
    short: "Production, drilling and pipeline chemicals in bulk and drums.",
    intro:
      "We supply chemicals for drilling, production and pipeline operations, with safety data sheets and handling guidance for every product.",
    photo: "pumpjack",
    group: "Trading",
    scope: [
      "Corrosion and scale inhibitors",
      "Demulsifiers and defoamers",
      "Drilling fluid additives",
      "Biocides and H2S scavengers",
      "Flow improvers and pour-point depressants",
    ],
    forWho: "Production operators, drilling contractors and pipeline owners",
  },
  {
    slug: "project-management-consultancy",
    no: "04",
    name: "Project Management Consultancy",
    short: "Planning, cost control and site supervision from kick-off to handover.",
    intro:
      "We plan and run projects for owners and contractors: schedules, budgets, vendors and site work, reported in one place so decisions are fast.",
    photo: "pipeline",
    group: "Consultancy",
    scope: [
      "Project planning and scheduling",
      "Cost estimation and budget control",
      "Vendor and subcontractor management",
      "Site supervision and quality control",
      "Commissioning and handover support",
    ],
    forWho: "Project owners, EPC contractors and asset managers",
  },
  {
    slug: "water-treatment-chemicals",
    no: "05",
    name: "Water Treatment & Purification Chemicals Trading",
    short: "Chemicals for process water, cooling systems and purification.",
    intro:
      "We trade water treatment and purification chemicals for industrial plants, cooling systems and desalination, with dosing advice on request.",
    photo: "risers",
    group: "Trading",
    scope: [
      "Coagulants and flocculants",
      "Antiscalants for RO and desalination",
      "Cooling water and boiler treatment",
      "Disinfectants and pH adjusters",
      "Membrane cleaning chemicals",
    ],
    forWho: "Industrial plants, utilities and facility managers",
  },
  {
    slug: "general-trading-wholesalers",
    no: "06",
    name: "General Trading Wholesalers",
    short: "Industrial and commercial goods supplied in wholesale quantities.",
    intro:
      "Beyond oil and gas, we supply general industrial and commercial goods at wholesale volumes, sourced from vetted manufacturers.",
    photo: "port",
    group: "Trading",
    scope: [
      "Industrial consumables and tools",
      "Safety equipment and PPE",
      "Building and maintenance materials",
      "Packaging and handling supplies",
      "Consolidated orders across categories",
    ],
    forWho: "Distributors, contractors and industrial buyers",
  },
  {
    slug: "goods-wholesalers",
    no: "07",
    name: "Goods Wholesalers",
    short: "Bulk supply of goods for resellers and businesses.",
    intro:
      "We buy and sell goods in bulk for resellers and business customers, handling sourcing, quality checks and delivery scheduling.",
    photo: "platform",
    group: "Trading",
    scope: [
      "Bulk purchasing for resellers",
      "Supplier sourcing and price negotiation",
      "Pre-shipment quality inspection",
      "Scheduled and repeat deliveries",
      "Flexible order quantities",
    ],
    forWho: "Resellers, retailers and business buyers",
  },
  {
    slug: "general-trading-import-export",
    no: "08",
    name: "General Trading Import & Export",
    short: "Cross-border sourcing, shipping and customs documentation.",
    intro:
      "We move goods in and out of the UAE: sourcing abroad, arranging freight and preparing the documents customs needs.",
    photo: "ship",
    group: "Trading",
    scope: [
      "International supplier sourcing",
      "Sea, air and land freight arrangement",
      "Customs documentation and clearance",
      "Certificates of origin and conformity",
      "Re-export from the UAE",
    ],
    forWho: "Importers, exporters and project procurement teams",
  },
];

export const industries = [
  {
    name: "Oil & Gas",
    text: "Consultancy, equipment, spare parts and chemicals for upstream fields, pipelines and processing facilities.",
    photo: "platform" as PhotoKey,
  },
  {
    name: "Energy",
    text: "Technical support and supply for power, utilities and energy infrastructure projects.",
    photo: "refinery" as PhotoKey,
  },
  {
    name: "Water Treatment",
    text: "Purification and treatment chemicals for process water, cooling systems and desalination.",
    photo: "risers" as PhotoKey,
  },
  {
    name: "Industrial Chemicals",
    text: "Oilfield and industrial chemicals supplied with safety data sheets and handling guidance.",
    photo: "pumpjack" as PhotoKey,
  },
  {
    name: "Trading",
    text: "General goods, wholesale supply and import and export through the UAE.",
    photo: "ship" as PhotoKey,
  },
];

export const productCategories = [
  {
    name: "Oilfield equipment and spare parts",
    items: ["Gate, ball and check valves", "Flanges and fittings", "Pumps and compressor spares", "Wellhead components", "Gauges and instruments"],
    service: "oilfield-equipment-spare-parts",
  },
  {
    name: "Oilfield and natural gas chemicals",
    items: ["Corrosion inhibitors", "Scale inhibitors", "Demulsifiers", "Drilling additives", "H2S scavengers"],
    service: "oilfield-chemicals-trading",
  },
  {
    name: "Water treatment and purification chemicals",
    items: ["Coagulants and flocculants", "RO antiscalants", "Boiler and cooling treatment", "Disinfectants", "pH adjusters"],
    service: "water-treatment-chemicals",
  },
  {
    name: "General industrial trading products",
    items: ["Industrial consumables", "Safety equipment and PPE", "Tools and hardware", "Maintenance materials", "Packaging supplies"],
    service: "general-trading-wholesalers",
  },
  {
    name: "Import and export solutions",
    items: ["Supplier sourcing", "Freight arrangement", "Customs documentation", "Certificates of origin", "Re-export"],
    service: "general-trading-import-export",
  },
];

export const highlights = [
  { value: 8, suffix: "", label: "Registered business activities" },
  { value: 5, suffix: "", label: "Industries served" },
  { value: 5, suffix: "", label: "Product categories" },
  { value: 1, suffix: "", label: "Point of contact for every enquiry" },
];

export function waLink(text = "Hello, I would like to make an enquiry.") {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
}

/* ------------------------------------------------------------------
 * PAGES SHOWN TO THE CLIENT
 * Uncomment one line at a time to publish that page.
 * A page that is commented out redirects to the home page, drops out of the
 * menu and sitemap, and links pointing to it turn into plain text.
 * ------------------------------------------------------------------ */
export const livePages: string[] = [
  "/",
  // "/about",
  // "/services", // also turns on the 8 service detail pages
  // "/industries",
  // "/products",
  // "/projects",
  // "/contact",
];

/** True when the page an href points to is published. */
export function isLive(href: string) {
  if (/^(https?:|mailto:|tel:)/.test(href)) return true;
  const path = href.split(/[?#]/)[0] || "/";
  if (path === "/") return true;
  const base = "/" + path.split("/")[1];
  return livePages.includes(base);
}
