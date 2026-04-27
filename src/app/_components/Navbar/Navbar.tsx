"use client";
import { GiShoppingCart } from "react-icons/gi";
import { CiHeart } from "react-icons/ci";
import { FaCartShopping } from "react-icons/fa6";
import { FiUser } from "react-icons/fi";
import logonav from "../../../assets/cart.png";
import * as React from "react";
import Link from "next/link";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import { Button } from "@base-ui/react";
import Image from "next/image";
import { useSession } from "next-auth/react";
import { CartContext } from "@/Context/CartContext";
import { WishListContext } from "@/Context/WishLIstContext";

const components: { title: string; href: string; description: string }[] = [
  {
    title: "Alert Dialog",
    href: "/docs/primitives/alert-dialog",
    description:
      "A modal dialog that interrupts the user with important content and expects a response.",
  },
  {
    title: "Hover Card",
    href: "/docs/primitives/hover-card",
    description:
      "For sighted users to preview content available behind a link.",
  },
  {
    title: "Progress",
    href: "/docs/primitives/progress",
    description:
      "Displays an indicator showing the completion progress of a task, typically displayed as a progress bar.",
  },
  {
    title: "Scroll-area",
    href: "/docs/primitives/scroll-area",
    description: "Visually or semantically separates content.",
  },
  {
    title: "Tabs",
    href: "/docs/primitives/tabs",
    description:
      "A set of layered sections of content—known as tab panels—that are displayed one at a time.",
  },
  {
    title: "Tooltip",
    href: "/docs/primitives/tooltip",
    description:
      "A popup that displays information related to an element when the element receives keyboard focus or the mouse hovers over it.",
  },
];

export default function Navbar() {
  const { data: mySessionData, status } = useSession();
  // cartcontext
  const context = React.useContext(CartContext);
  if (!context) {
    throw new Error("Not Exist");
  }
  const { numberOfCartItem, setnumberOfCartItem } = context;

  // wishlistcontext
  const contextWith = React.useContext(WishListContext);
  if (!contextWith) {
    throw new Error("Not Exist");
  }
  const { setnumberOfWithList, numberOfWithList } = contextWith;

  return (
    <NavigationMenu className="max-w-full!  md:px-28 px-6 py-2 bg-slate-100 sticky top-0 z-50">
      <NavigationMenuList className="flex justify-between">
    
        <div className="flex gap-1  items-center">
          <Image
            src={logonav}
            alt="FreshCart Logo"
            width={35}
            height={35}
            className="object-contain"
          />
          <h5 className="text-2xl font-bold">
            <Link href={"/"}>FreshCart</Link>
          </h5>
        </div>
        <NavigationMenuItem className="flex md:hidden">
          <NavigationMenuTrigger>Components</NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul className="grid w-100 gap-2 md:w-125 md:grid-cols-2 lg:w-150">
              {components.map((component) => (
                <ListItem
                  key={component.title}
                  title={component.title}
                  href={component.href}
                >
                  {component.description}
                </ListItem>
              ))}
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>

        <div className="hidden md:flex gap-10">
          <NavigationMenuList className="flex  max-w-fit gap-6">
            <NavigationMenuItem>
              <Link href="/" className="hover:text-[#16A34A] transition">
                Home
              </Link>
            </NavigationMenuItem>
            <NavigationMenuItem>
              <Link href="/shop" className="hover:text-[#16A34A] transition">
                Shop
              </Link>
            </NavigationMenuItem>
            <NavigationMenuItem>
              
              <NavigationMenuTrigger className="hover:text-[#16A34A] transition">
                Categories
              </NavigationMenuTrigger>
              <NavigationMenuContent>
                <ul className="w-50 p-2">
                  <li>
                    <Link
                      href="/categories"
                      className="block px-4 py-2 rounded-md hover:bg-gray-100"
                    >
                      All Categories
                    </Link>
                  </li>
                  <li>
                    <Link
                      href={"/categoriedetails/6439d2d167d9aa4ca970649f"}
                      className="block px-4 py-2 rounded-md hover:bg-gray-100"
                    >
                      Electronics
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/categoriedetails/6439d58a0049ad0b52b9003f"
                      className="block px-4 py-2 rounded-md hover:bg-gray-100"
                    >
                      Women's Fashion
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/categoriedetails/6439d5b90049ad0b52b90048"
                      className="block px-4 py-2 rounded-md hover:bg-gray-100"
                    >
                      Men's Fashion
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/categoriedetails/6439d30b67d9aa4ca97064b1"
                      className="block px-4 py-2 rounded-md hover:bg-gray-100"
                    >
                      Beauty & Healthy
                    </Link>
                  </li>
                </ul>
              </NavigationMenuContent>
            </NavigationMenuItem>
            <NavigationMenuItem>
              <Link href="/brands" className="hover:text-[#16A34A] transition">
                Brands
              </Link>
            </NavigationMenuItem>
          </NavigationMenuList>

          <NavigationMenuList className="hidden md:flex max-w-fit gap-4">
            <NavigationMenuItem>
              <Link
                className="p-[10px relative 10px 14.5px 10px] inline-flex items-center justify-center p-2 rounded-full hover:bg-[#F3F4F6] transition "
                href="/wishlist"
              >
                <CiHeart className="w-6.25 h-7 stroke-1 text-[#6A7282] hover:text-[#16A34A]  " />
                {numberOfWithList !== 0 && (
                  <div className="absolute text-white  top-0.5 inset-e-0 bg-[#FB2C36] size-4.5 rounded-full flex justify-center items-center">
                    <span className="text-[10px]">{numberOfWithList}</span>
                  </div>
                )}
              </Link>
            </NavigationMenuItem>
            <NavigationMenuItem>
              <Link
                className="relative p-[10px 10px 14.5px 10px] inline-flex items-center justify-center p-2 rounded-full hover:bg-[#F3F4F6] transition "
                href="/cart"
              >
                <FaCartShopping className="w-6.25 h-5.25 text-[#6A7282] hover:text-[#16A34A]" />
                {numberOfCartItem !== 0 && (
                  <div className="absolute text-white  -top-0.75 -inset-e-0.5 bg-[#16A34A] size-4.5 rounded-full flex justify-center items-center">
                    <span className="text-[12px]">{numberOfCartItem}</span>
                  </div>
                )}
              </Link>
            </NavigationMenuItem>
            <NavigationMenuItem>
              {status === "unauthenticated" ? (
                <Link href="/login">
                  <Button className="flex gap-2 items-center bg-[#16A34A] py-2.5 px-5 rounded-3xl text-white ">
                    <FiUser />
                    Sign in
                  </Button>
                </Link>
              ) : (
                ""
              )}
            </NavigationMenuItem>
          </NavigationMenuList>
        </div>
      </NavigationMenuList>
    </NavigationMenu>
  );
}

function ListItem({
  title,
  children,
  href,
  ...props
}: React.ComponentPropsWithoutRef<"li"> & { href: string }) {
  return (
    <li {...props}>
      <NavigationMenuLink>
        <Link href={href}>
          <div className="flex flex-col gap-1 text-sm">
            <div className="leading-none font-medium">{title}</div>
            <div className="line-clamp-2 text-muted-foreground">{children}</div>
          </div>
        </Link>
      </NavigationMenuLink>
    </li>
  );
}
