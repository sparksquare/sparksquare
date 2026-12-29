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

export const products: Product[] = [];

export const categories = ["Cows", "Goats", "Half Beef", "Full Beef"] as const;
