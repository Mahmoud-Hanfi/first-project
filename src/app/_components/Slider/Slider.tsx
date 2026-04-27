"use client";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import Link from "next/link";

export default function Slider({
  spaceBetween = 0,
  slidesPerView = 1,
  listOfImage,
}: {
  spaceBetween?: number;
  slidesPerView?: number;
  listOfImage: {
    src: string;
    title: string;
    description?: string;
    button1?: string;
    button2?: string;
  }[];
}) {
  return (
    <div className="relative h-[400px]  sm:h-100 lg:h-100  overflow-hidden">

      <Swiper
        modules={[Navigation, Pagination]}
        className="custom-swiper h-full relative z-20"
        spaceBetween={spaceBetween}
        slidesPerView={slidesPerView}
        navigation
        pagination={{ clickable: true }}
        loop={true}
      >
        {listOfImage.map((item) => (
          <SwiperSlide key={item.src}>
            <div className="relative w-full h-full">
                    <div className="absolute inset-0 z-10 pointer-events-none bg-linear-to-r from-[#00C950E5] to-[#05DF7280]" />

              <img
                src={item.src}
                alt={item.title}
                className="w-full h-full object-cover"
              />

              <div className="absolute inset-0 z-30 flex flex-col justify-center px-6 sm:px-10 md:px-18 text-white">
                <h2 className="text-3xl  sm:text-4xl font-bold">{item.title}</h2>

                {item.description && (
                  <p className="mt-2 text-sm sm:text-lg max-w-md">
                    {item.description}
                  </p>
                )}
                <div className="mt-4 flex gap-3">
                  {item.button1 && (
                    <Link href="/shop">
                      <button className="bg-white text-green-600 px-4 py-2 rounded-md font-medium cursor-pointer">
                        {item.button1}
                      </button>
                    </Link>
                  )}

                  {item.button2 && (
                    <Link href="/notfound">
                    <button className="border border-white px-4 py-2 rounded-md font-medium">
                      {item.button2}
                    </button>
                    </Link>
                  )}
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
