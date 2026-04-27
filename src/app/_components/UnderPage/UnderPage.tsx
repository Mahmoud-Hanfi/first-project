import { BsHeadset } from "react-icons/bs";
import { FaShieldAlt } from "react-icons/fa";
import { FaArrowRotateLeft, FaTruck } from "react-icons/fa6";

import React from 'react'

export default function UnderPage() {
  return <section className=" h-[98px] bg-[#F0FDF4] max-w-full  px-4 md:px-28 flex flex-wrap gap-4">
        <div className="flex gap-4 items-center  w-full sm:w-[calc(50%-8px)] lg:w-[calc(25%-12px)]    ">
          <div className="left bg-[#DCFCE7] w-12 h-12 flex items-center justify-center rounded-full">
            <span className="">
              <FaTruck className="text-[#16A34A] w-12 h-5 " />
            </span>
          </div>
          <div className="right">
            <h3 className="text-[14px] font-semibold">Free Shipping</h3>
            <h4 className="text-[12px] text-[#6A7282] font-semibold">
              On orders over 500 EGP
            </h4>
          </div>
        </div>

        <div className="flex gap-4 items-center  w-full sm:w-[calc(50%-8px)] lg:w-[calc(25%-12px)]    ">
          <div className="left bg-[#DCFCE7] w-12 h-12 flex items-center justify-center rounded-full">
            <span className="">
              <FaShieldAlt className="text-[#16A34A] w-12 h-5 " />
            </span>
          </div>
          <div className="right">
            <h3 className="text-[14px] font-semibold">Secure Payment</h3>
            <h4 className="text-[12px] text-[#6A7282] font-semibold">
              100% secure transactions
            </h4>
          </div>
        </div>

        <div className="flex gap-4 items-center w-full sm:w-[calc(50%-8px)] lg:w-[calc(25%-12px)]    ">
          <div className="left bg-[#DCFCE7] w-12 h-12 flex items-center justify-center rounded-full">
            <span className="">
              <FaArrowRotateLeft className="text-[#16A34A] w-12 h-5 " />
            </span>
          </div>
          <div className="right">
            <h3 className="text-[14px] font-semibold">Easy Returns</h3>
            <h4 className="text-[12px] text-[#6A7282] font-semibold">
              14-day return policy
            </h4>
          </div>
        </div>

        <div className="flex gap-4 items-center  w-full sm:w-[calc(50%-8px)] lg:w-[calc(25%-12px)]    ">
          <div className="left bg-[#DCFCE7] w-12 h-12 flex items-center justify-center rounded-full">
            <span className="">
              <BsHeadset className="text-[#16A34A] w-12 h-5 " />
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
}
