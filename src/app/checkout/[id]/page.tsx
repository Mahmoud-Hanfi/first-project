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
import { useParams, useRouter } from "next/navigation";
import { LoginSchema, LoginType } from "@/schemas/type.shema";
import { userLogin } from "@/actions/auth.action";
import { signIn } from "next-auth/react";
import { error } from "console";
import { useTheme } from "next-themes";
import { FaClock, FaFacebookF, FaGoogle, FaTruck } from "react-icons/fa";
import UnderPage from "@/app/_components/UnderPage/UnderPage";
import Link from "next/link";
import { ChechOutSchema, CheckoutSchemaType } from "@/schemas/checkout.schems";
import { onlinePayment } from "@/actions/checkout.action";

export default function Checkout() {
  const {id} : {id : string} = useParams()
  
  
  const form = useForm<CheckoutSchemaType>({
    defaultValues: {
      details: "",
      phone: "",
      city:""
    },
    resolver: zodResolver(ChechOutSchema),
  });

  const { register, handleSubmit, control } = form;
  async function mySupmit(data: CheckoutSchemaType) {
    
    console.log("data", data);
    
    const res = await onlinePayment(id , "", data)
    if(res.status === "success"){
      window.location.href = res.session.url
    }
    
  }

  return (
    <>
      <section className="flex flex-col lg:flex-row items-center gap-10 my-10 px-4 lg:px-20">
        {/* LEFT SIDE */}
        

        {/* RIGHT SIDE */}
        <div className="w-full lg:w-[50%] shadow-lg rounded-lg p-4 sm:p-6">
        

          {/* FORM */}
          <form
            onSubmit={handleSubmit(mySupmit)}
            className="flex flex-col gap-4 w-full max-w-[520px] mx-auto"
          >
            {/* details */}
            <Controller
              name="details"
              control={control}
              render={({ field, fieldState }) => (
                <Field>
                  <FieldLabel htmlFor="details">details</FieldLabel>

                  <div className="relative">
                    {/* ICON */}
                    <FaEnvelope className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

                    <Input
                    type="text"
                    id="details"
                      {...field}
                      placeholder="Enter your details"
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

            {/* phone */}
            <Controller
              name="phone"
              control={control}
              render={({ field, fieldState }) => (
                <Field>
                  <FieldLabel htmlFor="phone">phone</FieldLabel>

                  <div className="relative">
                    {/* ICON */}
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
                      <FaLock />
                    </span>

                    <Input
                      type="tel"
                      id="phone"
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
             {/* city */}
            <Controller
              name="city"
              control={control}
              render={({ field, fieldState }) => (
                <Field>
                  <FieldLabel htmlFor="city">city</FieldLabel>

                  <div className="relative">
                    {/* ICON */}
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
                      <FaLock />
                    </span>

                    <Input
                      type="text"
                      id="city"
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

            

            {/* BUTTON */}
            <Button
              type="submit"
              className="bg-[#16A34A] w-full h-[52px]  py-3 px-4 cursor-pointer rounded-[12px]   hover:bg-[#15803D]"
            >
              checkbox
            </Button>

           

            
          </form>
        </div>
      </section>

      <UnderPage />
    </>
  );
}

