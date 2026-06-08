export interface Pack {
  id: number;
  name: string;
  description: string;
  price: number;
  oldPrice: number;
  rawPriceLabel: string;
  shippingCost: number;
  badge?: string;
  itemsCount: number;
}

export interface OrderData {
  id: string; // e.g., #CO-6284
  name: string;
  phone: string;
  department: string;
  city: string;
  address: string;
  notes?: string;
  sizeSelected: string;
  packId: number;
  paymentMethod: "cod" | "nequi";
  status: "procesando" | "preparando" | "en_camino" | "entregado";
  date: string;
  total: number;
}

export interface SizeInfo {
  label: string;
  age: string;
  weightRange: string;
  heightRange: string;
}

export interface Review {
  id: string;
  author: string;
  location: string;
  rating: number;
  comment: string;
  date: string;
  avatarColor: string;
  verified: boolean;
  sizeBought: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}
