"use client";
import {
  getLoggedWishList,
  removeProductFromWishList,
} from "@/actions/wishlist.action";
import React, { useEffect, useState } from "react";
import { FaArrowRight, FaTrash } from "react-icons/fa";
import { toast } from "sonner";
import { FaBoxOpen, FaCartFlatbed, FaCartShopping, FaHeart } from "react-icons/fa6";
import UnderPage from "../_components/UnderPage/UnderPage";
import { WishListContext } from "@/Context/WishLIstContext";
import Link from "next/link";

type Product = {
  _id: string;
  title: string;
  imageCover: string;
  price: number;
  category: {
    name: string;
  };
};

export default function Wishlist() {
  const [wishProduct, setwishProduct] = useState<Product[]>([]);
  const [count, setCount] = useState<number>(0);
  const contextWith = React.useContext(WishListContext);
    if (!contextWith) {
      throw new Error("Not Exist");
    }
    const { setnumberOfWithList, numberOfWithList } = contextWith;
  async function getUserWishList() {
    const res = await getLoggedWishList();
    console.log("wishhhhhhhhh", res);

    if (res.status === "success") {
      setwishProduct(res.data.data || res.data || []);
      setCount(res.count);
    }
  }

  async function removeProduct(productId: string) {
    const res = await removeProductFromWishList(productId);
    console.log(res);
    if (res.status === "success") {
      toast.success(res.message, { position: "top-center", duration: 2000 });
      setwishProduct((prev) =>
        prev.filter((product) => product._id !== productId),
      );
    } else {
      toast.error(res.message, { position: "top-center", duration: 2000 });
    }
  }

  useEffect(() => {
    getUserWishList();
  }, []);

  return (
    <>
      {wishProduct?.length > 0 ? (
        <section className="w-[80%] mx-auto">
          <div className="flex  gap-3 items-center my-4 px[192px] border-b border-[#F3F4F6] h-[153px]">
            <span className="bg-[#FEF2F2] p-3 rounded-[12px] flex items-center justify-center w-[48px] h-[48px]">
              <FaHeart className="text-[#FB2C36] text-[28px]" />
            </span>
            <div>
              <span className="text-[30px] font-[700]">My Wishlist</span>
              <h3 className="text-[#6A7282] text-[16px] font-[500]">
                {wishProduct.length} items saved
              </h3>
            </div>
          </div>
          {/* Items count */}
          <div className="w-full">
            <table className="w-full border border-gray-200 rounded-lg overflow-hidden">
              <thead className="bg-[#F9FAFB] text-left">
                <tr>
                  <th className="p-4 w-[719px] text-sm font-semibold text-[#6A7282]">
                    Product
                  </th>
                  <th className="p-4 text-sm font-semibold text-[#6A7282]">
                    Price
                  </th>
                  <th className="p-4 text-sm font-semibold text-[#6A7282]">
                    Status
                  </th>
                  <th className="p-4 text-sm font-semibold text-[#6A7282] text-center">
                    Actions
                  </th>
                </tr>
              </thead>

              <tbody className="bg-white">
                {wishProduct.map((product) => (
                  <tr
                    key={product._id}
                    className="border-b  hover:bg-gray-50 transition"
                  >
                    {/* Product */}
                    <td className="p-4 flex items-center gap-3">
                      <div className="bg-[#F9FAFB] border border-[#F3F4F6] rounded-[12px] w-[80px] h-[80px] flex items-center justify-center">
                        <img
                          src={product.imageCover}
                          alt={product.title}
                          className="w-12 h-12 object-cover bg-white rounded-md"
                        />
                      </div>
                      <div>
                        <div className="   text-[#101828] font[500] text-[16px]">
                          {product.title}
                        </div>
                        <div className="  text-[#99A1AF] font[500] text-[14px]">
                          {product.category.name}
                        </div>
                      </div>
                    </td>

                    {/* Price */}
                    <td className="p-4 text-[#101828] font-semibold font[600] text-[16px]">
                      {product.price} EGP
                    </td>

                    {/* Status */}
                    <td className="p-4    text-green-600 ">
                      <span className="bg-[#F0FDF4] w-fit h-[24px] px-3 py-2 rounded-lg flex gap-2 items-center">
                        <FaCartShopping /> In Cart
                      </span>
                    </td>

                    {/* Actions */}
                    <td className="p-4 text-center ">
                      <div className="group border  border-[#E5E7EB] cursor-pointer hover:bg-[#FEF2F2] hover:border-[#FB2C36] flex items-center justify-center w-[40px] h-[40px] rounded-[8px] ">
                        <FaTrash
                          onClick={() => {
                            removeProduct(product._id);
                            setnumberOfWithList(numberOfWithList - 1);
                          }}
                          className="text-[#99A1AF] w-[12.25px] h-[14.44px]   mx-auto group-hover:text-[#FB2C36]"
                        />
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      ) : (
        <div className="flex flex-col justify-center items-center h-screen">
            <span className="bg-[#F3F4F6] rounded-full p-7 my-3">
              <FaBoxOpen className="text-3xl text-[#99A1AF]" />
            </span>
            <p className="text-[18px] font-semibold">Your wishlist is empty</p>
            <p className=" text-[#6A7282] my-2">
              Browse products and save your favorites here.
            </p>
            <Link href={"/shop"}>
              <button className="flex gap-3 items-center cursor-pointer bg-[#23C65F] rounded-lg  text-white px-5 py-3 hover:bg-[#15803D] transition">
                Browse Products <FaArrowRight/>
              </button>
            </Link>
          </div>
      )}
      <UnderPage />
    </>
  );
}
