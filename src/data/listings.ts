import interiorImg from "@/assets/img/interior.jpg";
import officeImg from "@/assets/img/office.jpg";
import landImg from "@/assets/img/land.jpg";
import heroImg from "@/assets/img/hero.jpg";
import type { Location, PropertyType } from "@/lib/site";

export type Facing = "East" | "North" | "North-East";

export type ResaleListing = {
  id: string;
  title: string;
  type: PropertyType;
  config: "1 BHK" | "2 BHK" | "3 BHK" | "Office" | "Shop";
  location: Location;
  area: number;
  price: number;
  facing: Facing;
  floor: string;
  image: string;
};

export type RentalListing = {
  id: string;
  title: string;
  type: PropertyType;
  config: "1 BHK" | "2 BHK" | "3 BHK" | "Office" | "Shop";
  location: Location;
  area: number;
  rent: number;
  deposit: number;
  furnishing: "Furnished" | "Semi-furnished" | "Unfurnished";
  image: string;
};

export type LandListing = {
  id: string;
  title: string;
  type: PropertyType;
  use: "Residential Plot" | "Commercial Land" | "Investment Land";
  location: Location;
  area: string;
  areaSqft: number;
  price: number;
  verified: string[];
  image: string;
};

// Sample listings shown until the live inventory is supplied.
export const RESALE: ResaleListing[] = [
  { id: "rs-1", title: "Spacious 2 BHK near Sector 19 market", type: "Residential", config: "2 BHK", location: "Kopar Khairane", area: 1050, price: 1_45_00_000, facing: "East", floor: "6th of 12", image: interiorImg },
  { id: "rs-2", title: "Sea-breeze 3 BHK in gated society", type: "Residential", config: "3 BHK", location: "Vashi", area: 1480, price: 2_65_00_000, facing: "North-East", floor: "9th of 14", image: heroImg },
  { id: "rs-3", title: "Compact 1 BHK close to Kharghar station", type: "Residential", config: "1 BHK", location: "Kharghar", area: 640, price: 72_00_000, facing: "North", floor: "3rd of 7", image: interiorImg },
  { id: "rs-4", title: "Ready 2 BHK with podium amenities", type: "Residential", config: "2 BHK", location: "Taloja Phase 2", area: 930, price: 58_00_000, facing: "East", floor: "11th of 22", image: heroImg },
  { id: "rs-5", title: "Corner 3 BHK with two balconies", type: "Residential", config: "3 BHK", location: "Kharghar", area: 1620, price: 2_10_00_000, facing: "East", floor: "5th of 16", image: interiorImg },
  { id: "rs-6", title: "Corporate office in Vashi business hub", type: "Commercial", config: "Office", location: "Vashi", area: 820, price: 1_35_00_000, facing: "North", floor: "4th of 10", image: officeImg },
  { id: "rs-7", title: "Main-road retail shop with frontage", type: "Commercial", config: "Shop", location: "Kopar Khairane", area: 380, price: 95_00_000, facing: "North-East", floor: "Ground", image: officeImg },
  { id: "rs-8", title: "Affordable 1 BHK for first-time buyers", type: "Residential", config: "1 BHK", location: "Dombivli East", area: 560, price: 42_00_000, facing: "East", floor: "8th of 20", image: interiorImg },
];

export const RENTALS: RentalListing[] = [
  { id: "rn-1", title: "Furnished 2 BHK near Vashi station", type: "Residential", config: "2 BHK", location: "Vashi", area: 980, rent: 42_000, deposit: 1_50_000, furnishing: "Furnished", image: interiorImg },
  { id: "rn-2", title: "Semi-furnished 1 BHK in Sector 12", type: "Residential", config: "1 BHK", location: "Kopar Khairane", area: 620, rent: 22_000, deposit: 80_000, furnishing: "Semi-furnished", image: interiorImg },
  { id: "rn-3", title: "Family 3 BHK with park view", type: "Residential", config: "3 BHK", location: "Kharghar", area: 1450, rent: 55_000, deposit: 2_00_000, furnishing: "Semi-furnished", image: heroImg },
  { id: "rn-4", title: "IT office, plug-and-play, 40 seats", type: "Commercial", config: "Office", location: "Vashi", area: 2400, rent: 1_80_000, deposit: 10_80_000, furnishing: "Furnished", image: officeImg },
  { id: "rn-5", title: "Retail shop on high-footfall road", type: "Commercial", config: "Shop", location: "Kopar Khairane", area: 450, rent: 65_000, deposit: 3_90_000, furnishing: "Unfurnished", image: officeImg },
  { id: "rn-6", title: "Corporate office with conference room", type: "Commercial", config: "Office", location: "Kharghar", area: 1200, rent: 95_000, deposit: 5_70_000, furnishing: "Semi-furnished", image: officeImg },
  { id: "rn-7", title: "New 2 BHK near Pendhar Metro", type: "Residential", config: "2 BHK", location: "Taloja Phase 2", area: 910, rent: 18_000, deposit: 60_000, furnishing: "Unfurnished", image: heroImg },
];

export const LAND: LandListing[] = [
  { id: "ld-1", title: "Residential NA plot near Panvel bypass", type: "Residential", use: "Residential Plot", location: "Panvel", area: "2,500 sq.ft", areaSqft: 2500, price: 62_00_000, verified: ["Clear title", "NA order", "7/12 extract checked"], image: landImg },
  { id: "ld-2", title: "Commercial land on highway frontage", type: "Commercial", use: "Commercial Land", location: "Panvel", area: "1 acre", areaSqft: 43560, price: 6_50_00_000, verified: ["Clear title", "Search report 30 yrs", "Road access"], image: landImg },
  { id: "ld-3", title: "Investment land near Metro corridor", type: "Residential", use: "Investment Land", location: "Taloja Phase 2", area: "10 guntha", areaSqft: 10890, price: 1_20_00_000, verified: ["Clear title", "7/12 extract checked"], image: landImg },
  { id: "ld-4", title: "Gated plot in Ambivali layout", type: "Residential", use: "Residential Plot", location: "Ambivali", area: "1,800 sq.ft", areaSqft: 1800, price: 28_00_000, verified: ["Clear title", "Approved layout"], image: landImg },
  { id: "ld-5", title: "Commercial parcel on Kalyan-Shilphata Road", type: "Commercial", use: "Commercial Land", location: "Kalyan-Shilphata Road", area: "20 guntha", areaSqft: 21780, price: 4_25_00_000, verified: ["Clear title", "Search report 30 yrs", "NA order"], image: landImg },
  { id: "ld-6", title: "Long-term investment land, hill view", type: "Residential", use: "Investment Land", location: "Panvel", area: "2 acres", areaSqft: 87120, price: 3_80_00_000, verified: ["Clear title", "7/12 extract checked"], image: landImg },
];
