import Image from "next/image";
import React from "react";
import { FaApple, FaGooglePlay, FaLocationArrow } from "react-icons/fa";
import { GrMapLocation } from "react-icons/gr";

const Hero = () => {
  return (
    <div className="h-screen relative w-full flex justify-center flex-col">
      <div className="w-[90%] md:w-[80%] mx-auto grid items-center gap-10 grid-cols-1 lg:grid-cols-2">
        <div data-aos="fade-up">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold leading-[4rem]">
            Your favorite food, <span className="text-pink-600">delivered</span>{" "}
            your home
          </h1>
          <p className="font-semibold my-8 sm:text-base text-sm">
            Food, drinks, groceries and more available for delivery and pickup
          </p>
          <div className="max-w-md w-full">
            <div className="bg-gray-100 flex items-center overflow-hidden shadow-md h-14">
              <div className="text-gray-500 px-4">
                <GrMapLocation className="w-5 h-5 text-black" />
              </div>
              <input
                type="text"
                placeholder="Enter your address"
                className="flex-1 px-3 outline-none text-black bg-transparent h-full text-sm"
              />
              <button className="h-full cursor-pointer transition-all duration-300 hover:bg-green-950 px-4 bg-black dark:bg-gray-800">
                <FaLocationArrow className="text-white" />
              </button>
            </div>
          </div>
          <div>
            <p className="font-semibold my-8 sm:text-base text-sm">
              Apps Available to download on
            </p>
            <div className="flex items-center space-x-4 max-w-md">
              <a
                href="#_"
                className="flex items-center hover:text-white hover:bg-black space-x-4 border-[1px] px-4 py-2 rounded-sm"
              >
                <FaApple className="w-7 h-7" />

                <div className="flex flex-col">
                  <p className="text-sm">Download on the </p>
                  <p className="font-bold">App Store</p>
                </div>
              </a>
              <a
                href="#_"
                className="flex items-center space-x-4 hover:text-white hover:bg-black  border-[1px] px-4 py-2 rounded-sm"
              >
                <FaGooglePlay className="w-7 h-7" />

                <div className="flex flex-col">
                  <p className="text-sm">Download on the </p>
                  <p className="font-bold">Google Store</p>
                </div>
              </a>
            </div>
          </div>
        </div>
        <div data-aos="fade-left" data-aos-delay="150" className="mx-auto hidden lg:block">
          <Image src="/images/hero.png" alt="" width={500} height={500} />
        </div>
      </div>
    </div>
  );
};

export default Hero;
