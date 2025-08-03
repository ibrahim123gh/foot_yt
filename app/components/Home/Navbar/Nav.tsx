"use client";
import { Navlinks } from "@/constant/constant";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import { HiBars3BottomRight } from "react-icons/hi2";
import { MdDeliveryDining } from "react-icons/md";
import ThemeToggler from "../../Helper/ThemeToggler";

type props = {
  setShowNav: React.Dispatch<React.SetStateAction<boolean>>;
};
const Nav = ({ setShowNav }: props) => {
  const [navBg, setNavBg] = useState(false);

  useEffect(() => {
    const handleNav = () => {
      if (window.scrollY > 90) setNavBg(true);
      if (window.scrollY < 90) setNavBg(false);
    };
    window.addEventListener("scroll", handleNav);
    return () => window.removeEventListener("scroll", handleNav);
  }, []);
  return (
    <div
      className={`transition-all ${
        navBg ? "bg-white dark:bg-gray-900 shadow-md" : "fixed "
      } duration-200 fixed w-full h-[12vh] z-[100]`}
    >
      <div className="flex items-center justify-between w-[90%] xl:w-[80%] mx-auto h-full">
        <div className="flex items-center space-x-2">
          <div className="flex items-center justify-center w-10 h-10 bg-gray-950 dark:bg-white rounded-full">
            <MdDeliveryDining className="w-6 h-6 text-white dark:text-green-950" />
          </div>
          <h1 className="text-xl md:text-2xl hidden dark:text-white sm:block text-black font-bold">
            Foodie
          </h1>
        </div>
        <div className="hidden lg:flex items-center space-x-10">
          {Navlinks.map((item) => {
            return (
              <Link
                key={item.id}
                href={item.url}
                className="text-black hover:text-green-700 dark:text-white dark:hover:text-green-700 font-bold transition-all duration-200"
              >
                <p>{item.label}</p>
              </Link>
            );
          })}
        </div>
        <div className="flex items-center space-x-3">
          <button className="text-white dark:text-black px-8 py-2 rounded-xl bg-blue-950 dark:bg-white transition-all duration-200 hover:bg-black dark:hover:bg-green-200 cursor-pointer font-bold">
            Join Now
          </button>
          <ThemeToggler />
          <HiBars3BottomRight
            onClick={() => setShowNav(true)}
            className="w-6 h-6 text-blue-950 dark:text-white block sm:hidden"
          />
        </div>
      </div>
    </div>
  );
};

export default Nav;
