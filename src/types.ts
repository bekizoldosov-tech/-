export interface Product {
  id: string;
  nameKg: string;
  nameRu: string;
  category: "ethno" | "modern" | "capsule" | "accessories";
  priceSom: number;
  image: string;
  descriptionKg: string;
  descriptionRu: string;
  sizes: string[];
  specsKg: string[];
  specsRu: string[];
  rating: number;
  reviewsCount: number;
  isBestSeller?: boolean;
}

export interface CustomGarmentConfig {
  baseColor: { nameKg: string; nameRu: string; hex: string };
  pattern: { nameKg: string; nameRu: string; key: string; svgPath: string };
  location: "chest" | "back" | "collar" | "cuffs";
  size: string;
  fabricType: string;
}

export interface CartItem {
  cartId: string; // unique ID generated for combination of product + size + custom preferences
  product: Product;
  selectedSize: string;
  quantity: number;
  isCustom?: boolean;
  customConfig?: CustomGarmentConfig;
}

export interface UserReview {
  id: string;
  userName: string;
  rating: number;
  comment: string;
  date: string;
  lang: "kg" | "ru";
}

export interface Dictionary {
  storeName: string;
  slogan: string;
  allProducts: string;
  categoryEthno: string;
  categoryModern: string;
  categoryCapsule: string;
  categoryAccessories: string;
  searchPlaceholder: string;
  filterAll: string;
  personalStylist: string;
  stylistGreeting: string;
  stylistPlaceholder: string;
  cartTitle: string;
  addCart: string;
  addedToCart: string;
  emptyCart: string;
  subtotal: string;
  total: string;
  checkoutBtn: string;
  sizeSelect: string;
  specifications: string;
  reviews: string;
  writeReview: string;
  ratingLabel: string;
  yourName: string;
  commentPlaceholder: string;
  submitReview: string;
  bestseller: string;
  customBuilderTitle: string;
  customBuilderDesc: string;
  baseColorLabel: string;
  patternLabel: string;
  placementLabel: string;
  sizeLabel: string;
  addToCartCustom: string;
  whatsappMessageHeader: string;
  orderSuccessMessage: string;
  orderFormName: string;
  orderFormPhone: string;
  orderFormDelivery: string;
  placedViaWhatsApp: string;
  simulatedCheckout: string;
}
