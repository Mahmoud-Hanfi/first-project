import { getProductDetails } from "@/api/services/routemisr.service";
import { productType } from "@/api/types/routemisr.types";
import { CiStar } from "react-icons/ci";
import { GoDotFill } from "react-icons/go";
import { FaCartShopping, FaTruck } from "react-icons/fa6";
import { IoIosFlash } from "react-icons/io";
import { CiHeart } from "react-icons/ci";
import { FaShareNodes } from "react-icons/fa6";
import { FaTruckFast } from "react-icons/fa6";
import { FaArrowRotateLeft } from "react-icons/fa6";
import { FaShieldAlt } from "react-icons/fa";
import { IoMdShare } from "react-icons/io";
import { IoMdStar } from "react-icons/io";
import ProductTabs from "@/app/_components/ProductTabs/ProductTabs";
import React from "react";
import QuantitySection from "@/app/_components/QuantitySection/QuantitySection";
import ProductImages from "@/app/_components/ProductImages/ProductImages";

import { getAllProducts } from "@/api/services/routemisr.service";
import ProductsSlider from "@/app/_components/ProductSlider/ProductsSlider";
import { BsHeadset } from "react-icons/bs";
import AddBtn from "@/app/_components/AddBtn/AddBtn";
import UnderPage from "@/app/_components/UnderPage/UnderPage";
export default async function Productdetails(props: {
  params: Promise<{ id: string }>;
}) {
  const params = await props.params;
  const id = params.id;

  const myProduct = await getProductDetails(id);

  // المنتجات اللي راجعه وهتتعرض في الslider وهيبقوا 9 منتجات
  const allProducts = await getAllProducts();
  const limitedProducts = allProducts?.slice(0, 10);

  const relatedProducts = allProducts
    ?.filter((p) => p.category?._id === myProduct?.category?._id)
    ?.slice(0, 10);
  return (
    <div className="min-h-screen">
      <div className="w-[90%] md:w-[80%] mx-auto my-10 flex flex-col md:flex-row gap-8">
        {/* Images */}
        <ProductImages images={myProduct?.images || []} />

        {/* Details */}
        <div className="w-full md:w-3/4 shadow-lg p-4 md:p-6 rounded-[12px]">
          {/* Category */}
          <div className="flex flex-col sm:flex-row gap-2 sm:gap-4 mb-4">
            <h5>Women's Fashion</h5>
            <h5>Defacto</h5>
          </div>

          {/* Title */}
          <div className="productName">
            <h1 className="text-xl md:text-2xl font-bold">
              {myProduct?.title}
            </h1>
          </div>

          {/* Rating */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-2 mb-4">
            <div className="flex">
              {[1, 2, 3, 4, 5].map((star) => (
                <IoMdStar
                  key={star}
                  className={`text-xl md:text-2xl ${
                    star <= Math.round(myProduct?.ratingsAverage || 0)
                      ? "text-yellow-400"
                      : "text-gray-300"
                  }`}
                />
              ))}
            </div>

            <span className="text-sm md:text-base">
              {myProduct?.ratingsAverage} ({myProduct?.ratingsQuantity} reviews)
            </span>
          </div>

          {/* Price */}
          <div className="price text-xl md:text-2xl font-bold">
            {myProduct?.price} EGP
          </div>

          {/* Stock */}
          <div className="flex gap-2 items-center my-3">
            <GoDotFill className="text-[#00C950]" />
            In Stock
          </div>

          <hr />

          {/* Description */}
          <p className="my-3 text-sm md:text-base">
            Material Polyester Blend Colour Name Multicolour Department Women
          </p>

          {/* Quantity */}
          <div className="my-5">
            {myProduct?.price && <QuantitySection price={myProduct.price} />}
          </div>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 items-center">
            {/* <button className="">
              <FaCartShopping />
              Add to Cart
            </button> */}

            <AddBtn
            id={id}
              
              classes="flex gap-3 justify-center items-center w-full sm:w-1/2 my-4 bg-[#16A34A] px-[24px] py-[14px] rounded-[12px] text-white hover:bg-[#15803D] transition cursor-pointer"
            />
            <button className="flex gap-3 justify-center items-center w-full sm:w-1/2 my-4 bg-[#101828] px-[24px] py-[14px] rounded-[12px] text-white hover:bg-[#1E2939] transition cursor-pointer">
              <IoIosFlash />
              Buy Now
            </button>
          </div>

          {/* Wishlist */}
          <div className="flex flex-col sm:flex-row items-center gap-3 my-4">
            <button className="flex gap-3 border justify-center items-center w-full sm:w-[90%] my-2 sm:my-4 bg-[#fff] px-[24px] py-[14px] rounded-[12px] hover:text-[#16A34A] hover:border-[#16A34A] transition cursor-pointer">
              <CiHeart className="text-[22px]" />
              Add to WishList
            </button>

            <button className="flex border justify-center items-center w-full sm:w-[10%] my-2 sm:my-4 bg-[#fff] px-[24px] py-[14px] rounded-[12px] hover:text-[#16A34A] hover:border-[#16A34A] transition cursor-pointer">
              <IoMdShare className="text-[22px]" />
            </button>
          </div>

          <hr />

          {/* Features */}
          <div className="flex flex-col lg:flex-row gap-6 lg:gap-16 items-start lg:items-center">
            <div className="my-4 w-full flex gap-3 items-center">
              <span className="bg-[#DCFCE7] rounded-full w-[40px] h-[40px] flex items-center justify-center">
                <FaTruckFast className="text-[#16A34A] text-xl" />
              </span>
              <div>
                <h5 className="text-[14px] font-[500]">Free Delivery</h5>
                <p className="text-[12px] font-[500] text-[#6A7282]">
                  Orders over $50
                </p>
              </div>
            </div>

            <div className="my-4 w-full flex gap-3 items-center">
              <span className="bg-[#DCFCE7] rounded-full w-[40px] h-[40px] flex items-center justify-center">
                <FaArrowRotateLeft className="text-[#16A34A] text-xl" />
              </span>
              <div>
                <h5 className="text-[14px] font-[500]">30 Days Return</h5>
                <p className="text-[12px] font-[500] text-[#6A7282]">
                  Money back
                </p>
              </div>
            </div>

            <div className="my-4 w-full flex gap-3 items-center">
              <span className="bg-[#DCFCE7] rounded-full w-[40px] h-[40px] flex items-center justify-center">
                <FaShieldAlt className="text-[#16A34A] text-xl" />
              </span>
              <div>
                <h5 className="text-[14px] font-[500]">Secure Payment</h5>
                <p className="text-[12px] font-[500] text-[#6A7282]">
                  100% Protected
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div>
        <ProductTabs product={myProduct} />
      </div>

      <ProductsSlider products={relatedProducts || limitedProducts} />

      <UnderPage />
    </div>
  );
}
