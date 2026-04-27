import React from "react";
import { FaLayerGroup } from "react-icons/fa6";
import HomeCategories from "../_components/HomeCategories/HomeCategories";
import UnderPage from "../_components/UnderPage/UnderPage";

export default function categories() {
  return (
    <>
      <div className="bg-gradient-to-r from-[#16A34A] via-[#22C55E] to-[#4ADE80] py-20 px-6 md:px-28 ">
        <div className="flex items-center gap-5">
          <div className="relative">
            <div className="absolute -inset-1  rounded-xl"></div>

            <div className="relative bg-white/20 backdrop-blur-md p-3 rounded-[16px]">
              <div className="w-12 h-12 flex items-center justify-center">
                <FaLayerGroup className="text-white w-[34.83px] h-[30.58px]" />
              </div>
            </div>
          </div>

          <div>
            <h2 className="text-white font-bold text-[36px] leading-tight">
              All Categories
            </h2>

            <h3 className="text-[#D2F2DE]  font-lg mt-1">
              Explore our complete product collection
            </h3>
          </div>
        </div>
      </div>
      <HomeCategories showTitleCategories={false} />

      <UnderPage />
    </>
  );
}
