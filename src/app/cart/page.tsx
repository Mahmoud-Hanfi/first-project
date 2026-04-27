"use client";
import {
  getLoggedUserCart,
  removeProductFromCart,
  updateProductQuantity,
} from "@/actions/cart.action";
import React, { useEffect, useState } from "react";
import CountCart from "../_components/CountCart/CountCart";
import { FaShieldAlt, FaTrash } from "react-icons/fa";
import { toast } from "sonner";
import { ImSpinner8 } from "react-icons/im";
import {
  FaArrowLeftLong,
  FaArrowRight,
  FaBagShopping,
  FaBoxOpen,
  FaCartShopping,
  FaLock,
  FaTag,
  FaTruck,
} from "react-icons/fa6";
import Swal from "sweetalert2";
import { cartData } from "./cart.type";
import Link from "next/link";
import UnderPage from "../_components/UnderPage/UnderPage";
import { CartContext } from "@/Context/CartContext";

export default function cart() {
  const [productDetails, setproductDetails] = useState<cartData | null>(null);
  const [disabeledUpdate, setdisabeledUpdate] = useState(false);
  const [updateLoading, setupdateLoading] = useState(false);
  const [currentId, setcurrentId] = useState<string | null>(null); // clicked id
  const [numOfCartItems, setNumOfCartItems] = useState(0);
  const { numberOfCartItem, setnumberOfCartItem } =
    React.useContext(CartContext);
  const [cartId, setcartId] = useState("");
  async function getUserCart() {
    const res = await getLoggedUserCart();
    console.log(res.data.data);

    if (res.status === "success") {
      setproductDetails(res.data);
      setNumOfCartItems(res.numOfCartItems);
      setcartId(res.cartId);
    }
  }

  async function updateProductCart(id: string, newCount: number, sign: string) {
    setcurrentId(id);
    setdisabeledUpdate(true);
    setupdateLoading(true);

    const res = await updateProductQuantity(id, newCount);
    console.log(res);
    if (res.status === "success") {
      toast.success(res.message, { position: "top-center", duration: 2000 });
      setproductDetails(res.data);
      if (sign === "+") {
        setnumberOfCartItem(numberOfCartItem + 1);
      } else {
        setnumberOfCartItem(numberOfCartItem - 1);
      }
      setdisabeledUpdate(false);
      setupdateLoading(false);
    } else {
      toast.error(res.message, { position: "top-center", duration: 2000 });
      setdisabeledUpdate(false);
      setupdateLoading(false);
    }
  }

  async function removeProduct(productId: string, count: number) {
    const res = await removeProductFromCart(productId);
    console.log(res);
    if (res.status === "success") {
      toast.success(res.message, { position: "top-center", duration: 2000 });
      setproductDetails(res.data);
      setnumberOfCartItem(numberOfCartItem - count);
    } else {
      toast.error(res.message, { position: "top-center", duration: 2000 });
    }
  }

  useEffect(() => {
    getUserCart();
  }, []);

  return (
    <>
      {productDetails?.products && productDetails.products.length > 0 ? (
        <div className="flex  flex-col lg:flex-row w-full items-start gap-6 px-4 lg:px-10">
          {/* LEFT SIDE - CART */}
          <section className="flex flex-col gap-4 w-full lg:w-2/3">
            {/* Header */}
            <div className="flex gap-3 items-center my-4">
              <span className="bg-linear-to-r from-[#16A34A] to-[#15803D] p-3 rounded-[12px] flex items-center justify-center w-[48px] h-[48px]">
                <FaCartShopping className="text-white text-[28px]" />
              </span>
              <span className="text-[30px] font-bold">Shopping Cart</span>
            </div>

            {/* Items count */}
            <h3 className="text-[#6A7282] text-[16px] font-medium">
              You have{" "}
              <span className="text-[#16A34A] font-semibold">
                {numOfCartItems} items
              </span>{" "}
              in your cart
            </h3>

            {/* Products */}
            {productDetails.products.map((product) => (
              <div key={product.product.id}>
                <div className="border border-[#F3F4F6] p-5 rounded-[16px] my-2 shadow-md w-full flex flex-col sm:flex-row justify-between gap-4">
                  {/* LEFT */}
                  <div className="flex gap-5 items-center">
                    <div className="size-28 sm:size-32 border border-[#F3F4F6] p-3 rounded-[12px] flex justify-center items-center">
                      <img
                        src={product.product.imageCover}
                        alt={product.product.title}
                        className="object-cover"
                      />
                    </div>

                    <div>
                      <h2 className="text-[#101828] text-[16px] sm:text-[18px] font-semibold">
                        {product.product.title}
                      </h2>

                      <h3 className="text-[12px] px-2 py-1 bg-[#F3F4F6] rounded-md my-2 w-fit">
                        {product.product.category.name}
                      </h3>

                      <h3 className="text-[#16A34A] text-[16px] sm:text-[18px] font-bold my-2">
                        {product.price} EGP
                      </h3>

                      {/* Quantity */}
                      <div className="flex items-center gap-3 border rounded-md w-30 h-10 justify-center">
                        <button
                          disabled={disabeledUpdate}
                          onClick={() =>
                            updateProductCart(
                              product.product.id,
                              product.count - 1,
                              "-",
                            )
                          }
                          className="w-8 h-8 border rounded-md"
                        >
                          -
                        </button>

                        {updateLoading && product.product.id === currentId ? (
                          <ImSpinner8 className="animate-spin" />
                        ) : (
                          <span>{product.count}</span>
                        )}

                        <button
                          disabled={disabeledUpdate}
                          onClick={() =>
                            updateProductCart(
                              product.product.id,
                              product.count + 1,
                              "+",
                            )
                          }
                          className="w-8 h-8 bg-[#16A34A] text-white rounded-md hover:bg-[#15803D]"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* RIGHT */}
                  <div className="flex sm:flex-col gap-3 items-end justify-between">
                    <div className="text-right">
                      <p className="text-[#99A1AF] text-[12px]">Total</p>
                      <span className="text-[18px] sm:text-[20px] font-bold text-[#101828]">
                        {product.price}{" "}
                        <span className="text-[14px] font-medium text-[#99A1AF]">
                          EGP
                        </span>
                      </span>
                    </div>

                    <button
                      onClick={() => {
                        Swal.fire({
                          title: "Remove Item?",
                          text: `Remove ${product.product.title} from your cart?`,
                          icon: "warning",
                          showCancelButton: true,
                          cancelButtonText: "Cancel",
                          confirmButtonText: "Remove",
                          confirmButtonColor: "#16A34A",
                          cancelButtonColor: "#d33",
                        }).then((result) => {
                          if (result.isConfirmed) {
                            removeProduct(product.product.id, product.count);
                          }
                        });
                      }}
                      className="group w-10 h-10 border border-[#FFC9C9] bg-[#FEF2F2] rounded-[12px] hover:bg-[#FB2C36] flex items-center justify-center"
                    >
                      <FaTrash className="text-[#FB2C36] group-hover:text-white" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </section>

          {/* RIGHT SIDE */}
          <div className="w-full lg:w-1/3 lg:sticky lg:top-6 lg:my-36 ">
            <div className="text-gray-500 bg-white p-4 rounded-xl shadow-sm">
              <div className="w-full rounded-t-lg py-4 px-6 bg-linear-to-r from-[#16A34A] to-[#15803D]">
                <span className="flex gap-2 text-white font-bold text-[18px]">
                  <FaBagShopping />
                  Order Summary
                </span>
                <p className="text-[#DCFCE7] text-[14px]">
                  {numOfCartItems} items in your cart
                </p>
              </div>

              <div className="w-full p-4 sm:p-6 shadow-md rounded-b-lg">
                <div className="flex items-center gap-3 w-full p-4 rounded-[12px] bg-linear-to-r from-[#F0FDF4] to-[#F3F4F6]">
                  <span className="w-10 h-10 rounded-full bg-[#DCFCE7] flex items-center justify-center">
                    <FaTruck className="text-[#00A63E] text-[18px]" />
                  </span>
                  <div>
                    <p className="text-[#008236] font-[600]">Free Shipping!</p>
                    <p className="text-[#00A63E] text-[14px]">
                      You qualify for free delivery
                    </p>
                  </div>
                </div>

                <div className="w-full my-3">
                  <div className="flex justify-between my-2">
                    <span>Subtotal</span>
                    <span>{productDetails.totalCartPrice} EGP</span>
                  </div>

                  <div className="flex justify-between my-2">
                    <span>Shipping</span>
                    <span className="text-[#00A63E]">FREE</span>
                  </div>

                  <div className="flex justify-between my-2 font-[700]">
                    <span>Total</span>
                    <span>{productDetails.totalCartPrice}</span>
                  </div>
                </div>

                <div className="group flex gap-3 justify-center items-center w-full h-[46px] cursor-pointer hover:bg-[#F7FEF9] rounded-[12px] border border-dashed border-[#D1D5DC]">
                  <span className="flex gap-2 text-[14px] text-[#4A5565] group-hover:text-[#17A34B]">
                    <FaTag />
                    Apply Promo Code
                  </span>
                </div>

                <Link href={`/checkout/${cartId}`}>
                  <button className="flex gap-3 justify-center items-center my-3 w-full h-[56px] rounded-[12px] bg-gradient-to-r from-[#16A34A] to-[#15803D] hover:from-[#15803D] hover:to-[#166534] transition">
                    <span className="flex gap-2 text-white">
                      <FaLock />
                      Secure Checkout
                    </span>
                  </button>
                </Link>

                <div className="my-5 flex items-center justify-center">
                  <span className="flex gap-2 items-center text-[#6A7282] text-[12px]">
                    <FaShieldAlt className="text-[#00C950]" />
                    Secure Payment
                  </span>

                  <span className="mx-3 h-[60%] w-px bg-gray-300"></span>

                  <span className="flex gap-2 items-center text-[#6A7282] text-[12px]">
                    <FaTruck className="text-[#2B7FFF]" />
                    Secure Delivery
                  </span>
                </div>

                <Link href={"/"}>
                  <span className="text-[#16A34A] text-[14px] flex justify-center hover:text-[#15803D]">
                    ← Continue Shopping
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="flex flex-col justify-center items-center h-screen">
          <span className="bg-[#F3F4F6] rounded-full p-7 my-3">
            <FaBoxOpen className="text-3xl text-[#99A1AF]" />
          </span>
          <p className="text-[25px] font-semibold">Your cart is empty</p>
          <p className=" text-[#6A7282] my-2">
            Looks like you haven't added anything to your cart yet. Start
            exploring our products!
          </p>
          <Link href={"/"}>
            <button className="flex gap-3 items-center cursor-pointer bg-[#23C65F] rounded-lg  text-white px-5 py-3 hover:bg-[#15803D] transition">
              Start Shopping
              <FaArrowRight />
            </button>
          </Link>
        </div>
      )}
      <UnderPage />
    </>
  );
}
