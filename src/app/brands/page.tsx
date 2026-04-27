import Link from "next/link";
import React from "react";
import { FaArrowRight, FaTags } from "react-icons/fa6";

interface Brand {
  _id: string;
  name: string;
  image: string;
  slug: string;
}

export default async function newBrands() {
  async function getAllBrands(): Promise<Brand[]> {
    try {
      const add = await fetch(`https://ecommerce.routemisr.com/api/v1/brands`);

      const data = await add.json();
      return data.data;
    } catch {
      return [];
    }
  }

  const myBrand = await getAllBrands();

  return (
    <>
      {/* Header */}
      <div className="bg-gradient-to-b from-[#7F22FE] via-[#8E51FF] to-[#C27AFF] h-[240px] py-20 px-6 md:px-28">
        <div className="flex items-center gap-5">
          <div className="relative">
            <div className="absolute -inset-1 rounded-xl"></div>

            <div className="relative bg-white/20 backdrop-blur-md p-3 rounded-[16px]">
              <div className="w-12 h-12 flex items-center justify-center">
                <FaTags className="text-white w-[34.83px] h-[30.58px]" />
              </div>
            </div>
          </div>

          <div>
            <h2 className="text-white font-[700] text-[36px] leading-tight">
              Top Brands
            </h2>

            <h3 className="text-[#FFFFFFCC] font-lg mt-1">
              Shop from your favorite brands
            </h3>
          </div>
        </div>
      </div>

      {/* Brands Grid */}
      <section className="p-6 md:p-10">
        {myBrand.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-10 ">
            {myBrand.map((brand) => (
              <Link href={`/branddetails/${brand._id}`}
                key={brand._id}
                className="group border border-[#F3F4F6] w-[234px] h-[288px] rounded-xl p-4 flex flex-col items-center justify-center gap-3 hover:shadow-lg hover:-translate-y-1 hover:border-[#DDD6FF] transition"
              >
                <div className="w-[192px] h-[192px] bg-[#F9FAFB] p-4 rounded-[12px] group overflow-hidden flex items-center justify-center">
                  <img
                    src={brand.image}
                    alt={brand.name}
                    className="w-40 h-40 object-contain transition duration-300 ease-in-out group-hover:scale-105"
                  />
                </div>

                <h3 className="text-sm font-medium text-center group-hover:text-[#7F22FE] transition">
                  {brand.name}
                </h3>
                <div
                  className="h-[24px] flex items-center gap-3 
                                text-[#6B7280] text-[14px]
                                opacity-0 group-hover:opacity-100 
                                group-hover:text-[#A86CFE] 
                                transition"
                >
                  View Products <FaArrowRight />
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <p className="text-center text-gray-500">No brands found</p>
        )}
      </section>
    </>
  );
}
