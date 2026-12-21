export type SocialPlatform = "linkedin" | "x" | "facebook" | "instagram" | "youtube";

export interface NavItem {
  label: string;
  href: string;
}

export interface ProductCategory {
  id: string;
  name: string;
  summary: string;
  details: string[];
  imageKey:
    | "machinery"
    | "fabrication"
    | "automation"
    | "warehouse"
    | "safety"
    | "precision";
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon: "wrench" | "cog" | "shield" | "truck" | "layers" | "clipboard";
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

export interface ValueItem {
  title: string;
  description: string;
  icon: "shield" | "target" | "handshake" | "gauge";
}

export interface SocialLink {
  platform: SocialPlatform;
  label: string;
  url: string;
}

/** Returns true when a factual field is still marked TODO: and should be hidden in links/UI. */
export function isTodo(value: string): boolean {
  return value.trim().toUpperCase().startsWith("TODO:");
}

function getSafeSiteUrl(): string {
  const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (!raw) return "http://localhost:3000";
  try {
    const parsed = new URL(raw);
    return parsed.origin;
  } catch {
    return "http://localhost:3000";
  }
}

export const siteConfig = {
  name: "Orange Industries",
  owner: "David Smith",
  siteUrl: getSafeSiteUrl(),
  /** TODO: Replace with the live Google Form URL once provided. */
  googleFormUrl: "TODO: Add Google Form URL",
  tagline:
    "Industrial equipment, precision fabrication, and dependable operational support led by David Smith.",
  shortDescription:
    "Orange Industries partners with industrial teams to supply dependable equipment, fabrication, and engineering support.",
  foundedYear: "TODO: Add founding year",

  /** Navbar links — intentionally NO "Home" link (the logo links to /). */
  navLinks: [
    { label: "About", href: "/about" },
    { label: "Projects", href: "/projects" },
    { label: "Services", href: "/services" },
    { label: "Contact", href: "/contact" },
  ] satisfies NavItem[],

  /** Contact fields — links whose values start with TODO: are hidden automatically. */
  contact: {
    address: "TODO: Add physical street address",
    phone: "TODO: Add phone number",
    email: "TODO: Add public contact email",
    hours: "TODO: Add business hours",
    mapEmbedUrl: "TODO: Add Google Maps embed URL once address is confirmed",
  },

  /** Social links — icons whose url starts with TODO: are hidden automatically. */
  socials: [
    {
      platform: "linkedin",
      label: "LinkedIn",
      url: "TODO: Add LinkedIn URL",
    },
    {
      platform: "x",
      label: "X",
      url: "TODO: Add X URL",
    },
    {
      platform: "facebook",
      label: "Facebook",
      url: "TODO: Add Facebook URL",
    },
    {
      platform: "instagram",
      label: "Instagram",
      url: "TODO: Add Instagram URL",
    },
    {
      platform: "youtube",
      label: "YouTube",
      url: "TODO: Add YouTube URL",
    },
  ] satisfies SocialLink[],

  home: {
    eyebrow: "Industrial Supply & Engineering",
    heroTitle: "Built for demanding industrial work.",
    heroSubtitle:
      "Orange Industries delivers practical equipment sourcing, metal fabrication, and operational support tailored to keep your facility moving reliably.",
    introEyebrow: "About Orange Industries",
    introTitle: "Focused on quality, safety, and straightforward execution.",
    introBody:
      "Led by David Smith, Orange Industries supports commercial and industrial operations with dependable projects and responsive service. Every enquiry goes straight to our team so you get clear answers without unnecessary layers.",
    globeEyebrow: "Project Showcase",
    globeTitle: "Explore our featured properties and focus areas.",
    globeSubtitle:
      "Drag horizontally to spin the globe or click any image to browse our 3D project flipbook.",
    servicesEyebrow: "Core Services",
    servicesTitle: "Practical support from specification to delivery.",
    ctaTitle: "Have a project or requirement in mind?",
    ctaBody:
      "Tell us what your operation needs and our team will follow up with clear next steps.",
  },

  about: {
    eyebrow: "About Us",
    title: "Straightforward industrial supply and service.",
    lead: "Orange Industries exists to make industrial sourcing, fabrication, and operational support clear, reliable, and accountable.",
    storyTitle: "Our story",
    storyParagraphs: [
      "Orange Industries is led by owner David Smith with a simple commitment: focus on durable industrial solutions and communicate plainly from first enquiry to final delivery.",
      "TODO: Add verified company history, founding year, and facility milestones once confirmed by David Smith.",
    ],
    missionTitle: "Our mission",
    missionBody:
      "To deliver dependable projects and responsive technical support that help teams work safely, reduce downtime, and achieve consistent results.",
    values: [
      {
        title: "Safety first",
        description:
          "Every recommendation considers workplace safety, durability, and reliable day-to-day handling.",
        icon: "shield",
      },
      {
        title: "Clear execution",
        description:
          "Direct communication, realistic schedules, and transparent scopes on every enquiry.",
        icon: "target",
      },
      {
        title: "Long-term accountability",
        description:
          "We stand behind the projects and services we coordinate and stay available after delivery.",
        icon: "handshake",
      },
      {
        title: "Consistent standards",
        description:
          "Practical attention to fit, finish, and operational performance without inflated claims.",
        icon: "gauge",
      },
    ] satisfies ValueItem[],
    ownerMessage: {
      heading: "A message from David Smith",
      role: "Owner, Orange Industries",
      paragraphs: [
        "When you reach out to Orange Industries, you should expect an honest answer and a practical path forward. Industrial operations depend on equipment and partners that do their job without guesswork.",
        "Whether you are sourcing a specific category, planning a fabrication scope, or exploring ongoing support, send us a message and we will review your requirements directly.",
      ],
      signature: "— David Smith",
    },
  },

  /** TODO: Confirm final project categories and details with David Smith. */
  projects: [
    {
      id: "industrial-machinery",
      name: "Industrial Machinery",
      summary:
        "Heavy-duty plant machinery and production equipment selected for reliable continuous operation.",
      details: [
        "Production & assembly equipment",
        "Auxiliary plant machinery",
        "Replacement components & spares",
      ],
      imageKey: "machinery",
    },
    {
      id: "metal-fabrication",
      name: "Metal Fabrication & Welding",
      summary:
        "Structural steelwork, custom brackets, frames, and welded assemblies built to specification.",
      details: [
        "Structural & frame assemblies",
        "Custom sheet & plate work",
        "Finishing & protective coatings",
      ],
      imageKey: "fabrication",
    },
    {
      id: "automation-controls",
      name: "Automation & Controls",
      summary:
        "Industrial control hardware, sensor integration, and automated cell components for modern floors.",
      details: [
        "Control panels & wiring hardware",
        "Sensors, actuators & motion parts",
        "Line monitoring essentials",
      ],
      imageKey: "automation",
    },
    {
      id: "material-handling",
      name: "Warehouse & Material Handling",
      summary:
        "Racking, conveyors, storage systems, and floor-movement equipment for organized facilities.",
      details: [
        "Pallet racking & industrial shelving",
        "Carts, lifts & transfer equipment",
        "Dock & staging accessories",
      ],
      imageKey: "warehouse",
    },
    {
      id: "precision-components",
      name: "Precision Components & Tooling",
      summary:
        "Machined parts, fixtures, fasteners, and shop tooling engineered for repeatable tolerances.",
      details: [
        "Custom machined components",
        "Jigs, fixtures & tooling",
        "Industrial fasteners & hardware",
      ],
      imageKey: "precision",
    },
    {
      id: "workplace-safety",
      name: "Safety & Site Equipment",
      summary:
        "Protective gear, guarding, and facility safety essentials designed for active industrial floors.",
      details: [
        "Personal protective equipment (PPE)",
        "Machine guarding & barriers",
        "Site signage & lockout gear",
      ],
      imageKey: "safety",
    },
  ] satisfies ProductCategory[],

  /** TODO: Confirm final services and process steps with David Smith. */
  services: [
    {
      id: "equipment-sourcing",
      title: "Equipment Sourcing & Supply",
      description:
        "Match your technical and budget requirements to dependable industrial equipment without vendor sprawl.",
      icon: "cog",
    },
    {
      id: "custom-fabrication",
      title: "Custom Fabrication Support",
      description:
        "Coordinate welded assemblies, structural components, and machined parts built around your drawings.",
      icon: "wrench",
    },
    {
      id: "preventive-maintenance",
      title: "Maintenance & Spare Parts",
      description:
        "Keep critical lines running with practical maintenance planning and timely replacement parts.",
      icon: "shield",
    },
    {
      id: "warehouse-layout",
      title: "Facility & Storage Planning",
      description:
        "Organize storage zones, material flow, and staging areas for safer, cleaner daily operations.",
      icon: "layers",
    },
    {
      id: "logistics-coordination",
      title: "Delivery & Logistics",
      description:
        "Structured scheduling, packaging coordination, and clear updates through final site handover.",
      icon: "truck",
    },
    {
      id: "technical-consultation",
      title: "Specification Consultation",
      description:
        "Review project requirements upfront to identify practical options before you commit to an order.",
      icon: "clipboard",
    },
  ] satisfies ServiceItem[],

  processSteps: [
    {
      step: "01",
      title: "Share your requirement",
      description:
        "Send us an enquiry describing the equipment, material, or operational need along with any key constraints.",
    },
    {
      step: "02",
      title: "Review & specification",
      description:
        "We clarify technical details, confirm scope, and recommend practical options tailored to your facility.",
    },
    {
      step: "03",
      title: "Proposal & scheduling",
      description:
        "You receive a straightforward proposal outlining deliverables, pricing notes, and realistic timelines.",
    },
    {
      step: "04",
      title: "Delivery & follow-up",
      description:
        "We coordinate fulfillment and stay reachable for adjustments, spare parts, or future requirements.",
    },
  ] satisfies ProcessStep[],

  enquiryInterests: [
    "Industrial Machinery",
    "Metal Fabrication & Welding",
    "Automation & Controls",
    "Warehouse & Material Handling",
    "Precision Components & Tooling",
    "Safety & Site Equipment",
    "Services & Consultation",
    "General Enquiry",
  ],
} as const;
