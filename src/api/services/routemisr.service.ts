import { categoryType, productType } from "../types/routemisr.types";

export async function getAllProducts(): Promise<productType[] | undefined> {
  try {
    const res = await fetch(`https://ecommerce.routemisr.com/api/v1/products`);
    const data = await res.json();
    return data.data;
  } catch (err) {
    return undefined;
  }
}

export async function getProductDetails(id : string): Promise<productType | undefined> {
  try {
    const res = await fetch(
      `https://ecommerce.routemisr.com/api/v1/products/${id}`,
    );
    const data = await res.json();
    return data.data;
  } catch (err) {
    return undefined;
  }
}

export async function getAllCategories(): Promise<categoryType[] | undefined> {
    try {
      const res = await fetch(
        `https://ecommerce.routemisr.com/api/v1/categories`
      );
      const data = await res.json();
      return data.data;
    } catch (err) {
      return undefined;
    }
  }