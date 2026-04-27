"use server";

import { CheckoutSchemaType } from "@/schemas/checkout.schems";
import { getMyToken } from "@/utilities";

export async function onlinePayment(
  productId: string,
  url: string = process.env.NEXTAUTH_URL!,
  formValues: CheckoutSchemaType,
) {
  const token = await getMyToken();
  if (!token) {
  throw new Error("No token found");}

  const res = await fetch(
    `https://ecommerce.routemisr.com/api/v1/orders/checkout-session/${productId}?url=${url}`,
    {
      method: "POST",
      headers: {
        token: token,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({shippingAddress: formValues})
    },
  );
  const data = await res.json()
  return data
}
