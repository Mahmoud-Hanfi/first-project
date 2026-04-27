import React from "react";
import ProductCard from "@/app/ProductCard/ProductCard";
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

export default async function BrandDetails(props: {
  params: Promise<{ id: string }>;
}) {
  const params = await props.params;
  const id = params.id;

  async function getBrandProducts(): Promise<Product[]> {
    try {
      const res = await fetch(
        `https://ecommerce.routemisr.com/api/v1/products?brand=${id}`,
      );

      const data = await res.json();
      return data.data;
    } catch {
      return [];
    }
  }
  async function getBrandDetails(id: string) {
    try {
      const res = await fetch(
        `https://ecommerce.routemisr.com/api/v1/brands/${id}`,
      );

      const data = await res.json();
      return data.data;
    } catch {
      return null;
    }
  }

  const brand = await getBrandDetails(id);

  const products = await getBrandProducts();

  return (
    <>
      <div className="bg-gradient-to-r from-[#16A34A] via-[#22C55E] to-[#4ADE80] py-20 px-6 md:px-28">
        <div className="flex items-center gap-5">
          {/* Brand Image */}
          <div className="relative">
            <div className="absolute -inset-1 rounded-xl"></div>

            <div className="relative bg-white/20 backdrop-blur-md p-3 rounded-[16px]">
              <img
                src={brand?.image}
                alt={brand?.name}
                className="w-14 h-14 object-contain"
              />
            </div>
          </div>

          {/* Brand Name */}
          <div>
            <h2 className="text-white font-bold text-[36px] leading-tight">
              {brand?.name}
            </h2>

            <h3 className="text-[#D2F2DE] font-lg mt-1">
              Shop {brand?.name} products
            </h3>
          </div>
        </div>
      </div>
      <section className="p-6 md:p-10">
        <h2 className="text-2xl font-bold mb-6">Brand Products</h2>

        <p className="text-gray-500 mb-6">Showing {products.length} products</p>

        {products.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
            {products.map((product) => (
              <ProductCard key={product._id} product={product as any} />
            ))}
          </div>
        ) : (
          <p className="text-center text-gray-500">
            No products found for this brand
          </p>
        )}
      </section>
      <UnderPage />
    </>
  );
}
