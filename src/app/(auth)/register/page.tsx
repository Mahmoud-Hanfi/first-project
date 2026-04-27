"use client";
import { Button } from "@/components/ui/button";
import {
  FaFacebookF,
  FaGoogle,
  FaShieldHalved,
  FaStar,
  FaTruckFast,
  FaUserPlus,
} from "react-icons/fa6";
import personRegister from "@/assets/person.png";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import React from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { myRegisterSchema, RegisterSchemaType } from "@/schemas/type.shema";
import { userRegister } from "@/actions/auth.action";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import Link from "next/link";
import UnderPage from "@/app/_components/UnderPage/UnderPage";

export default function register() {
  const [serverError, setServerError] = React.useState("");

  const form = useForm<RegisterSchemaType>({
    defaultValues: {
      name: "",
      email: "",
      password: "",
      rePassword: "",
      phone: "",
    },
    resolver: zodResolver(myRegisterSchema),
  });

  const { handleSubmit, control } = form;
  const navigate = useRouter();

  async function mySupmit(data: RegisterSchemaType) {
    console.log(data);

    const isRegisterSuccessfully = await userRegister(data);

    if (isRegisterSuccessfully) {
      toast.success("you registerd successfully ❤️", {
        duration: 3000,
        position: "top-center",
      });

      setTimeout(() => {
        navigate.push("/login");
      }, 3000);
    } else {
      toast.error("we can't register now 🔴", {
        duration: 3000,
        position: "top-center",
      });
    }
  }

  return (
    <>
      <section className="flex flex-col lg:flex-row items-start justify-center gap-10 lg:gap-16 my-10 px-4">
        {/* LEFT SIDE */}
        <div className="w-full lg:w-[550px]">
          <h1 className="text-3xl lg:text-4xl font-bold text-[#364153]">
            Welcome to <span className="text-[#16A34A]">FreshCart</span>
          </h1>

          <p className="mt-4 text-[#364153] font-medium text-base lg:text-[20px]">
            Join thousands of happy customers who enjoy fresh groceries
            delivered right to their doorstep.
          </p>

          <div className="flex items-start gap-4 my-5">
            <span className="bg-[#BBF7D0] rounded-full p-4">
              <FaStar className="text-[#16A34A]" />
            </span>
            <div>
              <h4 className="font-semibold text-[#364153]">Premium Quality</h4>
              <p className="text-[#4A5565] text-sm lg:text-base">
                Premium quality products sourced from trusted suppliers.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4 my-5">
            <span className="bg-[#BBF7D0] rounded-full p-4">
              <FaTruckFast className="text-[#16A34A]" />
            </span>
            <div>
              <h4 className="font-semibold text-[#364153]">Fast Delivery</h4>
              <p className="text-[#4A5565] text-sm lg:text-base">
                Same-day delivery available in most areas.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4 my-5">
            <span className="bg-[#BBF7D0] rounded-full p-4">
              <FaShieldHalved className="text-[#16A34A]" />
            </span>
            <div>
              <h4 className="font-semibold text-[#364153]">Secure Shopping</h4>
              <p className="text-[#4A5565] text-sm lg:text-base">
                Your data and payments are completely secure.
              </p>
            </div>
          </div>

          <div className="w-full shadow-md p-4 mt-6 rounded-lg">
            <div className="flex items-center gap-3">
              <img
                src={personRegister.src}
                className="w-10 h-10 lg:w-[48px] lg:h-[48px]"
              />

              <div>
                <h4 className="text-[#364153] font-medium">Sarah Johnson</h4>

                <div className="flex text-[#FFDF20]">
                  <FaStar />
                  <FaStar />
                  <FaStar />
                  <FaStar />
                  <FaStar />
                </div>
              </div>
            </div>

            <p className="mt-3 italic text-[#4A5565] text-sm lg:text-base">
              "FreshCart has transformed my shopping experience. The quality of
              the products is outstanding."
            </p>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="w-full lg:w-[550px] shadow-lg rounded-lg p-4 lg:p-6">
          <div className="text-center">
            <h2 className="text-[#364153] text-2xl lg:text-[30px] font-semibold">
              Create Your Account
            </h2>

            <p className="text-sm lg:text-base text-[#364153] my-3">
              Start your fresh journey with us today
            </p>
          </div>

          {/* SOCIAL */}
          <div className="flex flex-col sm:flex-row gap-3 mt-4">
            <button className="flex items-center justify-center gap-3 w-full border-2 border-[#D1D5DC] py-2 px-4 rounded-[8px] hover:bg-[#F3F4F6] transition">
              <FaGoogle className="text-[#FB2C36]" />
              Google
            </button>

            <button className="flex items-center justify-center gap-3 w-full border-2 border-[#E5E7EB] py-2 px-4 rounded-[8px] hover:bg-[#F3F4F6] transition">
              <FaFacebookF className="text-[#155DFC]" />
              Facebook
            </button>
          </div>

          {/* OR */}
          <div className="flex items-center my-6">
            <div className="flex-grow h-px bg-gray-300"></div>
            <span className="px-4 text-sm text-[#6A7282]">OR</span>
            <div className="flex-grow h-px bg-gray-300"></div>
          </div>

          {/* FORM */}
          <form
            onSubmit={handleSubmit(mySupmit)}
            className="flex flex-col gap-5"
          >
            {/* NAME */}
            <Controller
              name="name"
              control={control}
              render={({ field, fieldState }) => (
                <Field>
                  <FieldLabel>Name*</FieldLabel>
                  <Input
                    type="text"
                    {...field}
                    placeholder="Ali"
                    className={`w-full h-[42px] border  border-[#99A1AF66] pt-[9px] pr-[12px] pb-[10px] pl-[12px]  rounded-[6px] ${fieldState.invalid ? "border-red-500" : ""}`}
                  />
                  {fieldState.error && (
                    <p className="text-red-500 text-sm">
                      {fieldState.error.message}
                    </p>
                  )}
                </Field>
              )}
            />

            {/* EMAIL */}
            <Controller
              name="email"
              control={control}
              render={({ field, fieldState }) => (
                <Field>
                  <FieldLabel>Email*</FieldLabel>
                  <Input
                    type="email"
                    placeholder="ali@example.com"
                    {...field}
                    className={`w-full h-[42px] border  border-[#99A1AF66] pt-[9px] pr-[12px] pb-[10px] pl-[12px]  rounded-[6px] ${fieldState.invalid ? "border-red-500" : ""}`}
                  />
                  {fieldState.error && (
                    <p className="text-red-500 text-sm">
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
                  <FieldLabel>Password*</FieldLabel>
                  <Input
                    placeholder="create a strong password"
                    type="password"
                    {...field}
                    className={`w-full h-[42px] border  border-[#99A1AF66] pt-[9px] pr-[12px] pb-[10px] pl-[12px]  rounded-[6px] ${fieldState.invalid ? "border-red-500" : ""}`}
                  />
                  {fieldState.error && (
                    <p className="text-red-500 text-sm">
                      {fieldState.error.message}
                    </p>
                  )}
                </Field>
              )}
            />

            {/* CONFIRM */}
            <Controller
              name="rePassword"
              control={control}
              render={({ field, fieldState }) => (
                <Field>
                  <FieldLabel>Confirm Password*</FieldLabel>
                  <Input
                    placeholder="confirm your password"
                    type="password"
                    {...field}
                    className={`w-full h-[42px] border  border-[#99A1AF66] pt-[9px] pr-[12px] pb-[10px] pl-[12px]  rounded-[6px] ${fieldState.invalid ? "border-red-500" : ""}`}
                  />
                  {fieldState.error && (
                    <p className="text-red-500 text-sm">
                      {fieldState.error.message}
                    </p>
                  )}
                </Field>
              )}
            />

            {/* PHONE */}
            <Controller
              name="phone"
              control={control}
              render={({ field, fieldState }) => (
                <Field>
                  <FieldLabel>Phone*</FieldLabel>
                  <Input
                    placeholder="+1234 567 8900"
                    type="tel"
                    {...field}
                    className={`w-full h-[42px] border  border-[#99A1AF66] pt-[9px] pr-[12px] pb-[10px] pl-[12px]  rounded-[6px] ${fieldState.invalid ? "border-red-500" : ""}`}
                  />
                  {fieldState.error && (
                    <p className="text-red-500 text-sm">
                      {fieldState.error.message}
                    </p>
                  )}
                </Field>
              )}
            />

            {/* SERVER ERROR */}
            {serverError && (
              <p className="text-red-500 text-center">{serverError}</p>
            )}

            {/* BUTTON */}
            <Button
              type="submit"
              className="bg-[#16A34A] h-[40px] py-3 rounded-[8px] hover:bg-[#15803D]"
            >
              Create My Account
            </Button>

            <h4 className="text-center text-sm text-[#364153]">
              Already have an account?
              <Link href="/login" className="text-[#16A34A]">
                Sign In
              </Link>
            </h4>
          </form>
        </div>
      </section>

      <UnderPage />
    </>
  );
}
