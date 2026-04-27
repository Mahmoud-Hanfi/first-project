import { productType } from "@/api/types/routemisr.types";

export interface cartData {
  cartOwner: string;
  createdAt: string;
  products: product[];
  totalCartPrice: number;
  updatedAt: string;
  __v: number;
  _id: string;
}
export interface product {
  count: number;
  _id: string;
  price: number;
  product: productType;
}
