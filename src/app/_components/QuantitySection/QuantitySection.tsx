"use client";

import { useState } from "react";

export default function QuantitySection({ price }: { price: number }) {
  const [quantity, setQuantity] = useState(1);

  return (
    <>
      <div className="my-5">
        <h5 className="mb-2 font-medium">Quantity</h5>

        <div className="flex items-center justify-center gap-3 text-[#E5E7EB] border rounded-md text-lg w-[172px] h-[52px] ">
          <button
            onClick={() => setQuantity((prev) => Math.max(1, prev - 1))}
            className="px-4 py-2 text-[#4A5565]"
          >
            -
          </button>

          <span className="text-lg font-bold text-[#4A5565]">{quantity}</span>

          <button
            onClick={() => setQuantity((prev) => prev + 1)}
            className="px-4 py-2 text-[#4A5565] "
          >
            +
          </button>
        </div>
      </div>

      <div className="flex justify-between items-center border p-4 rounded-md">
        <h3>Total Price:</h3>
        <h3 className="text-2xl font-bold text-[#16A34A]">
          {price * quantity} EGP
        </h3>
      </div>
    </>
  );
}