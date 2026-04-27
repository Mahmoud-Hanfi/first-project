import { getAllCategories } from "@/api/services/routemisr.service";
import { categoryType } from "@/api/types/routemisr.types";
import Link from "next/link";
import React from "react";

export default async function HomeCategories({showTitleCategories = true}) {
  const allCategories = await getAllCategories();

  return (
    <section className=" max-w-384 mx-auto my-10 px-4 md:px-28">
      {showTitleCategories && <h1 className="text-[30px] font-[700] font-bold mb-4 title">
        Shop By <span className="text-[#16A34A]">Category</span>
      </h1>}

      <div className="grid grid-cols-2 lg:grid-cols-6 gap-4">
        {allCategories?.map((categorie) => (
          <Link href={`/categoriedetails/${categorie._id}`} key={categorie._id}>
            <div>
              <div className="h-40 rounded-lg border p-3 flex flex-col items-center justify-center gap-3 hover:shadow-md transition cursor-pointer">
                <img
                  src={categorie.image}
                  className="w-16 h-16 md:w-20 md:h-20 rounded-full object-cover"
                  alt={categorie.name}
                />
                <h3 className="text-sm md:text-base text-center font-medium">
                  {categorie.name}
                </h3>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
