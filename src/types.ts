export interface ColorSwatch {
  name: string;
  hex: string;
  primary: string;
  secondary: string;
  accent: string;
  highlight: string;
}

export type ProductCategory = 
  | "Shop the Season"
  | "Men's"
  | "Women's"
  | "Footwear"
  | "Bags & Gear"
  | "Trending"
  | "About";

export type SilhouetteType = 
  | "jacket"
  | "runner"
  | "pant"
  | "tee"
  | "pack"
  | "vest"
  | "short"
  | "trail-shoe";

export interface Product {
  id: string;
  name: string;
  brand: string;
  subtitle: string;
  price: number;
  silhouette: SilhouetteType;
  category: ProductCategory;
  secondaryCategories: string[];
  gender: "Men" | "Women" | "Kids" | "Unisex";
  rating: number;
  reviewsCount: number;
  tag?: string;
  isTrending?: boolean;
  colors: ColorSwatch[];
  sizes: string[];
  description: string;
  features: string[];
  specs: {
    material: string;
    weight: string;
    weatherproofing: string;
    fit: string;
  };
  amazonUrl?: string;
}

export interface CartItem {
  id: string;
  productId: string;
  name: string;
  brand: string;
  price: number;
  silhouette: SilhouetteType;
  selectedColor: ColorSwatch;
  selectedSize: string;
  quantity: number;
}

export interface MotiveUser {
  email: string;
  isMember: boolean;
  memberId?: string;
  passTier?: "ALL ACCESS" | "FOUNDING ATHLETE";
  discountPercent?: number;
  joinedDate?: string;
}
