import { categoryType } from "@/api/types/routemisr.types";
import Link from "next/link";
import React from "react";
import { FaArrowRight } from "react-icons/fa";
import { FaFolderOpen } from "react-icons/fa6";
interface SupCategorie {
  _id: string;
  name: string;
}
export default async function CategoryDetails(props: {
  params: Promise<{ id: string }>;
}) {
  const params = await props.params;
  const id = params.id;
  async function getCategorieDetails(): Promise<categoryType | undefined> {
    try {
      const res = await fetch(
        `https://ecommerce.routemisr.com/api/v1/categories/${id}`,
      );
      const data = await res.json();
      // console.log(data.data);
      return data.data;
    } catch (err) {
      return undefined;
    }
  }
  // getAllSupcategorie
  async function getSubCategoriesOnCategory(): Promise<SupCategorie[]> {
  try {
    const res = await fetch(
      `https://ecommerce.routemisr.com/api/v1/categories/${id}/subcategories`
    );
    const data = await res.json();
    return data.data;
  } catch (err) {
    return [];
  }
}
  // getspecificSupcategorie
  async function getspecificSupcategorie() {
    try {
      const res = await fetch(
        `https://ecommerce.routemisr.com/api/v1/subcategories/6407f40db575d3b90bf957fa`,
      );
      const data = await res.json();
      console.log("dataaaaaaaaaaaaaaaaaa", data);
    } catch (err) {}
  }
  getspecificSupcategorie();
  const mySupCategorie = await getSubCategoriesOnCategory();
  const myCategories = await getCategorieDetails();

  return (
    <section>
      <div className="bg-gradient-to-r from-[#16A34A] via-[#22C55E] to-[#4ADE80] py-20 px-6 md:px-28 ">
        <div className="flex items-center gap-5">
          <div className="relative">
            <div className="absolute -inset-1  rounded-xl"></div>

            <div className="relative bg-white/30 p-3 rounded-lg">
              <img
                className="w-12 h-12 object-cover "
                src={myCategories?.image}
                alt={myCategories?.name}
              />
            </div>
          </div>

          <div>
            <h2 className="text-white font-bold text-[36px] leading-tight">
              {myCategories?.name}
            </h2>

            <h3 className="text-[#D2F2DE]  font-lg mt-1">
              Choose a subcategory to browse products
            </h3>
          </div>
        </div>
      </div>
      <div
       
        className="my-8 py-20 px-6 md:px-28 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
      >
        {mySupCategorie?.map((sub) => (
          <Link href={`/supcategorie/${sub._id}`}
            key={sub._id}
            className="group border border-gray-200 bg-white rounded-xl p-5 flex flex-col gap-4 hover:shadow-md hover:border-[#16A34A] transition cursor-pointer"
          >
            {/* Icon */}
            <div className="w-12 h-12 flex items-center justify-center rounded-lg bg-[#F0FDF4] group-hover:bg-[#DCFCE7] transition">
              <FaFolderOpen className="text-[#16A34A] text-[22px]" />
            </div>

            {/* Text */}
            <span className="text-[#101828] font-medium group-hover:text-[#16A34A] transition">
              {sub.name}
            </span>

            {/* Hover Text */}
            <div
              className="h-[24px] flex items-center gap-3 
                text-[#6B7280] text-[14px]
                opacity-0 group-hover:opacity-100 
                group-hover:text-[#16A34A] 
                transition"
            >
              Browse Products <FaArrowRight />
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
