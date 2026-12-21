import type { GalleryImage } from "@/types/gallery";

export interface VerifiedImage {
  url: string;
  alt: string;
  sourcePage: string;
  width: number;
  height: number;
  subject: string;
}

const u = (id: string, w = 1400) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

/**
 * Every URL below returned HTTP 200 (image/jpeg) and was visually verified
 * on a contact sheet against its intended industrial subject.
 */
export const industrialImages = {
  hero: {
    url: u("photo-1689961476750-43475ea1cc1b", 1600),
    alt: "Automated industrial plasma cutter slicing heavy steel plate with bright orange sparks",
    sourcePage: "https://unsplash.com/s/photos/plasma-cutting",
    width: 1600,
    height: 1067,
    subject: "CNC plasma cutting steel",
  },
  aboutWorkshop: {
    url: u("photo-1581092160607-ee22621dd758", 1200),
    alt: "Engineers wearing safety glasses inspecting precision industrial camera equipment",
    sourcePage: "https://unsplash.com/s/photos/industrial-engineer",
    width: 1200,
    height: 800,
    subject: "Engineering team inspection",
  },
  machinery: {
    url: u("photo-1513828646384-e4d8ec30d2bb", 1200),
    alt: "Stainless steel industrial tanks and interconnected processing piping inside a plant",
    sourcePage: "https://unsplash.com/s/photos/industrial-machinery",
    width: 1200,
    height: 800,
    subject: "Industrial tanks and piping",
  },
  fabrication: {
    url: u("photo-1714504904786-b6732390b206", 1200),
    alt: "Fabricator cutting square steel tubing with glowing sparks inside a metalworking shop",
    sourcePage: "https://unsplash.com/s/photos/metal-fabrication",
    width: 1200,
    height: 800,
    subject: "Steel tubing fabrication",
  },
  automation: {
    url: u("photo-1581091226825-a6a2a5aee158", 1200),
    alt: "Engineer operating a laptop alongside automated industrial control equipment",
    sourcePage: "https://unsplash.com/s/photos/industrial-automation",
    width: 1200,
    height: 800,
    subject: "Automation control station",
  },
  warehouse: {
    url: u("photo-1586528116311-ad8dd3c8310d", 1200),
    alt: "Large industrial warehouse facility organized with yellow and orange palletized inventory",
    sourcePage: "https://unsplash.com/s/photos/warehouse-logistics",
    width: 1200,
    height: 800,
    subject: "Warehouse distribution floor",
  },
  precision: {
    url: u("photo-1537462715879-360eeb61a0ad", 1200),
    alt: "Close-up of a precision mechanical assembly with machined metal fittings and springs",
    sourcePage: "https://unsplash.com/s/photos/precision-machinery",
    width: 1200,
    height: 800,
    subject: "Precision mechanical assembly",
  },
  safety: {
    url: u("photo-1504307651254-35680f356dfd", 1200),
    alt: "Industrial crew wearing orange high-visibility vests and hard hats working on structural steel",
    sourcePage: "https://unsplash.com/s/photos/industrial-safety",
    width: 1200,
    height: 800,
    subject: "Workers in safety gear",
  },
  grinding: {
    url: u("photo-1504917595217-d4dc5ebe6122", 1200),
    alt: "Metalworker grinding steel beam sending out a spray of warm orange sparks",
    sourcePage: "https://unsplash.com/s/photos/steel-grinding",
    width: 1200,
    height: 800,
    subject: "Steel grinding sparks",
  },
  welding: {
    url: u("photo-1631622481998-79f1dd0e2aa4", 1200),
    alt: "Welder wearing protective helmet joining steel with an electric arc",
    sourcePage: "https://unsplash.com/s/photos/welding",
    width: 1200,
    height: 800,
    subject: "Arc welding steel",
  },
  rackingAisle: {
    url: u("photo-1587293852726-70cdb56c2866", 1200),
    alt: "High-bay industrial storage racks filled with wrapped pallets under linear lighting",
    sourcePage: "https://unsplash.com/s/photos/warehouse-racking",
    width: 1200,
    height: 800,
    subject: "High-bay pallet racking",
  },
  logisticsAisle: {
    url: u("photo-1553413077-190dd305871c", 1200),
    alt: "Symmetrical warehouse aisle lined with tall steel shelving and stocked crates",
    sourcePage: "https://unsplash.com/s/photos/logistics-warehouse",
    width: 1200,
    height: 800,
    subject: "Logistics storage aisle",
  },
  structuralSteel: {
    url: u("photo-1531834685032-c34bf0d84c77", 1200),
    alt: "Technicians in safety helmets and harnesses installing structural steel reinforcement",
    sourcePage: "https://unsplash.com/s/photos/structural-steel",
    width: 1200,
    height: 800,
    subject: "Structural steel installation",
  },
  electronics: {
    url: u("photo-1581092921461-eab62e97a780", 1200),
    alt: "Technician soldering a circuit board under an illuminated inspection microscope",
    sourcePage: "https://unsplash.com/s/photos/industrial-electronics",
    width: 1200,
    height: 800,
    subject: "Electronics assembly bench",
  },
  automationRig: {
    url: u("photo-1581092334651-ddf26d9a09d0", 1200),
    alt: "Engineer calibrating an automated industrial rig with a handheld controller",
    sourcePage: "https://unsplash.com/s/photos/factory-automation",
    width: 1200,
    height: 800,
    subject: "Automated rig calibration",
  },
  cadBlueprint: {
    url: u("photo-1581092580497-e0d23cbdf1dc", 1200),
    alt: "Engineer reviewing detailed technical CAD schematics on a workstation monitor",
    sourcePage: "https://unsplash.com/s/photos/engineering-blueprint",
    width: 1200,
    height: 800,
    subject: "Technical CAD design",
  },
} satisfies Record<string, VerifiedImage>;

