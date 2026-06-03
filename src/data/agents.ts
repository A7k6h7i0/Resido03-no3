import { IMAGES } from "./constants";

export type Agent = {
  id: string;
  slug: string;
  name: string;
  role: string;
  email: string;
  phone: string;
  image: string;
  properties: number;
  bio: string;
  social: { facebook?: string; twitter?: string; linkedin?: string };
};

export const agents: Agent[] = [
  {
    id: "1",
    slug: "adam-d-okraar",
    name: "Adam D. Okraar",
    role: "Senior Real Estate Agent",
    email: "adam@resido.com",
    phone: "+1 (555) 123-4567",
    image: IMAGES.agents[0],
    properties: 24,
    bio: "Adam has over 12 years of experience helping clients find their dream homes across California and New York.",
    social: { facebook: "#", twitter: "#", linkedin: "#" },
  },
  {
    id: "2",
    slug: "sarah-johnson",
    name: "Sarah Johnson",
    role: "Property Consultant",
    email: "sarah@resido.com",
    phone: "+1 (555) 234-5678",
    image: IMAGES.agents[1],
    properties: 18,
    bio: "Sarah specializes in luxury rentals and commercial properties with a focus on client satisfaction.",
    social: { facebook: "#", twitter: "#", linkedin: "#" },
  },
  {
    id: "3",
    slug: "michael-chen",
    name: "Michael Chen",
    role: "Real Estate Broker",
    email: "michael@resido.com",
    phone: "+1 (555) 345-6789",
    image: IMAGES.agents[2],
    properties: 31,
    bio: "Michael leads our Brooklyn office and has closed over 200 transactions in the past five years.",
    social: { facebook: "#", twitter: "#", linkedin: "#" },
  },
  {
    id: "4",
    slug: "emma-williams",
    name: "Emma Williams",
    role: "Listing Agent",
    email: "emma@resido.com",
    phone: "+1 (555) 456-7890",
    image: IMAGES.agents[3],
    properties: 15,
    bio: "Emma brings a fresh perspective to property marketing with innovative digital strategies.",
    social: { facebook: "#", twitter: "#", linkedin: "#" },
  },
];

export const agencies = [
  {
    id: "1",
    slug: "strive-partners-realty",
    name: "Strive Partners Realty",
    location: "San Francisco, CA",
    agents: 12,
    properties: 48,
    image: IMAGES.agents[0],
    description:
      "A leading real estate agency specializing in residential and commercial properties across the Bay Area.",
  },
  {
    id: "2",
    slug: "bluewhale-group",
    name: "Bluewhale Group",
    location: "Brooklyn, NY",
    agents: 8,
    properties: 32,
    image: IMAGES.agents[1],
    description:
      "Trusted name in New York real estate with a portfolio of premium apartments and condos.",
  },
  {
    id: "3",
    slug: "nestled-homes",
    name: "Nestled Homes Agency",
    location: "New Orleans, LA",
    agents: 6,
    properties: 22,
    image: IMAGES.agents[2],
    description:
      "Boutique agency focused on historic properties and unique architectural gems in Louisiana.",
  },
];

export function getAgentBySlug(slug: string) {
  return agents.find((a) => a.slug === slug);
}
