import React from "react";
import categories from "./../../categories/page";
import { Button } from "@base-ui/react";
import { FaPlus } from "react-icons/fa6";
import { getAllProducts } from "@/api/services/routemisr.service";
import ProductCard from "@/app/ProductCard/ProductCard";
import Link from "next/link";
import UnderPage from "../UnderPage/UnderPage";

export default async function Featured({ showTitle = true, showCount = false }) {
  const allProducts = await getAllProducts();

  return <>
  
  <section className=" max-w-384 mx-auto my-6 px-4 md:px-28">
      {showTitle && (
          <h1 className="text-[30px] font-bold mb-8 title">
            Featured <span className="text-[#16A34A]">Products</span>
          </h1>
        )}

  {/* count of products === shop page */}
       {showCount && (
        <p className="text-[#6A7282] text-[14px] mb-6">
          Showing {allProducts?.length || 0} products
        </p>
      )}
      <div
        className="grid 
  grid-cols-1        
  sm:grid-cols-2     
  md:grid-cols-3     
  lg:grid-cols-4     
  xl:grid-cols-5     
  gap-4 
  items-stretch"
      >
        {allProducts?.map((product) => (
          <Link key={product.id} href={`/productdetails/${product.id}`}>
            <ProductCard product={product} />
          </Link>
        ))}
      </div>
    </section>
    
    <UnderPage />
  </>
  
}
