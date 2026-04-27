"use client";
import React from "react";
import { FaTruck } from "react-icons/fa";
import { FaGift } from "react-icons/fa6";
import { FaPhoneAlt } from "react-icons/fa";
import { CiMail } from "react-icons/ci";
import { FiUser } from "react-icons/fi";
import { FaUserPlus } from "react-icons/fa6";
import Link from "next/link";
import { signOut, useSession } from "next-auth/react";
import { MdOutlineLogout } from "react-icons/md";

export default function FirstNav() {
  const { data: mySessionData, status } = useSession();
  // console.log("mydataaaaaaaaaaaaaa", mySessionData?.user?.name);
  
  function mySIgnOut() {
    signOut({ redirect: true, callbackUrl: "/login" });
  }
  return (
    <>
      <div className=" py-2 max-w-full! md:px-30 hidden  xl:flex justify-between">
        <div className="left flex gap-3">
          <div>
            <span className="flex items-center gap-2">
              <FaTruck className="text-[#16A34A] text-[14px]" />
              <h5 className="font-medium text-[#6A7282] lh-[20] text-[14px]">
                Free Shipping on Orders 500 EGP
              </h5>
            </span>
          </div>

          <div>
            <span className="flex items-center gap-2">
              <FaGift className="text-[#16A34A] text-[14px]" />
              <h5 className="font-medium text-[#6A7282] lh-[20] text-[14px]">
                New Arrivals Daily
              </h5>
            </span>
          </div>
        </div>

        <div className="right flex items-center gap-5">
          <div className="left-side flex gap-3">
            <div>
              <span className="flex items-center gap-2 transition group cursor-pointer">
                <FaPhoneAlt className="text-[#6A7282] text-[14px] group-hover:text-[#16A34A]" />
                <h5 className="font-medium text-[#6A7282] lh-[20] text-[14px] group-hover:text-[#16A34A]">
                  +1 (800) 123-4567
                </h5>
              </span>
            </div>

            <div>
              <span className="flex items-center gap-2 transition group cursor-pointer">
                <CiMail className="text-[#6A7282] text-[14px] group-hover:text-[#16A34A]" />
                <h5 className="font-medium text-[#6A7282] lh-[20] text-[14px] group-hover:text-[#16A34A]">
                  support@freshcart.com
                </h5>
              </span>
            </div>
          </div>

          {status === "unauthenticated" ? (
            <div className="right-side flex gap-3">
              <div>
                <span className="flex items-center gap-1 transition group">
                  <Link className="flex items-center gap-2" href="/login">
                    <FiUser className="text-[#6A7282] text-[14px] group-hover:text-[#16A34A]" />
                    <h5 className="font-medium text-[#6A7282] text-[14px] group-hover:text-[#16A34A]">
                      Sign In
                    </h5>
                  </Link>
                </span>
              </div>

              <div>
                <span className="flex items-center gap-1 transition group">
                  <Link className="flex items-center gap-2" href="/register">
                    <FaUserPlus className="text-[#6A7282] text-[14px] group-hover:text-[#16A34A]" />
                    <h5 className="font-medium text-[#6A7282] lh-[20] text-[14px] group-hover:text-[#16A34A]">
                      Sign Up
                    </h5>
                  </Link>
                </span>
              </div>
            </div>
          ) : (
            
            <div className="right-side flex gap-3">
              <span className="flex items-center gap-1 transition group">
                <span
                  className="flex items-center gap-2 cursor-pointer"
                  
                >
                  <FiUser className="text-[#4A5565] text-[14px] group-hover:text-[#16A34A]" />
                  <h5 className="font-medium text-[#4A5565] lh-[20] text-[14px] group-hover:text-[#16A34A]">
                    { mySessionData?.user?.name}
                  </h5>
                </span>
              </span>

              <span className="flex items-center gap-1 transition group">
                <span
                  className="flex items-center gap-2 cursor-pointer"
                  onClick={mySIgnOut}
                >
                  <MdOutlineLogout className="text-[#4A5565] text-[14px] group-hover:text-[#FC2C36]" />
                  <h5 className="font-medium text-[#4A5565] lh-[20] text-[14px] group-hover:text-[#FC2C36]">
                    Sign Out
                  </h5>
                </span>
              </span>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
