import Image from "next/image";
import React from "react";

type Props = {
  title: string;
  description: string;
  num: string;
  image: string;
};

const HowItWorkCart = ({ title, description, num, image }: Props) => {
  return (
    <div className="relative">
      <Image
        src={image}
        alt="image"
        width={250}
        height={250}
        className="object-cover mx-auto"
      />
      <span className="w-14 h-14 flex items-center justify-center rounded-full bg-pink-600 text-white absolute top-0 left-0 font-bold text-xl">
        {num}
      </span>
      <h1 className="text-center text-xl font-bold mt-4">{title}</h1>
      <p className="text-center mt-4 text-gray-700 sm:w-[80%] mx-auto dark:text-gray-300 font-medium">
        {description}
      </p>
      <p className="text-blue-700 text-center mt-4 transition-all duration-300 font-semibold cursor-pointer hover:text-blue-500">Start Earning &rarr;</p>
    </div>
  );
};

export default HowItWorkCart;
