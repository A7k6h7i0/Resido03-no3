import { IMAGES } from "./constants";

export const locations = [
  {
    slug: "san-francisco",
    name: "San Francisco, California",
    count: 1,
    image: IMAGES.locations[0],
  },
  {
    slug: "dunao",
    name: "Dunao, California",
    count: 3,
    image: IMAGES.locations[1],
  },
  {
    slug: "liverpool",
    name: "Liverpool, California",
    count: 1,
    image: IMAGES.locations[2],
  },
  {
    slug: "new-orleans",
    name: "New Orleans, Louisiana",
    count: 1,
    image: IMAGES.locations[3],
  },
  {
    slug: "queens",
    name: "Queens, New York",
    count: 1,
    image: IMAGES.locations[4],
  },
  {
    slug: "brooklyn",
    name: "Brooklyn, New York",
    count: 3,
    image: IMAGES.locations[5],
  },
];

export const testimonials = [
  {
    id: "1",
    name: "Adam Williams",
    role: "CEO Of Microwoft",
    text: "At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti.",
    avatar: IMAGES.agents[0],
  },
  {
    id: "2",
    name: "Retha Deowalim",
    role: "CEO Of Apple",
    text: "At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti.",
    avatar: IMAGES.agents[1],
  },
  {
    id: "3",
    name: "Sam J. Wasim",
    role: "Pio Founder",
    text: "At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti.",
    avatar: IMAGES.agents[2],
  },
  {
    id: "4",
    name: "Usan Gulwarm",
    role: "CEO Of Facewarm",
    text: "At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti.",
    avatar: IMAGES.agents[3],
  },
  {
    id: "5",
    name: "Shilpa Shethy",
    role: "CEO Of Zapple",
    text: "At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti.",
    avatar: IMAGES.agents[0],
  },
];

export const pricingPlans = [
  {
    name: "Basic Package",
    price: 49,
    featured: false,
    features: [
      "15 Listings",
      "Contact With Agent",
      "One Year Validity",
      "7×24 Fully Support",
    ],
  },
  {
    name: "Platinum Package",
    price: 99,
    featured: true,
    features: [
      "30 Listings",
      "Contact With Agent",
      "One Year Validity",
      "7×24 Fully Support",
    ],
  },
  {
    name: "Standard Package",
    price: 199,
    featured: false,
    features: [
      "50 Listings",
      "Contact With Agent",
      "One Year Validity",
      "7×24 Fully Support",
    ],
  },
];

export const blogPosts = [
  {
    slug: "benefits-of-resido-services",
    title: "List of Benefits and Impressive Resido Services",
    excerpt:
      "Discover why Resido is the preferred choice for real estate professionals worldwide.",
    date: "July 15, 2022",
    author: "Admin",
    image: IMAGES.blog[0],
  },
  {
    slug: "how-to-find-dream-home",
    title: "How to Find Your Dream Home in 2024",
    excerpt:
      "Expert tips and strategies for navigating the modern real estate market.",
    date: "June 28, 2022",
    author: "Sarah Johnson",
    image: IMAGES.blog[1],
  },
  {
    slug: "real-estate-investment-guide",
    title: "Complete Real Estate Investment Guide",
    excerpt:
      "Everything you need to know about building wealth through property investment.",
    date: "May 10, 2022",
    author: "Michael Chen",
    image: IMAGES.blog[2],
  },
];
