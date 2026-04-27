import Image from "next/image";
import Link from "next/link";
import logonav from "../../../assets/cart.png";
import { MdEmail } from "react-icons/md";
import { FaCcVisa, FaLocationDot, FaViacoin, FaYoutube } from "react-icons/fa6";
import { FaFacebookF } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";

import React from "react";
import { FaPhoneAlt } from "react-icons/fa";
import { CiMail } from "react-icons/ci";

export default function Footer() {
  return (
  <footer className="bg-[#101828] text-white py-12 px-6 lg:px-20">

    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10">

      
      <div>
        <div className="bg-white w-fit rounded-lg py-2 px-4">
          <div className="flex gap-2 items-center">
            <Image
              src={logonav}
              alt="FreshCart Logo"
              width={35}
              height={35}
            />
            <h5 className="text-xl font-bold text-[#21313C]">
              <Link href="/">FreshCart</Link>
            </h5>
          </div>
        </div>

        <p className="text-sm text-[#99A1AF] mt-6 leading-6">
          FreshCart is your one-stop destination for quality products. From fashion to electronics, we bring you the best experience.
        </p>

        {/* CONTACT */}
        <div className="mt-6 space-y-3 text-[#99A1AF] text-sm">

          <div className="flex items-center gap-2 hover:text-[#4ADE80] cursor-pointer">
            <FaPhoneAlt className="text-[#22C55E]" />
            +1 (800) 123-4567
          </div>

          <div className="flex items-center gap-2 hover:text-[#4ADE80] cursor-pointer">
            <MdEmail className="text-[#22C55E]" />
            support@freshcart.com
          </div>

          <div className="flex items-start gap-2">
            <FaLocationDot className="text-[#22C55E] mt-1" />
            <span>123 Commerce Street, New York</span>
          </div>

        </div>

        {/* SOCIAL */}
        <div className="flex gap-3 mt-6">

          {[FaFacebookF, FaTwitter, FaInstagram, FaYoutube].map((Icon, i) => (
            <span
              key={i}
              className="w-10 h-10 flex items-center justify-center rounded-full bg-[#1E2939] hover:bg-[#16A34A] cursor-pointer transition"
            >
              <Icon className="text-sm" />
            </span>
          ))}

        </div>
      </div>

     

      {/* SHOP */}
      <div>
        <h4 className="text-lg font-semibold mb-4">Shop</h4>
        <div className="flex flex-col gap-2 text-sm text-[#99A1AF]">
          <Link className="hover:text-[#4ADE80]" href="/">All Products</Link>
          <Link className="hover:text-[#4ADE80]" href="/">Categories</Link>
          <Link className="hover:text-[#4ADE80]" href="/">Brands</Link>
          <Link className="hover:text-[#4ADE80]" href="/">Electronics</Link>
          <Link className="hover:text-[#4ADE80]" href="/">Men's Fashion</Link>
          <Link className="hover:text-[#4ADE80]" href="/">Women's Fashion</Link>
        </div>
      </div>

      {/* ACCOUNT */}
      <div>
        <h4 className="text-lg font-semibold mb-4">Account</h4>
        <div className="flex flex-col gap-2 text-sm text-[#99A1AF]">
          <Link href="/profile" className="hover:text-[#4ADE80]">My Account</Link>
          <Link href="/orders" className="hover:text-[#4ADE80]">Order History</Link>
          <Link href="/wishlist" className="hover:text-[#4ADE80]">Wishlist</Link>
          <Link href="/cart" className="hover:text-[#4ADE80]">Cart</Link>
          <Link href="/login" className="hover:text-[#4ADE80]">Sign In</Link>
          <Link href="/register" className="hover:text-[#4ADE80]">Create Account</Link>
        </div>
      </div>

      {/* SUPPORT */}
      <div>
        <h4 className="text-lg font-semibold mb-4">Support</h4>
        <div className="flex flex-col gap-2 text-sm text-[#99A1AF]">
          <Link href="/" className="hover:text-[#4ADE80]">Contact Us</Link>
          <Link href="/" className="hover:text-[#4ADE80]">Help Center</Link>
          <Link href="/" className="hover:text-[#4ADE80]">Shipping Info</Link>
          <Link href="/" className="hover:text-[#4ADE80]">Returns</Link>
          <Link href="/" className="hover:text-[#4ADE80]">Track Order</Link>
        </div>
      </div>

      {/* LEGAL */}
      <div>
        <h4 className="text-lg font-semibold mb-4">Legal</h4>
        <div className="flex flex-col gap-2 text-sm text-[#99A1AF]">
          <Link href="/" className="hover:text-[#4ADE80]">Privacy Policy</Link>
          <Link href="/" className="hover:text-[#4ADE80]">Terms of Service</Link>
          <Link href="/" className="hover:text-[#4ADE80]">Cookie Policy</Link>
        </div>
      </div>

    </div>

    {/* BOTTOM LINE */}
    <div className="flex justify-between items-center border-t border-gray-700 mt-10 pt-6 text-sm text-[#99A1AF]">
      <p>©  2026 FreshCart. All rights reserved.</p>
      <div className="flex items-center gap-5">
        <span className="flex items-center gap-2"><FaCcVisa/>Visa</span>
        <span className="flex items-center gap-2"><FaCcVisa/>Mastercard</span>
        <span className="flex items-center gap-2"><FaCcVisa/>PayPal</span>
      </div>
    </div>

  </footer>
);
}
