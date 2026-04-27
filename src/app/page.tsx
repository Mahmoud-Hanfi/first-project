import Image from "next/image";
import Featured from "./_components/FeatProducts/Featured";
import img1 from "../assets/sliderphoto.png"
import img2 from "../assets/sliderphoto2.png"
import img3 from "../assets/sliderphoto3.png"
import Slider from "./_components/Slider/Slider";
import HomeCategories from "./_components/HomeCategories/HomeCategories";
import { lazy } from "react";
import UnderSlider from "./_components/UnderSlider/UnderSlider";
export default function Home() {
  return <>
  <div className="min-h-screen">
    <Slider  listOfImage={[{
      src: img1.src,
      title: "Fresh Products Delivered to your Door",
      description: "Get 20% off your first order",
      button1: "Shop Now",
      button2: "View Details",
    },
    {
      src: img2.src,
      title: "Premium Quality Guaranteed",
      description: "Fresh from farm to your table",
      button1: "Shop Now",
      button2: "Learn More",
    },
    {
      src: img3.src,
      title: "Fast & Free Delivery",
      description: "Same day delivery available",
      button1: "Order Now",
      button2: "Delivery Info",
    },]}/>

    <UnderSlider />

    <HomeCategories />

   <Featured />
  </div>
  </>
}
