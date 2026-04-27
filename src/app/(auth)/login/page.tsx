"use client";
import { Button } from "@/components/ui/button";
import {
  FaEnvelope,
  FaLock,
  FaShieldHalved,
  FaStar,
  FaUserGroup,
  FaUserPlus,
} from "react-icons/fa6";
import loginImg from "../../../assets/loginImg.png";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import React from "react";
import { Controller, useForm } from "react-hook-form";
import * as zod from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { LoginSchema, LoginType } from "@/schemas/type.shema";
import { userLogin } from "@/actions/auth.action";
import { signIn } from "next-auth/react";
import { error } from "console";
import { useTheme } from "next-themes";
import { FaClock, FaFacebookF, FaGoogle, FaTruck } from "react-icons/fa";
import UnderPage from "@/app/_components/UnderPage/UnderPage";
import Link from "next/link";

export default function Login() {
  const form = useForm<LoginType>({
    defaultValues: {
      email: "",
      password: "",
    },
    resolver: zodResolver(LoginSchema),
  });

  const { register, handleSubmit, control } = form;
  const navigate = useRouter();
  async function mySupmit(data: LoginType) {
    const response = await signIn("credentials", {
      ...data,
      redirect: false,
    });

    if (response?.ok) {
      toast.success("Welcome ❤️", {
        duration: 3000,
        position: "top-center",
      });

      navigate.push("/");
    } else {
      let message = "Invalid email or password ❌";

      if (response?.error === "CredentialsSignin") {
        message = "Invalid email or password ❌";
      }

      if (response?.error === "AccessDenied") {
        message = "Access denied 🚫";
      }

      toast.error(message, {
        duration: 3000,
        position: "top-center",
      });
    }
  }

  return (
    <>
      <section className="flex flex-col lg:flex-row items-center gap-10 my-10 px-4 lg:px-20">
        {/* LEFT SIDE */}
        <div className="hidden lg:flex w-[50%] flex-col items-center text-center">
          <img
            src={loginImg.src}
            alt="login"
            className="w-full max-w-[616px] h-[250px] sm:h-[320px] lg:h-[384px] object-cover rounded-[16px] shadow-lg"
          />

          <h3 className="my-4 font-bold text-[22px] sm:text-[26px] lg:text-[30px] text-[#1E2939]">
            FreshCart - Your One-Stop Shop for Fresh Products
          </h3>

          <p className="text-[14px] sm:text-[16px] lg:text-[18px] font-medium text-[#4A5565] max-w-[500px]">
            Join thousands of happy customers who trust FreshCart for their
            daily grocery needs
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-4 my-4">
            <span className="flex gap-2 items-center text-[#6A7282] text-sm">
              <FaTruck className="text-[#16A34A]" />
              Free Delivery
            </span>

            <span className="flex gap-2 items-center text-[#6A7282] text-sm">
              <FaShieldHalved className="text-[#16A34A]" />
              Secure Payment
            </span>

            <span className="flex gap-2 items-center text-[#6A7282] text-sm">
              <FaClock className="text-[#16A34A]" />
              24/7 Support
            </span>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="w-full lg:w-[50%] shadow-lg rounded-lg p-4 sm:p-6">
          <div className="text-center max-w-[520px] mx-auto">
            <h2 className="font-bold text-[26px] sm:text-[30px]">
              <span className="text-[#16A34A]">Fresh</span>Cart
            </h2>

            <h3 className="text-xl sm:text-2xl text-[#1E2939] font-bold">
              Welcome Back!
            </h3>

            <p className="font-medium text-[#4A5565] text-sm sm:text-base">
              Sign in to continue your fresh shopping experience
            </p>
          </div>

          {/* SOCIAL BUTTONS */}
          <div className="flex flex-col gap-3 mt-4 items-center">
            <button className="flex items-center justify-center gap-3 w-full max-w-[520px] border-2 border-[#E5E7EB] py-3 px-4 rounded-[12px] hover:bg-[#F0FDF4] hover:border-[#86EFAC] transition">
              <FaGoogle className="text-xl text-[#FB2C36]" />
              Continue with Google
            </button>

            <button className="flex items-center justify-center gap-3 w-full max-w-[520px] border-2 border-[#E5E7EB] py-3 px-4 rounded-[12px] hover:bg-[#F0FDF4] hover:border-[#86EFAC] transition">
              <FaFacebookF className="text-[#155DFC] text-xl" />
              Continue with Facebook
            </button>
          </div>

          {/* OR */}
          <div className="flex items-center my-6 w-full max-w-[520px] mx-auto">
            <div className="flex-grow h-px bg-gray-300"></div>
            <span className="px-4 text-sm text-[#6A7282] whitespace-nowrap">
              OR CONTINUE WITH EMAIL
            </span>
            <div className="flex-grow h-px bg-gray-300"></div>
          </div>

          {/* FORM */}
          <form
            onSubmit={handleSubmit(mySupmit)}
            className="flex flex-col gap-4 w-full max-w-[520px] mx-auto"
          >
            {/* EMAIL */}
            <Controller
              name="email"
              control={control}
              render={({ field, fieldState }) => (
                <Field>
                  <FieldLabel htmlFor="emailinput">Email Address</FieldLabel>

                  <div className="relative">
                    {/* ICON */}
                    <FaEnvelope className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

                    <Input
                    type="email"
                    id="emailinput"
                      {...field}
                      placeholder="Enter your email"
                      className="w-full h-[52px] border-2 border-[#99A1AF66] pt-[13px] pr-[16px] pb-[14px] pl-[48px] rounded-[12px]"
                    />
                  </div>

                  {fieldState.error && (
                    <p className="text-red-500 text-sm mt-1">
                      {fieldState.error.message}
                    </p>
                  )}
                </Field>
              )}
            />

            {/* PASSWORD */}
            <Controller
              name="password"
              control={control}
              render={({ field, fieldState }) => (
                <Field>
                  <FieldLabel htmlFor="password">Password</FieldLabel>

                  <div className="relative">
                    {/* ICON */}
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
                      <FaLock />
                    </span>

                    <Input
                      type="password"
                      id="password"
                      {...field}
                      placeholder="Enter your password"
                      className="w-full h-[52px] border-2 border-[#99A1AF66] pt-[13px] pr-[16px] pb-[14px] pl-[48px] rounded-[12px]"
                    />
                  </div>

                  {fieldState.error && (
                    <p className="text-red-500 text-sm mt-1">
                      {fieldState.error.message}
                    </p>
                  )}
                </Field>
              )}
            />

            {/* CHECKBOX */}
            <div className="flex items-center gap-2">
              <input type="checkbox" className="accent-[#16A34A]" />
              <span className="text-sm text-[#4A5565]">Keep me signed in</span>
            </div>

            {/* BUTTON */}
            <Button
              type="submit"
              className="bg-[#16A34A] w-full h-[52px]  py-3 px-4 cursor-pointer rounded-[12px]   hover:bg-[#15803D]"
            >
              Sign In
            </Button>

            {/* FOOTER */}
            <h4 className="text-center text-sm text-[#4A5565]">
              New to FreshCart?{" "}
              <Link href="/register" className="text-[#16A34A]">
                Create an account
              </Link>
            </h4>

            <div className="flex flex-wrap justify-center gap-4 text-xs text-[#6A7282]">
              <span className="flex gap-1 items-center">
                <FaLock /> SSL Secured
              </span>
              <span className="flex gap-1 items-center">
                <FaUserGroup /> 50K+ Users
              </span>
              <span className="flex gap-1 items-center">
                <FaStar /> 4.9 Rating
              </span>
            </div>
          </form>
        </div>
      </section>

      <UnderPage />
    </>
  );
}
