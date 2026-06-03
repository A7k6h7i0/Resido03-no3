import { IMAGES } from "./constants";

export type Property = {
  id: string;
  slug: string;
  title: string;
  price: number;
  type: "Sale" | "Rent";
  beds: number;
  baths: number;
  sqft: number;
  location: string;
  city: string;
  image: string;
  gallery: string[];
  description: string;
  amenities: string[];
  agentId: string;
};

export const properties: Property[] = [
  {
    id: "1",
    slug: "resort-valley-ocs",
    title: "Resort Valley Ocs",
    price: 7000,
    type: "Sale",
    beds: 4,
    baths: 3,
    sqft: 1200,
    location: "778 Panama City, FL",
    city: "San Francisco",
    image: IMAGES.properties[0],
    gallery: [
      IMAGES.properties[0],
      `${IMAGES.properties[0].replace("p-1", "p-2")}`,
    ],
    description:
      "Beautiful modern property with spacious rooms, premium finishes, and excellent neighborhood access. Perfect for families seeking comfort and style.",
    amenities: ["Parking", "Swimming Pool", "WiFi", "Air Conditioning", "Garden"],
    agentId: "adam-d-okraar",
  },
  {
    id: "2",
    slug: "bluewhale-real-estate",
    title: "Bluewhale Real Estate",
    price: 5000,
    type: "Sale",
    beds: 3,
    baths: 2,
    sqft: 1200,
    location: "778 Panama City, FL",
    city: "Brooklyn",
    image: IMAGES.properties[1],
    gallery: [IMAGES.properties[1]],
    description:
      "Stylish contemporary home featuring open-plan living, natural light throughout, and close proximity to schools and shopping.",
    amenities: ["Parking", "Balcony", "WiFi", "Security"],
    agentId: "sarah-johnson",
  },
  {
    id: "3",
    slug: "adobe-property-advisors",
    title: "Adobe Property Advisors",
    price: 6400,
    type: "Sale",
    beds: 2,
    baths: 2,
    sqft: 1200,
    location: "778 Panama City, FL",
    city: "Dunao",
    image: IMAGES.properties[2],
    gallery: [IMAGES.properties[2]],
    description:
      "Elegant property with refined interiors, smart home features, and a peaceful residential setting.",
    amenities: ["Parking", "Gym", "WiFi", "Elevator"],
    agentId: "michael-chen",
  },
  {
    id: "4",
    slug: "bluebell-real-estate",
    title: "Bluebell Real Estate",
    price: 4600,
    type: "Sale",
    beds: 3,
    baths: 3,
    sqft: 1200,
    location: "778 Panama City, FL",
    city: "Queens",
    image: IMAGES.properties[3],
    gallery: [IMAGES.properties[3]],
    description:
      "Charming home with updated kitchen, hardwood floors, and a private backyard ideal for entertaining.",
    amenities: ["Parking", "Garden", "WiFi", "Fireplace"],
    agentId: "adam-d-okraar",
  },
  {
    id: "5",
    slug: "agile-real-estate-group",
    title: "Agile Real Estate Group",
    price: 3800,
    type: "Sale",
    beds: 4,
    baths: 3,
    sqft: 1100,
    location: "3599 Huntz Lane",
    city: "New Orleans",
    image: IMAGES.properties[4],
    gallery: [IMAGES.properties[4]],
    description:
      "Well-maintained family home offering generous living space and convenient access to downtown amenities.",
    amenities: ["Parking", "WiFi", "Pet Friendly", "Laundry"],
    agentId: "sarah-johnson",
  },
  {
    id: "6",
    slug: "nestled-real-estate",
    title: "Nestled Real Estate",
    price: 2200,
    type: "Sale",
    beds: 4,
    baths: 2,
    sqft: 1200,
    location: "3599 Huntz Lane",
    city: "Liverpool",
    image: IMAGES.properties[5],
    gallery: [IMAGES.properties[5]],
    description:
      "Cozy yet spacious residence nestled in a quiet community with excellent transport links.",
    amenities: ["Parking", "WiFi", "Storage", "Balcony"],
    agentId: "michael-chen",
  },
];

export function getPropertyBySlug(slug: string) {
  return properties.find((p) => p.slug === slug);
}
