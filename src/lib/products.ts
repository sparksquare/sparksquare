export type Product = {
  id: string;
  slug: string;
  name: string;
  category: "Cows" | "Goats" | "Half Beef" | "Full Beef";
  description: string;
  price: number | null;
  priceLabel?: string;
  image: string;
  imageAlt: string;
  availability: "Available" | "Unavailable";
  stock: number;
  kind: "individual" | "group" | "beef";
  breed?: string;
  age?: string;
  sex?: string;
  weight?: string;
  identification?: string;
  hangingWeight?: string;
  packagedWeight?: string;
  processing?: string;
};

export const beefProducts: Product[] = [
  {
    id: "beef-half-cow",
    slug: "half-cow",
    name: "Half Cow",
    category: "Half Beef",
    description: "A fixed-price half cow beef package. Final package and fulfillment details are confirmed by Spark Square Farms.",
    price: 950,
    priceLabel: "Fixed package price",
    image: "/images/beef-half.jpg",
    imageAlt: "Representative packaged beef selection",
    availability: "Available",
    stock: 1,
    kind: "beef",
  },
  {
    id: "beef-half-steer",
    slug: "half-steer",
    name: "Half Steer",
    category: "Half Beef",
    description: "A fixed-price half steer beef package. Final package and fulfillment details are confirmed by Spark Square Farms.",
    price: 1150,
    priceLabel: "Fixed package price",
    image: "/images/beef-half.jpg",
    imageAlt: "Representative packaged beef selection",
    availability: "Available",
    stock: 1,
    kind: "beef",
  },
  {
    id: "beef-whole-cow",
    slug: "whole-cow",
    name: "Whole Cow",
    category: "Full Beef",
    description: "A fixed-price whole cow beef package. Final package and fulfillment details are confirmed by Spark Square Farms.",
    price: 1800,
    priceLabel: "Fixed package price",
    image: "/images/beef-full.jpg",
    imageAlt: "Representative packaged beef selection",
    availability: "Available",
    stock: 1,
    kind: "beef",
  },
  {
    id: "beef-whole-steer",
    slug: "whole-steer",
    name: "Whole Steer",
    category: "Full Beef",
    description: "A fixed-price whole steer beef package. Final package and fulfillment details are confirmed by Spark Square Farms.",
    price: 2200,
    priceLabel: "Fixed package price",
    image: "/images/beef-full.jpg",
    imageAlt: "Representative packaged beef selection",
    availability: "Available",
    stock: 1,
    kind: "beef",
  },
];

export const products: Product[] = [...beefProducts];

export const categories = ["Cows", "Goats", "Half Beef", "Full Beef"] as const;
