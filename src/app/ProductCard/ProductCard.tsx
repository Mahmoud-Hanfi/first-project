

import { productType } from "@/api/types/routemisr.types";
import { Button } from "@base-ui/react";
import Link from "next/link";
import React from "react";
import { FaPlus } from "react-icons/fa6";
import AddBtn from "../_components/AddBtn/AddBtn";
import { IoMdStar } from "react-icons/io";
import { CiHeart } from "react-icons/ci";
import { TfiReload } from "react-icons/tfi";
import { LiaEyeSolid } from "react-icons/lia";
import WishListBtn from "../_components/WishListBtn";

export default function ProductCard({ product }: { product: productType }) {
  return (
    <div className="h-full">
      <div
        className="relative border rounded-xl p-3 flex flex-col gap-3 h-full bg-white
        hover:-translate-y-2 hover:shadow-xl 
        transition duration-300 ease-in-out"
      >
        <img
          src={product.imageCover}
          alt={product.title}
          className="w-full h-40 sm:h-44 object-contain"
        />

        <h2 className="text-xs text-gray-500">{product.category.name}</h2>

        <h3 className="text-sm sm:text-base line-clamp-2 min-h-11 cursor-pointer hover:text-[#16A34A] transition">
          {product.title}
        </h3>

        <div className="flex items-center gap-2">
          <div className="flex items-center">
            {[1, 2, 3, 4, 5].map((star) => (
              <IoMdStar
                key={star}
                className={`text-sm md:text-2xl ${
                  star <= Math.round(product?.ratingsAverage || 0)
                    ? "text-yellow-400"
                    : "text-gray-300"
                }`}
              />
            ))}
          </div>

          <span className="text-[9px] md:text-xs whitespace-nowrap">
            {product?.ratingsAverage} ({product?.ratingsQuantity} reviews)
          </span>
        </div>

        <div className="mt-auto flex justify-between items-center min-h-11.25">
          {product.priceAfterDiscount ? (
            <div className="flex gap-2 items-center flex-wrap">
              <span className="text-[#16A34A] text-sm sm:text-lg font-bold">
                {product.priceAfterDiscount} EGP
              </span>
              <span className="line-through text-xs sm:text-sm text-gray-500">
                {product.price} EGP
              </span>
            </div>
          ) : (
            <div className="text-sm sm:text-lg font-bold">
              {product.price} EGP
            </div>
          )}

          <AddBtn
            id={product.id}
            classes="text-white text-xs sm:text-sm bg-[#16A34A] rounded-full w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center cursor-pointer hover:bg-[#15803D] transition"
            
          />
        </div>
        <div className="icon-card absolute top-[10px] right-[10px] flex flex-col gap-3 w-[32px] h-[112px]">
          <WishListBtn id={product.id}/>
          <div className="heart  w-[32px] h-[32px] rounded-full bg-white border shadow-sm flex justify-center items-center">
            <TfiReload className="text-[#4A5565] hover:text-[#16A34A]  size-5" />
          </div>
          <div className="heart  w-[32px] h-[32px] rounded-full bg-white border shadow-sm flex justify-center items-center">
            <LiaEyeSolid className="text-[#4A5565] hover:text-[#16A34A]  size-5" />
          </div>
        </div>
      </div>
    </div>
  );
}
