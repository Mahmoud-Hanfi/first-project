"use server";

import { getMyToken } from "@/utilities";

export async function addToWishList(productId: string) {
  const token = await getMyToken();
  const res = await fetch(
    `https://ecommerce.routemisr.com/api/v1/wishlist

`,
    {
      method: "POST",
      headers: {
        token: token as string,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ productId: productId }),
    },
  );
  const data = await res.json();
  return data;
}

export async function getLoggedWishList() {
  const token = await getMyToken();
  const res = await fetch(
    `https://ecommerce.routemisr.com/api/v1/wishlist

`,
    {
      method: "GET",
      headers: {
        token: token as string,
        "Content-Type": "application/json",
      },
    },
  );
  const data = await res.json();
  return data;
}

export async function removeProductFromWishList(productId: string) {
  const token = await getMyToken();
  const res = await fetch(
    `https://ecommerce.routemisr.com/api/v1/wishlist/${productId}

`,
    {
      method: "DELETE",
      headers: {
        token: token as string,
        "Content-Type": "application/json",
      },
    },
  );
  const data = await res.json();
  return data;
}
