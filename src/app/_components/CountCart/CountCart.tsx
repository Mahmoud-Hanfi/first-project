"use client";

import { useState } from "react";

export default function CountCart({ quantity }: { quantity: number }) {
  const [count, setCount] = useState(quantity);
  
  return (
    <div className="flex items-center gap-3 border rounded-md w-[120px] h-[40px] justify-center">
      <button
        onClick={() => setCount((prev) => Math.max(1, prev - 1))}
      >
        -
      </button>

      <span>{count}</span>

      <button
        onClick={() => setCount((prev) => prev + 1)}
      >
        +
      </button>
    </div>
  );
}