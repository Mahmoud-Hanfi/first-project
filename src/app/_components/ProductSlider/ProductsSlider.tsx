"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import { useRef } from "react";

import "swiper/css";
import "swiper/css/navigation";

import Link from "next/link";
import ProductCard from "@/app/ProductCard/ProductCard";
import { MdArrowBackIosNew } from "react-icons/md";
import { MdArrowForwardIos } from "react-icons/md";

export default function RelatedProductsSlider({ products }: any) {
  const prevRef = useRef(null);
  const nextRef = useRef(null);

  return (
    <div className="md:w-[80%] mx-auto w-[90%] mb-10">
      <div className="flex justify-between items-center">
        <h1 className="text-[24px]   font-[700] font-bold my-2  title">
          You May Also <span className="text-[#16A34A]">Like</span>
        </h1>
        <div className="flex justify-end gap-3 mb-4">
          <button
            ref={prevRef}
            className="w-10 h-10 bg-[#F3F4F6] text-[#4A5565] rounded-full border flex items-center justify-center hover:bg-[#DCFCE7] hover:text-[#16A34A] transition"
          >
            <MdArrowBackIosNew />
          </button>

          <button
            ref={nextRef}
            className="w-10 h-10 bg-[#F3F4F6] text-[#4A5565] rounded-full border flex items-center justify-center hover:bg-[#DCFCE7] hover:text-[#16A34A] transition"
          >
            <MdArrowForwardIos />
          </button>
        </div>
      </div>

      <Swiper
        modules={[Navigation]}
        spaceBetween={20}
        slidesPerView={5}
        slidesPerGroup={1}
        onBeforeInit={(swiper: any) => {
          swiper.params.navigation.prevEl = prevRef.current;
          swiper.params.navigation.nextEl = nextRef.current;
        }}
        breakpoints={{
          0: { slidesPerView: 1 },
          640: { slidesPerView: 2 },
          768: { slidesPerView: 3 },
          1024: { slidesPerView: 4 },
          1280: { slidesPerView: 5 },
        }}
      >
        {products?.map((product: any) => (
          <SwiperSlide key={product.id}>
            <Link href={`/productdetails/${product.id}`}>
              <ProductCard product={product} />
            </Link>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
