import React from "react";
import ProductCard from "@/app/ProductCard/ProductCard";
import { FaBoxOpen, FaFolder, FaFolderOpen } from "react-icons/fa";
import Link from "next/link";
import UnderPage from "@/app/_components/UnderPage/UnderPage";

interface Product {
  _id: string;
  title: string;
  imageCover: string;
  price: number;
  priceAfterDiscount?: number;
  ratingsAverage: number;
  ratingsQuantity: number;
  category: {
    name: string;
  };
}

export default async function SupCategoryDetails(props: {
  params: Promise<{ id: string }>;
}) {
  const params = await props.params;
  const id = params.id;

  //  getProductsBySubCategory
  async function getProductsBySubCategory(): Promise<Product[]> {
    try {
      const res = await fetch(
        `https://ecommerce.routemisr.com/api/v1/products?subcategory=${id}`,
      );

      const data = await res.json();
      return data.data;
    } catch (err) {
      return [];
    }
  }
  async function getSubCategory() {
    try {
      const res = await fetch(
        `https://ecommerce.routemisr.com/api/v1/subcategories/${id}`,
      );

      const data = await res.json();
      return data.data;
    } catch {
      return null;
    }
  }
  const subCategory = await getSubCategory();

  const products = await getProductsBySubCategory();

  return (
    <>
      <div className="bg-gradient-to-r from-[#16A34A] via-[#22C55E] to-[#4ADE80] py-20 px-6 md:px-28 ">
        <div className="flex items-center gap-5">
          <div className="relative">
            <div className="absolute -inset-1  rounded-xl"></div>

            <div className="relative bg-white/20 backdrop-blur-md p-3 rounded-[16px]">
              <div className="w-12 h-12 flex items-center justify-center">
                <FaFolderOpen className="text-white w-[34.83px] h-[30.58px]" />
              </div>
            </div>
          </div>

          <div>
            <h2 className="text-white font-bold text-[36px] leading-tight">
              {subCategory?.name}
            </h2>

            <h3 className="text-[#D2F2DE]  font-lg mt-1">
              Browse {subCategory?.name} products
            </h3>
          </div>
        </div>
      </div>
      <section className="p-6 md:p-10">
        {/* Header */}
        <p className="text-[#6A7282] text-[14px] mb-6">
          Showing {products?.length || 0} products
        </p>

        {/* Products Grid */}
        {products.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
            {products.map((product) => (
              <ProductCard key={product._id} product={product as any} />
            ))}
          </div>
        ) : (
          <div className="flex flex-col justify-center items-center">
            <span className="bg-[#F3F4F6] rounded-full p-7 my-3">
              <FaBoxOpen className="text-3xl text-[#99A1AF]" />
            </span>
            <p className="text-[18px] font-semibold">No products found</p>
            <p className=" text-[#6A7282] my-2">
              No products match your current filters.
            </p>
            <Link href={"/shop"}>
              <button className="cursor-pointer bg-[#23C65F] rounded-lg  text-white px-5 py-3 hover:bg-[#15803D] transition">
                View All Products
              </button>
            </Link>
          </div>
        )}
      </section>
      <UnderPage />
    </>
  );
}
