import Image from "next/image";
import React from "react";
import { FaStar } from "react-icons/fa";

type Props = {
  reviewTitle: string;
  userName: string;
  userImage: string;
  role: string;
};

const ReviewCard = ({ reviewTitle, userName, userImage, role }: Props) => {
  return (
    <div className="bg-gray-200 dark:bg-gray-900 p-6 rounded-lg mr-4">
      <h1 className="text-xl font-extrabold mb-2">{reviewTitle}</h1>
      <div className="flex items-center mb-2">
        <FaStar className="text-yellow-500 w-5 h-5" />
        <FaStar className="text-yellow-500 w-5 h-5" />
        <FaStar className="text-yellow-500 w-5 h-5" />
        <FaStar className="text-yellow-500 w-5 h-5" />
        <FaStar className="text-yellow-500 w-5 h-5" />
      </div>
      <p className="text-gray-700 dark:text-gray-300 font-medium">
        Web Developer Awesome Work! Lorem ipsum dolor sit amet consectetur,
        adipisicing elit. Consequatur officiis laudantium numquam aliquam eum
        veniam ad sit. Excepturi, ex nisi.
      </p>
      <p className="block h-[1px] dark:bg-gray-700 my-6 bg-gray-300 w-full"></p>
      <div className="flex items-center gap-5">
        <Image
          src={userImage}
          alt="image"
          width={60}
          height={60}
          className="object-cover"
        />
        <div>
          <h3 className="text-xl font-bold">{userName}</h3>
          <p className="text-base">{role}</p>
        </div>
      </div>
    </div>
  );
};

export default ReviewCard;
