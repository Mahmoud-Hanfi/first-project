import React from "react";
import { FaBoxOpen } from "react-icons/fa6";
import Featured from "../_components/FeatProducts/Featured";

export default function shop() {
  return (
    <>
      <div className="bg-gradient-to-r from-[#16A34A] via-[#22C55E] to-[#4ADE80] py-20 px-6 md:px-28 ">
        <div className="flex items-center gap-5">
          <div className="relative">
            <div className="absolute -inset-1  rounded-xl"></div>

            <div className="relative bg-white/20 backdrop-blur-md p-3 rounded-[16px]">
              <div className="w-12 h-12 flex items-center justify-center">
                <FaBoxOpen className="text-white w-[34.83px] h-[30.58px]" />
              </div>
            </div>
          </div>

          <div>
            <h2 className="text-white font-bold text-[36px] leading-tight">
              All Products
            </h2>

            <h3 className="text-[#D2F2DE]  font-lg mt-1">
              Explore our complete product collection
            </h3>
          </div>
        </div>
      </div>

      <Featured showTitle={false} showCount={true} />
    </>
  );
}