/** 12 distinct industrial photographs displayed in the 3D Product Globe on `/`. */
export const globeImages: GalleryImage[] = [
  {
    id: 1,
    src: u("photo-1689961476750-43475ea1cc1b", 600),
    alt: industrialImages.hero.alt,
    title: "Plasma Cutting",
    width: 600,
    height: 750,
  },
  {
    id: 2,
    src: u("photo-1513828646384-e4d8ec30d2bb", 600),
    alt: industrialImages.machinery.alt,
    title: "Industrial Machinery",
    width: 600,
    height: 750,
  },
  {
    id: 3,
    src: u("photo-1714504904786-b6732390b206", 600),
    alt: industrialImages.fabrication.alt,
    title: "Metal Fabrication",
    width: 600,
    height: 750,
  },
  {
    id: 4,
    src: u("photo-1581091226825-a6a2a5aee158", 600),
    alt: industrialImages.automation.alt,
    title: "Automation & Controls",
    width: 600,
    height: 750,
  },
  {
    id: 5,
    src: u("photo-1586528116311-ad8dd3c8310d", 600),
    alt: industrialImages.warehouse.alt,
    title: "Warehouse Operations",
    width: 600,
    height: 750,
  },
  {
    id: 6,
    src: u("photo-1537462715879-360eeb61a0ad", 600),
    alt: industrialImages.precision.alt,
    title: "Precision Components",
    width: 600,
    height: 750,
  },
  {
    id: 7,
    src: u("photo-1504307651254-35680f356dfd", 600),
    alt: industrialImages.safety.alt,
    title: "Site Safety",
    width: 600,
    height: 750,
  },
  {
    id: 8,
    src: u("photo-1504917595217-d4dc5ebe6122", 600),
    alt: industrialImages.grinding.alt,
    title: "Steel Finishing",
    width: 600,
    height: 750,
  },
  {
    id: 9,
    src: u("photo-1631622481998-79f1dd0e2aa4", 600),
    alt: industrialImages.welding.alt,
    title: "Arc Welding",
    width: 600,
    height: 750,
  },
  {
    id: 10,
    src: u("photo-1587293852726-70cdb56c2866", 600),
    alt: industrialImages.rackingAisle.alt,
    title: "Storage Systems",
    width: 600,
    height: 750,
  },
  {
    id: 11,
    src: u("photo-1581092921461-eab62e97a780", 600),
    alt: industrialImages.electronics.alt,
    title: "Control Hardware",
    width: 600,
    height: 750,
  },
  {
    id: 12,
    src: u("photo-1581092580497-e0d23cbdf1dc", 600),
    alt: industrialImages.cadBlueprint.alt,
    title: "Engineering Design",
    width: 600,
    height: 750,
  },
];
