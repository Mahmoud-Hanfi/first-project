"use client";

import { useState } from "react";
import { productType } from "@/api/types/routemisr.types";
import { IoFolderOpen } from "react-icons/io5";
import { FaStar } from "react-icons/fa6";
import { FaTruck } from "react-icons/fa";
import { FaCheck } from "react-icons/fa6";

export default function ProductTabs({
  product,
}: {
  product: productType | undefined;
}) {
  const [activeTab, setActiveTab] = useState<
    "description" | "reviews" | "Shipping"
  >("description");

  return (
    <div className="w-[90%] md:w-[80%] mx-auto mt-10">
      {/* NAV / TABS HEADER */}
      <div className="flex gap-6 border-b">
        <button
          onClick={() => setActiveTab("description")}
          className={`flex items-center gap-2 pb-3 transition ${
            activeTab === "description"
              ? "border-b-2 border-[#16A34A] text-[#16A34A]"
              : "text-gray-500"
          }`}
        >
          <IoFolderOpen />
          <span>Product Details</span>
        </button>

        <button
          onClick={() => setActiveTab("reviews")}
          className={`flex items-center gap-2 pb-3 transition ${
            activeTab === "reviews"
              ? "border-b-2 border-[#16A34A] text-[#16A34A]"
              : "text-gray-500"
          }`}
        >
          <FaStar />
          Reviews
        </button>

        <button
          onClick={() => setActiveTab("Shipping")}
          className={`flex items-center gap-2 pb-3 transition ${
            activeTab === "Shipping"
              ? "border-b-2 border-[#16A34A] text-[#16A34A]"
              : "text-gray-500"
          }`}
        >
          <FaTruck />
          Shipping & Returns
        </button>
      </div>

      {/* CONTENT */}
      <div className="mt-6">
        {activeTab === "description" && (
          <div className="text-sm md:text-base leading-7 text-gray-700">
            <h2 className="my-2 font-semibold text-[18px] text-[#101828]">
              About this Product
            </h2>
            <h3 className="text-[#4A5565] font-medium text-[16px]">
              {product?.description}
            </h3>
            <div className="flex gap-3">
              <div className="left-side w-[50%] bg-[#F9FAFB] p-3 rounded-md my-4">
                <h3 className="my-2 text-[#101828] font-medium text-[16px]">
                  Product Information
                </h3>
                <div className="flex justify-between items-center">
                  <p className="text-[#6A7282] font-medium text-[14px]">
                    Category
                  </p>
                  <p className="text-[#101828] font-medium text-[14px]">
                    {product?.title}
                  </p>
                </div>
                <div className="flex justify-between items-center">
                  <p className="text-[#6A7282] font-medium text-[14px]">
                    Subcategory
                  </p>
                  <p className="text-[#101828] font-medium text-[14px]">
                    {product?.subcategory?.map((item) => item.name).join(", ")}
                  </p>
                </div>
                <div className="flex justify-between items-center">
                  <p className="text-[#6A7282] font-medium text-[14px]">Brand</p>
                  <p className="text-[#101828] font-medium text-[14px]">
                    {product?.brand?.name}
                  </p>
                </div>
                <div className="flex justify-between items-center">
                  <p className="text-[#6A7282] font-medium text-[14px]">
                    Items Sold
                  </p>
                  <p className="text-[#101828] font-medium text-[14px]">{`${product?.sold}+sold`}</p>
                </div>
              </div>
              <div className="right-side w-[50%] bg-[#F9FAFB] p-3 rounded-md my-4">
                <h3 className="my-2 text-[#101828] font-medium text-[16px]">
                  Key Features
                </h3>
                <div className="flex gap-3 items-center">
                  <FaCheck className="text-[#16A34A]" />

                  <p className="text-[#4A5565] font-medium text-[14px]">
                    Premium Quality Product
                  </p>
                </div>

                <div className="flex gap-3 items-center">
                  <FaCheck className="text-[#16A34A]" />

                  <p className="text-[#4A5565] font-medium text-[14px]">
                    100% Authentic Guarantee
                  </p>
                </div>

                <div className="flex gap-3 items-center">
                  <FaCheck className="text-[#16A34A]" />
                  <p className="text-[#4A5565] font-medium text-[14px]">
                    Fast & Secure Packaging
                  </p>
                </div>

                <div className="flex gap-3 items-center">
                  <FaCheck className="text-[#16A34A]" />
                  <p className="text-[#4A5565] font-medium text-[14px]">
                    Quality Tested
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === "reviews" && (
          <div>
            <p className="text-gray-600">Reviews will appear here...</p>
          </div>
        )}
        {activeTab === "Shipping" && (
          <div className="text-sm md:text-base leading-7 text-gray-700">
            {product?.title}
          </div>
        )}
      </div>
    </div>
  );
}
