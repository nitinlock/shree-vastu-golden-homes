import imperialImg from "@/assets/img/imperial-tower-4.jpg";
import kohinoorImg from "@/assets/img/majestic-dream-kohinoor.jpg";
import riverfrontImg from "@/assets/img/qa-riverfront.jpg";
import riverfront2Img from "@/assets/img/qa-riverfront-2.jpg";
import smEliteImg from "@/assets/img/sm-elite.jpg";
import vinayakImg from "@/assets/img/vinayak-complex.jpg";
import type { Location, PropertyType } from "@/lib/site";

export const CONFIGURATIONS = ["1 BHK", "2 BHK", "3 BHK", "Commercial Shops"] as const;
export type Configuration = (typeof CONFIGURATIONS)[number];

export type UnitRow = { type: string; carpet: string; saleable?: string; price?: string };

export type Project = {
  slug: string;
  name: string;
  codename?: string;
  developer?: string;
  tagline?: string;
  rera?: string;
  address: string;
  location: Location;
  types: PropertyType[];
  configurations: Configuration[];
  image: string;
  summary: string;
  startingPrice?: string;
  facts: { label: string; value: string }[];
  overview: string[];
  units?: UnitRow[];
  unitsNote?: string;
  amenities: string[];
  amenitiesTitle?: string;
  specifications?: string[];
  connectivity: { place: string; time: string }[];
  extras?: { title: string; body: string }[];
};

