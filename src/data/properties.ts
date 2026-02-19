import property1 from "@/assets/property-1.jpg";
import property2 from "@/assets/property-2.jpg";
import property3 from "@/assets/property-3.jpg";
import property4 from "@/assets/property-4.jpg";
import hero1 from "@/assets/hero-1.jpg";
import hero2 from "@/assets/hero-2.jpg";

export interface Property {
  slug: string;
  image: string;
  gallery: string[];
  title: string;
  location: string;
  address: string;
  price: string;
  type: string;
  area: string;
  beds?: string;
  baths?: string;
  category: string;
  overview: string;
  status: string;
  featured?: boolean;
}

export const properties: Property[] = [
  {
    slug: "premium-3bhk-apartment-vijay-nagar",
    image: property1,
    gallery: [property1, property2, property3, property4, hero1],
    title: "Premium 3BHK Apartment",
    location: "Vijay Nagar, Indore",
    address: "Premium 3BHK Apartment, Vijay Nagar, Indore, Madhya Pradesh 452010",
    price: "₹85 Lacs",
    type: "For Sale",
    area: "1650 Sqft",
    beds: "3 BHK",
    baths: "2",
    category: "Residential",
    status: "For Sale",
    overview: "Spacious 3 BHK apartment with modern amenities, premium finishes, and ample natural light. Prime location with easy access to schools, hospitals, and markets. Gated society with 24/7 security and parking.",
    featured: true,
  },
  {
    slug: "residential-plot-super-corridor",
    image: property2,
    gallery: [property2, property1, property3, property4],
    title: "Residential Plot - Super Corridor",
    location: "Super Corridor, Indore",
    address: "Residential Plot, Super Corridor, Indore, Madhya Pradesh 452010",
    price: "₹45 Lacs",
    type: "For Sale",
    area: "2000 Sqft",
    category: "Plot",
    status: "For Sale",
    overview: "Corner plot in the fast-developing Super Corridor area. Clear title, RERA registered. Ideal for building your dream home or long-term investment. Excellent connectivity to Bypass and airport road.",
    featured: true,
  },
  {
    slug: "commercial-office-space-scheme-78",
    image: property3,
    gallery: [property3, property4, property1, property2],
    title: "Commercial Office Space",
    location: "Scheme No. 78, Indore",
    address: "Commercial Office Space, Scheme No. 78, Indore, Madhya Pradesh 452010",
    price: "₹1.2 Cr",
    type: "For Sale",
    area: "3500 Sqft",
    category: "Commercial",
    status: "For Sale",
    overview: "Premium commercial office space in Scheme No. 78 with modern facade and ample parking. Suitable for corporate office, clinic, or showroom. Prime visibility and professional infrastructure.",
    featured: true,
  },
  {
    slug: "luxury-farm-house-rau-pithampur",
    image: property4,
    gallery: [property4, hero2, property1, property3, property2],
    title: "Luxury Farm House",
    location: "Rau-Pithampur Road, Indore",
    address: "Luxury Farm House, Rau-Pithampur Road, Indore, Madhya Pradesh 453331",
    price: "₹2.5 Cr",
    type: "For Sale",
    area: "5000 Sqft",
    beds: "4 BHK",
    baths: "3",
    category: "Farm House",
    status: "For Sale",
    overview: "Spacious 4 BHK luxury farmhouse with modern amenities, parking, and garden. Peaceful location with easy access to city. Ideal for large families or weekend retreat. Bore and power backup included.",
    featured: true,
  },
  {
    slug: "2bhk-flat-scheme-54",
    image: property1,
    gallery: [property1, property2],
    title: "2BHK Flat - Scheme 54",
    location: "Scheme No. 54, Indore",
    address: "2BHK Flat, Scheme No. 54, Indore, Madhya Pradesh 452010",
    price: "₹55 Lacs",
    type: "For Sale",
    area: "1200 Sqft",
    beds: "2 BHK",
    baths: "2",
    category: "Residential",
    status: "For Sale",
    overview: "Compact 2 BHK flat in a well-maintained society. Ideal for small families or first-time buyers. Good connectivity and social infrastructure nearby.",
  },
  {
    slug: "commercial-plot-ab-road",
    image: property2,
    gallery: [property2, property3],
    title: "Commercial Plot - AB Road",
    location: "AB Road, Indore",
    address: "Commercial Plot, AB Road, Indore, Madhya Pradesh 452010",
    price: "₹1.8 Cr",
    type: "For Sale",
    area: "3000 Sqft",
    category: "Commercial",
    status: "For Sale",
    overview: "Commercial plot on AB Road with high visibility and footfall. Clear title, suitable for showroom, retail, or commercial building. Excellent appreciation potential.",
  },
  {
    slug: "shop-central-mall-mg-road",
    image: property3,
    gallery: [property3, property1],
    title: "Shop in Central Mall",
    location: "MG Road, Indore",
    address: "Shop, Central Mall, MG Road, Indore, Madhya Pradesh 452001",
    price: "₹95 Lacs",
    type: "For Sale",
    area: "800 Sqft",
    category: "Commercial",
    status: "For Sale",
    overview: "Ready-to-move shop in a prime mall on MG Road. High footfall location. Ideal for retail, F&B, or services. Lease or outright sale available.",
  },
  {
    slug: "villa-pipliyahana",
    image: property4,
    gallery: [property4, property1, property2],
    title: "Villa - Pipliyahana",
    location: "Pipliyahana, Indore",
    address: "Luxury Villa, Pipliyahana, Indore, Madhya Pradesh 452010",
    price: "₹1.5 Cr",
    type: "For Sale",
    area: "2800 Sqft",
    beds: "4 BHK",
    baths: "3",
    category: "Residential",
    status: "For Sale",
    overview: "Spacious 4 BHK villa with modern amenities, parking, and garden. Prime location with easy access to schools and markets. Gated community with security.",
  },
];

export function getPropertyBySlug(slug: string): Property | undefined {
  return properties.find((p) => p.slug === slug);
}

export function getFeaturedProperties(): Property[] {
  return properties.filter((p) => p.featured);
}

export function getRelatedProperties(currentSlug: string, limit = 3): Property[] {
  return properties.filter((p) => p.slug !== currentSlug).slice(0, limit);
}
