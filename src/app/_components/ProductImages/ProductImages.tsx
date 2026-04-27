"use client";

import { useState } from "react";

export default function ProductImages({
  images,
}: {
  images: string[];
}) {
  const [activeImage, setActiveImage] = useState(images[0]);

  return (
    <div className="w-full h-[644.53px]  md:w-1/4 p-4  shadow-lg rounded-lg sticky">
      
      <div className=" mb-4 overflow-hidden">
        <img
          src={activeImage}
          alt="product"
          className="w-full h-[469.08px] object-cover"
        />
      </div>

      <div className="flex gap-2 overflow-x-auto custom-scroll">
        {images.map((img, index) => (
          <img
            key={index}
            src={img}
            onClick={() => setActiveImage(img)}
            className={`w-25 h-[133.45px] object-cover rounded-md cursor-pointer border-2 ${
              activeImage === img
                ? "border-[#16A34A]"
                : "border-transparent"
            }`}
          />
        ))}
      </div>
    </div>
  );
}