export const PROJECTS: Project[] = [
  {
    slug: "imperial-tower-4",
    name: "Imperial Tower 4",
    codename: "Codename: Aapke Khushiyo Ka Naya Address",
    developer: "S.M. Hitech",
    tagline: "Aapke Khushiyo Ka Naya Address",
    address: "Survey No. 2/7, Koynavele Village, Near RTO, Taloja Phase 2, Navi Mumbai",
    location: "Taloja Phase 2",
    types: ["Residential", "Commercial"],
    configurations: ["1 BHK", "2 BHK", "Commercial Shops"],
    image: imperialImg,
    summary:
      "G+13 storeyed tower of 1 & 2 BHK luxurious homes with a front-side commercial shopping centre on a clear title transfer plot.",
    facts: [
      { label: "Structure", value: "G+13 Storeys" },
      { label: "Homes", value: "1 & 2 BHK" },
      { label: "Retail", value: "4 ground-floor shops" },
      { label: "Title", value: "Clear title transfer plot" },
    ],
    overview: [
      "Imperial Tower 4 by S.M. Hitech rises on a clear title transfer plot near the RTO in Taloja Phase 2. The G+13 storeyed tower offers luxurious 1 & 2 BHK homes, with a front-side commercial shopping centre of 4 ground-floor shops.",
      "A landscaped rooftop gives every family a place to unwind — from a kids' play area to a dedicated senior seating garden.",
    ],
    amenitiesTitle: "Rooftop amenities",
    amenities: [
      "Kids Play Area",
      "Senior Seating Area with Garden",
      "Pergola Chit-Chat Seating Area",
      "Gazebo Seating Area",
      "Walking Track",
    ],
    specifications: [
      '32" x 32" vitrified flooring',
      "Granite kitchen platform with SS sink",
      "Concealed Polycab / Anchor copper wiring",
      "2 high-speed elevators with power backup",
    ],
    connectivity: [
      { place: "Pendhar Metro Station", time: "2 min" },
      { place: "Taloja Railway Station", time: "5 min" },
      { place: "Sion-Panvel Highway", time: "10 min" },
      { place: "Central Park & Golf Course", time: "10 min" },
      { place: "Navi Mumbai International Airport", time: "30 min" },
      { place: "Atal Setu", time: "45 min" },
    ],
  },
  {
    slug: "majestic-dream-kohinoor",
    name: "Majestic Dream Kohinoor",
    address: "Taloja Phase 2, Navi Mumbai",
    location: "Taloja Phase 2",
    types: ["Residential", "Commercial"],
    configurations: ["1 BHK", "2 BHK", "Commercial Shops"],
    image: kohinoorImg,
    summary:
      "A landmark township of 4 towers rising 38 floors — 1,260 homes, 45 commercial shops and 3 banquet halls.",
    facts: [
      { label: "Plot", value: "15,688.42 sq.m" },
      { label: "Towers", value: "4 Towers (A–D), 38 Floors" },
      { label: "Homes", value: "1,260 Residential Flats" },
      { label: "Saleable area", value: "12,37,000 sq.ft" },
    ],
    overview: [
      "Designed by architect Vijay Pathak, Majestic Dream Kohinoor spreads across a 15,688.42 sq.m plot in Taloja Phase 2 with four towers — A, B, C and D — each rising 38 floors.",
      "The development brings together 1,260 residential flats, 45 commercial shops and 3 banquet halls, with a total saleable area of 12,37,000 sq.ft.",
    ],
    units: [
      { type: "1 BHK", carpet: "377 sq.ft", saleable: "629 sq.ft" },
      { type: "1 BHK", carpet: "443 sq.ft", saleable: "740 sq.ft" },
      { type: "1 BHK", carpet: "474 sq.ft", saleable: "792 sq.ft" },
      { type: "2 BHK", carpet: "572 sq.ft", saleable: "955 sq.ft" },
      { type: "2 BHK", carpet: "620 sq.ft", saleable: "1,035 sq.ft" },
      { type: "2 BHK", carpet: "659 sq.ft", saleable: "1,101 sq.ft" },
      { type: "2 BHK", carpet: "717 sq.ft", saleable: "1,197 sq.ft" },
      { type: "Retail Shops (44, ground floor)", carpet: "360 – 3,494 sq.ft" },
      { type: "Banquet Halls (3, first floor)", carpet: "5,669 – 5,727 sq.ft each" },
    ],
    unitsNote: "Carpet = total carpet area. Sale area as per developer brochure.",
    amenitiesTitle: "Project highlights",
    amenities: [
      "4 high-rise towers",
      "45 commercial shops",
      "3 banquet halls",
      "Large township plot",
    ],
    connectivity: [],
    extras: [{ title: "Architect", body: "Vijay Pathak" }],
  },
  {
    slug: "qa-riverfront-1-of-a-kind",
    name: "QA Riverfront",
    codename: "Codename 1 Of A Kind",
    developer: "Qualitas & Arora Universal",
    rera: "P52000076592",
    address: "Survey No. 54/6, Ghot, Taloja Phase 2, Upper Kharghar, Navi Mumbai 410208",
    location: "Upper Kharghar",
    types: ["Residential"],
    configurations: ["1 BHK", "2 BHK"],
    image: riverfrontImg,
    summary:
      "Pre-certified Gold rated green project with Vastu-compliant 1 & 2 BHK homes in Upper Kharghar.",
    startingPrice: "₹38.5 L",
    facts: [
      { label: "Rating", value: "Pre-Certified Gold Green Project" },
      { label: "1 BHK", value: "Stilt + 11 Storeys" },
      { label: "2 BHK", value: "Stilt + 13 Storeys" },
      { label: "Vastu", value: "Vastu-compliant flats" },
    ],
    overview: [
      "QA Riverfront — Codename 1 Of A Kind — by Qualitas & Arora Universal is a pre-certified Gold rated green project in Upper Kharghar. 1 BHK homes are in a Stilt + 11 storey building and 2 BHK homes in a Stilt + 13 storey building, all Vastu-compliant.",
    ],
    units: [
      { type: "1 BHK", carpet: "469 sq.ft", saleable: "705 sq.ft", price: "₹38,50,000" },
      { type: "2 BHK (Type A)", carpet: "614 sq.ft", saleable: "940 sq.ft", price: "₹50,99,000" },
      { type: "2 BHK (Type B)", carpet: "637 sq.ft", saleable: "965 sq.ft", price: "₹51,99,000" },
    ],
    unitsNote:
      "Agreement value shown. Optional covered parking ₹4,00,000; legal charges ₹20,000; stamp duty, GST & registration as applicable.",
    amenities: [
      "Swimming Pool with Deck",
      "Gymnasium",
      "Multipurpose Sport Arena",
      "Indoor Games",
      "Amphitheater",
      "Open Party Lawn",
      "Jogging Track",
      "Senior Citizen Park",
      "Gazebo",
      "Steam Room",
      "Rainwater Harvesting",
      "Sewage Treatment Plant",
    ],
    connectivity: [
      { place: "Pendhar Metro", time: "2 min" },
      { place: "Kharghar", time: "5 min" },
      { place: "BKC-2 Corporate Park", time: "10 min" },
      { place: "NMIA Airport", time: "30 min" },
    ],
  },
  {
    slug: "qa-riverfront-2",
    name: "QA Riverfront 2",
    developer: "Qualitas & Arora Universal",
    rera: "PM1270002501321",
    address: "Survey No. 53/2, Ghot, Taloja Phase 2, Upper Kharghar, Navi Mumbai 410208",
    location: "Upper Kharghar",
    types: ["Residential"],
    configurations: ["1 BHK", "2 BHK"],
    image: riverfront2Img,
    summary:
      "Wing A & Wing B, 13 storeys each — Vastu-compliant 1 & 2 BHK homes with a resort-style amenity deck.",
    facts: [
      { label: "Structure", value: "Wing A & B, 13 Storeys" },
      { label: "Homes", value: "1 & 2 BHK" },
      { label: "Build", value: "Earthquake-resistant RCC" },
      { label: "Security", value: "24x7 CCTV" },
    ],
    overview: [
      "QA Riverfront 2 by Qualitas & Arora Universal offers Vastu-compliant 1 & 2 BHK flats across Wing A and Wing B, each 13 storeys, in Upper Kharghar.",
      "Built on an earthquake-resistant RCC structure with 24x7 CCTV, a miniplex and a society office.",
    ],
    amenities: [
      "Luxurious Lobby",
      "Swimming Pool",
      "Banquet Hall",
      "Party Lawn Turf",
      "Pickle Ball Court",
      "Reflexology Path",
      "Kids Playzone",
      "Jogging Track",
      "Gym & Yoga Room",
      "Steam & Spa Centre",
      "Miniplex",
      "Society Office",
    ],
    connectivity: [
      { place: "Pendhar Metro", time: "2 min" },
      { place: "BKC-2 Eco Growth Hub", time: "6 min" },
      { place: "Central Park Kharghar", time: "8 min" },
      { place: "ISKCON Temple", time: "9 min" },
    ],
  },
  {
    slug: "sm-elite",
    name: "SM Elite",
    developer: "S.M. Hitech Developers",
    tagline: "Make Elegance of Rome, Your Home.",
    address: "Survey No. 111/2, Taloja Majkur, Phase 2, Navi Mumbai 410208",
    location: "Taloja Phase 2",
    types: ["Residential", "Commercial"],
    configurations: ["2 BHK", "3 BHK", "Commercial Shops"],
    image: smEliteImg,
    summary:
      "A G+14 Roman-themed twin-wing tower with luxurious 2 & 3 BHK homes and commercial shops.",
    facts: [
      { label: "Structure", value: "G+14, Wing A & B" },
      { label: "Homes", value: "2 & 3 BHK" },
      { label: "Theme", value: "Roman architecture" },
      { label: "Title", value: "Bank-approved clear title plot" },
    ],
    overview: [
      "“Make Elegance of Rome, Your Home.” SM Elite by S.M. Hitech Developers is a G+14 storeyed Roman-themed twin-wing tower (Wing A & B) offering luxurious 2 & 3 BHK homes with commercial shops, on a bank-approved clear title plot.",
    ],
    amenities: [
      "Fitness Center",
      "Swimming Pool",
      "Children Play Area",
      "Indoor Games",
      "Senior Citizen Sit-Outs",
      "Podium Garden",
      "2 High-Speed Elevators",
      "Bank-approved Clear Title Plot",
    ],
    connectivity: [
      { place: "Pendhar Metro (walk)", time: "5 min" },
      { place: "Central Park & Golf Course", time: "10 min" },
      { place: "NMIA Airport", time: "25 min" },
      { place: "Mumbai-Pune Expressway", time: "7 km" },
    ],
  },
  {
    slug: "vinayak-complex-phase-1",
    name: "Vinayak Complex – Phase I",
    developer: "Vinayak Construction",
    rera: "P51700080086",
    address:
      "Survey No. 9/9, 9/6/B, S. No. 11/1, Padle Village, Near Kokan Ratna Hotel, Kalyan-Shilphata Road, Dombivli East",
    location: "Dombivli East",
    types: ["Residential", "Commercial"],
    configurations: ["1 BHK", "2 BHK", "Commercial Shops"],
    image: vinayakImg,
    summary:
      "Standalone G+28 tower with 140 apartments (1 & 2 BHK) and 6 ground-floor shops on Kalyan-Shilphata Road.",
    facts: [
      { label: "Structure", value: "Standalone G+28 Tower" },
      { label: "Homes", value: "140 Apartments" },
      { label: "Retail", value: "6 Shops / Offices" },
      { label: "Lifts", value: "Schindler / Otis" },
    ],
    overview: [
      "Vinayak Complex – Phase I by Vinayak Construction is a standalone G+28 storeyed tower with 140 residential apartments (1 & 2 BHK) and 6 ground-floor commercial shops / offices on Kalyan-Shilphata Road, Dombivli East.",
    ],
    units: [
      { type: "1 BHK", carpet: "318.61 – 320.87 sq.ft RERA carpet + balcony" },
      { type: "2 BHK", carpet: "502.67 – 537.55 sq.ft RERA carpet + balcony" },
      { type: "Shops / Offices (6)", carpet: "106.3 – 136.8 sq.ft RERA carpet" },
    ],
    amenities: [
      "Terrace Sky Club",
      "Swimming Pool",
      "Club House",
      "Nana Nani Park",
      "Stilt & Tower Parking",
      "Schindler / Otis Lifts",
      "Video Door Phone",
      "False Ceiling in all rooms",
      "Fire Sprinklers in all rooms",
    ],
    connectivity: [
      { place: "Lodha World / Guardian Schools", time: "5 min" },
      { place: "Neon / Jivdani Hospitals", time: "5 min" },
      { place: "Thane Bullet Train Station", time: "10 min" },
      { place: "NMIA Airport", time: "45 min" },
      { place: "Upcoming Metro Line 14", time: "Nearby" },
      { place: "Airoli-Katai Naka Tunnel", time: "Upcoming" },
    ],
    extras: [
      { title: "Phase II", body: "Coming soon — register your interest early." },
      {
        title: "Vinayak Platina",
        body: "Ongoing sister project in Manpada, Dombivli East. MahaRERA: P51700077189",
      },
      {
        title: "Gangubai Hight",
        body: "Ongoing sister project in Ambivali. MahaRERA: P51700056275",
      },
    ],
  },
];

export function getProject(slug: string): Project | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}
