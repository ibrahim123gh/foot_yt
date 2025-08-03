import Image from "next/image";
import React from "react";
type Props = {
  images: string;
  title: string;
};

const RestaurantCard = ({ images, title }: Props) => {
  return (
    <div>
      <Image
        src={images}
        alt="images"
        width={400}
        height={400}
        className="w-full h-[250px] object-cover"
      />
      <h1 className="mt-4 w-fit dark:hover:text-amber-300 transition-all duration-200 hover:text-blue-950 text-base sm:text-lg cursor-pointer font-bold">
        {title}
      </h1>
      <div className="flex items-center gap-4 mt-4">
        <p className="px-3 py-1.5 rounded-full bg-blue-950 text-white w-fit text-sm sm:text-base font-semibold">
          American
        </p>
        <p className="px-3 py-1.5 rounded-full bg-blue-950 text-white w-fit text-sm sm:text-base font-semibold">
          Fast Food
        </p>
        <p className="px-3 py-1.5 rounded-full bg-blue-950 text-white w-fit text-sm sm:text-base font-semibold">
          Burgers
        </p>
      </div>
    </div>
  );
};

export default RestaurantCard;
