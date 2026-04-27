import React from "react";
import { FaTruck } from "react-icons/fa";
import { FaShieldAlt } from "react-icons/fa";
import { FaArrowRotateLeft } from "react-icons/fa6";
import { BsHeadset } from "react-icons/bs";

export default function UnderSlider() {
  return (
    <>
      <section className="py-8 bg-[#F9FAFB] max-w-full mx-auto px-4 md:px-28 flex flex-wrap gap-4">
        <div className="flex gap-4 items-center border w-full sm:w-[calc(50%-8px)] lg:w-[calc(25%-12px)] rounded-[12px] p-4 bg-white shadow-sm hover:shadow-md">
          <div className="left bg-[#FEF2F2] w-12 h-12 flex items-center justify-center rounded-full">
            <span className="">
              <FaTruck className="text-[#2B7FFF] w-12 h-5 " />
            </span>
          </div>
          <div className="right">
            <h3 className="text-[14px] font-semibold">Free Shipping</h3>
            <h4 className="text-[12px] text-[#6A7282] font-semibold">
              On orders over 500 EGP
            </h4>
          </div>
        </div>

        <div className="flex gap-4 items-center border w-full sm:w-[calc(50%-8px)] lg:w-[calc(25%-12px)] rounded-[12px] p-4 bg-white shadow-sm hover:shadow-md">
          <div className="left bg-[#ECFDF5] w-12 h-12 flex items-center justify-center rounded-full">
            <span className="">
              <FaShieldAlt className="text-[#00BC7D] w-12 h-5 " />
            </span>
          </div>
          <div className="right">
            <h3 className="text-[14px] font-semibold">Secure Payment</h3>
            <h4 className="text-[12px] text-[#6A7282] font-semibold">
              100% secure transactions
            </h4>
          </div>
        </div>

        <div className="flex gap-4 items-center border w-full sm:w-[calc(50%-8px)] lg:w-[calc(25%-12px)] rounded-[12px] p-4 bg-white shadow-sm hover:shadow-md">
          <div className="left bg-[#FFF7ED] w-12 h-12 flex items-center justify-center rounded-full">
            <span className="">
              <FaArrowRotateLeft className="text-[#FF6900] w-12 h-5 " />
            </span>
          </div>
          <div className="right">
            <h3 className="text-[14px] font-semibold">Easy Returns</h3>
            <h4 className="text-[12px] text-[#6A7282] font-semibold">
              14-day return policy
            </h4>
          </div>
        </div>

        <div className="flex gap-4 items-center border w-full sm:w-[calc(50%-8px)] lg:w-[calc(25%-12px)] rounded-[12px] p-4 bg-white shadow-sm hover:shadow-md">
          <div className="left bg-[#FAF5FF] w-12 h-12 flex items-center justify-center rounded-full">
            <span className="">
              <BsHeadset className="text-[#AD46FF] w-12 h-5 " />
            </span>
          </div>
          <div className="right">
            <h3 className="text-[14px] font-semibold">24/7 Support</h3>
            <h4 className="text-[12px] text-[#6A7282] font-semibold">
              Dedicated support team
            </h4>
          </div>
        </div>
      </section>
    </>
  );
}
