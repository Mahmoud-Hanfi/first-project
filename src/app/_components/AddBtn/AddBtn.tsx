"use client";
import { addToCart } from "@/actions/cart.action";
import { CartContext } from "@/Context/CartContext";
import React, { useState } from "react";
import { FaPlus, FaCheck } from "react-icons/fa6";
import { toast } from "sonner";

export default function AddBtn({
  classes,
  id,
}: {
  classes: string;
  id: string;
}) {
  const [added, setAdded] = useState(false);

  const context = React.useContext(CartContext);

  if(!context){throw new Error("Not Exist")}

  const { numberOfCartItem, setnumberOfCartItem } = context;

  async function addProduct() {
    const res = await addToCart(id);

    if (res.status === "success") {
      toast.success(res.message, { position: "top-center", duration: 2000 });

      setnumberOfCartItem(numberOfCartItem + 1);

      setAdded(true);

      setTimeout(() => {
        setAdded(false);
      }, 2000);
    } else {
      toast.error(res.message, { position: "top-center", duration: 2000 });
    }
  }

  return (
    <button
      onClick={(e) => {
        e.preventDefault();
        addProduct();
      }}
      className={classes}
    >
      {added ? <FaCheck /> : <FaPlus />}
    </button>
  );
}
