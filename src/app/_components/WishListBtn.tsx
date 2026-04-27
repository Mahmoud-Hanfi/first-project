"use client";
import { addToWishList } from "@/actions/wishlist.action";
import { WishListContext } from "@/Context/WishLIstContext";
import React from "react";
import { CiHeart } from "react-icons/ci";
import { toast } from "sonner";

export default function WishListBtn({ id }: { id: string }) {
  const contextWith = React.useContext(WishListContext);
    if (!contextWith) {
      throw new Error("Not Exist");
    }
    const { setnumberOfWithList, numberOfWithList } = contextWith;
  async function addProductt() {
    const res = await addToWishList(id);
    if (res.message === "success") {
      toast.success(res.message, { position: "top-center", duration: 2000 });
    } else {
      toast.error(res.message, { position: "top-center", duration: 2000 });
    }
  }
  return (
    <button
      onClick={(e) => {
        e.preventDefault();
        addProductt();
        setnumberOfWithList(numberOfWithList + 1);
      }}
      className="heart w-8 h-8 rounded-full bg-white border shadow-sm flex justify-center items-center"
    >
      <CiHeart className="text-[#4A5565] hover:text-[#FB2C36]  size-5" />
    </button>
  );
}


