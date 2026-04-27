"use client";
import { getLoggedWishList } from "@/actions/wishlist.action";
import { createContext, ReactNode, useEffect, useState } from "react";

export const WishListContext = createContext({numberOfWithList : 0 , setnumberOfWithList(num : number){}});

export default function WishListContextProvider({ children } : {children : ReactNode}) {
  const [numberOfWithList, setnumberOfWithList] = useState(0);
  async function getUserWishList() {
    const res = await getLoggedWishList();
    console.log("data from wish context", res.count);
    let sum = res.count;
    console.log("summmmmmmmmmmm", sum);
    setnumberOfWithList(sum);
  }
  useEffect(() => {
    getUserWishList();
  }, []);

  return (
    <WishListContext.Provider value={{ numberOfWithList, setnumberOfWithList }}>
      {children}
    </WishListContext.Provider>
  );
}
