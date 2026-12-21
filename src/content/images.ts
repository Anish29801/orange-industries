import type { GalleryImage } from "@/types/gallery";

export interface VerifiedImage {
  url: string;
  alt: string;
  sourcePage: string;
  width: number;
  height: number;
  subject: string;
}

const u = (id: string, w = 1600) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=82`;

/**
 * Every URL below returned HTTP 200 (image/jpeg) and was visually verified
 * on a contact sheet as an exterior building or property photograph.
 */
export const industrialImages = {
  hero: {
    url: u("photo-1431576901776-e539bd916ba2", 1800),
    alt: "Symmetrical commercial glass skyscrapers glowing warm amber-orange",
    sourcePage: "https://unsplash.com/s/photos/glass-skyscraper",
    width: 1800,
    height: 1200,
    subject: "Amber glass office towers",
  },
  aboutWorkshop: {
    url: u("photo-1460317442991-0ec209397118", 1400),
    alt: "Modern multi-story apartment building with orange and slate balcony facade",
    sourcePage: "https://unsplash.com/s/photos/modern-apartment-building",
    width: 1400,
    height: 933,
    subject: "Orange facade apartment building",
  },
  machinery: {
    url: u("photo-1486406146926-c627a92ad1ab", 1400),
    alt: "Modern corporate glass office towers viewed from street level",
    sourcePage: "https://unsplash.com/s/photos/commercial-building",
    width: 1400,
    height: 933,
    subject: "Corporate high-rise towers",
  },
  fabrication: {
    url: u("photo-1554435493-93422e8220c8", 1400),
    alt: "Contemporary curved glass commercial building exterior framed by palm trees",
    sourcePage: "https://unsplash.com/s/photos/office-building",
    width: 1400,
    height: 933,
    subject: "Commercial glass office building",
  },
  automation: {
    url: u("photo-1554469384-e58fac16e23a", 1400),
    alt: "Angular mirrored glass commercial property facade reflecting blue sky",
    sourcePage: "https://unsplash.com/s/photos/glass-facade",
    width: 1400,
    height: 933,
    subject: "Mirrored commercial tower",
  },
  warehouse: {
    url: u("photo-1545324418-cc1a3fa10c00", 1400),
    alt: "Dark contemporary multi-story residential building with cantilevered balconies",
    sourcePage: "https://unsplash.com/s/photos/apartment-exterior",
    width: 1400,
    height: 933,
    subject: "Modern residential building",
  },
  precision: {
    url: u("photo-1487958449943-2429e8be8625", 1400),
    alt: "Contemporary angular white concrete and glass architectural building",
    sourcePage: "https://unsplash.com/s/photos/modern-architecture",
    width: 1400,
    height: 933,
    subject: "White concrete architecture",
  },
  safety: {
    url: u("photo-1582407947304-fd86f028f716", 1400),
    alt: "Cluster of modern commercial high-rise buildings against a clear sky",
    sourcePage: "https://unsplash.com/s/photos/real-estate-buildings",
    width: 1400,
    height: 933,
    subject: "Commercial skyline towers",
  },
  grinding: {
    url: u("photo-1479839672679-a46483c0e7c8", 1400),
    alt: "Minimalist white geometric modern apartment building facade",
    sourcePage: "https://unsplash.com/s/photos/minimalist-building",
    width: 1400,
    height: 933,
    subject: "White geometric facade",
  },
  structuralSteel: {
    url: u("photo-1515263487990-61b07816b324", 1400),
    alt: "Modern white and charcoal multi-unit building exterior against a clear sky",
    sourcePage: "https://unsplash.com/s/photos/modern-building-exterior",
    width: 1400,
    height: 933,
    subject: "Modern multi-unit building",
  },
  automationRig: {
    url: u("photo-1600585154340-be6161a56a0c", 1400),
    alt: "Contemporary architectural property with warm glowing windows at dusk",
    sourcePage: "https://unsplash.com/s/photos/modern-property",
    width: 1400,
    height: 933,
    subject: "Modern dusk residence",
  },
  logisticsAisle: {
    url: u("photo-1448630360428-65456885c650", 1400),
    alt: "Modern brick and concrete architectural building corner against deep blue sky",
    sourcePage: "https://unsplash.com/s/photos/brick-architecture",
    width: 1400,
    height: 933,
    subject: "Brick and concrete building",
  },
  villaPool: {
    url: u("photo-1512917774080-9991f1c4c750", 1400),
    alt: "Modern white residential villa property with glass walls and swimming pool",
    sourcePage: "https://unsplash.com/s/photos/modern-villa",
    width: 1400,
    height: 933,
    subject: "Modern villa property",
  },
  estateResidence: {
    url: u("photo-1600596542815-ffad4c1539a9", 1400),
    alt: "Contemporary white estate residence with balconies and landscaped pool",
    sourcePage: "https://unsplash.com/s/photos/luxury-house",
    width: 1400,
    height: 933,
    subject: "White estate residence",
  },
  palmProperty: {
    url: u("photo-1564013799919-ab600027ffc6", 1400),
    alt: "Modern residential home property with pool and palm trees",
    sourcePage: "https://unsplash.com/s/photos/house-exterior",
    width: 1400,
    height: 933,
    subject: "Residential pool property",
  },
  horizonVilla: {
    url: u("photo-1580587771525-78b9dba3b914", 1400),
    alt: "Contemporary brick and glass architectural property overlooking the coast",
    sourcePage: "https://unsplash.com/s/photos/contemporary-home",
    width: 1400,
    height: 933,
    subject: "Brick and glass villa",
  },
  brickHome: {
    url: u("photo-1449844908441-8829872d2607", 1400),
    alt: "Classic brick residential property framed by sunlit trees",
    sourcePage: "https://unsplash.com/s/photos/brick-house",
    width: 1400,
    height: 933,
    subject: "Sunlit brick property",
  },
} satisfies Record<string, VerifiedImage>;

/** 12 distinct exterior building/property photographs for the 3D Globe on `/`. */
export const globeImages: GalleryImage[] = [
  {
    id: 1,
    src: u("photo-1431576901776-e539bd916ba2", 800),
    alt: industrialImages.hero.alt,
    title: "Amber Glass Towers",
    width: 800,
    height: 1000,
  },
  {
    id: 2,
    src: u("photo-1460317442991-0ec209397118", 800),
    alt: industrialImages.aboutWorkshop.alt,
    title: "Orange Facade Apartments",
    width: 800,
    height: 1000,
  },
  {
    id: 3,
    src: u("photo-1486406146926-c627a92ad1ab", 800),
    alt: industrialImages.machinery.alt,
    title: "Corporate High-Rise",
    width: 800,
    height: 1000,
  },
  {
    id: 4,
    src: u("photo-1554435493-93422e8220c8", 800),
    alt: industrialImages.fabrication.alt,
    title: "Glass Office Complex",
    width: 800,
    height: 1000,
  },
  {
    id: 5,
    src: u("photo-1554469384-e58fac16e23a", 800),
    alt: industrialImages.automation.alt,
    title: "Mirrored Tower Facade",
    width: 800,
    height: 1000,
  },
  {
    id: 6,
    src: u("photo-1545324418-cc1a3fa10c00", 800),
    alt: industrialImages.warehouse.alt,
    title: "Modern Residential Block",
    width: 800,
    height: 1000,
  },
  {
    id: 7,
    src: u("photo-1487958449943-2429e8be8625", 800),
    alt: industrialImages.precision.alt,
    title: "Angular Concrete Building",
    width: 800,
    height: 1000,
  },
  {
    id: 8,
    src: u("photo-1582407947304-fd86f028f716", 800),
    alt: industrialImages.safety.alt,
    title: "Skyline Towers",
    width: 800,
    height: 1000,
  },
  {
    id: 9,
    src: u("photo-1600585154340-be6161a56a0c", 800),
    alt: industrialImages.automationRig.alt,
    title: "Contemporary Dusk Residence",
    width: 800,
    height: 1000,
  },
  {
    id: 10,
    src: u("photo-1512917774080-9991f1c4c750", 800),
    alt: industrialImages.villaPool.alt,
    title: "Modern Villa Property",
    width: 800,
    height: 1000,
  },
  {
    id: 11,
    src: u("photo-1600596542815-ffad4c1539a9", 800),
    alt: industrialImages.estateResidence.alt,
    title: "Estate Residence",
    width: 800,
    height: 1000,
  },
  {
    id: 12,
    src: u("photo-1580587771525-78b9dba3b914", 800),
    alt: industrialImages.horizonVilla.alt,
    title: "Brick & Glass Villa",
    width: 800,
    height: 1000,
  },
];
