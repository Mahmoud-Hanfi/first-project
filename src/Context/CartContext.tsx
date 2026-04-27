"use client";
import { getLoggedUserCart } from "@/actions/cart.action";
import { product } from "@/app/cart/cart.type";
import { createContext, useEffect, useState, ReactNode } from "react";

export const CartContext = createContext({numberOfCartItem : 0 ,setnumberOfCartItem(num : number){} });

export default function CartContextProvider({ children } : {children : ReactNode}) {
    const [numberOfCartItem, setnumberOfCartItem] = useState(0)
  async function getUserCart() {
    try {
        const res = await getLoggedUserCart();
    console.log("data fron cart context", res.data.products);

    let sum = 0;
    res.data.products.forEach((product : product) => {
      sum += product.count;
    });
    setnumberOfCartItem(sum)
    } catch (err : unknown) {
       if(err instanceof Error){
        console.log(err.message);
        
       }
    }
  }
  useEffect(() => {
    getUserCart();
  }, []);

  return <CartContext.Provider value={{setnumberOfCartItem,numberOfCartItem}}>{children}</CartContext.Provider>;
}
