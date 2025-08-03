import Image from "next/image";
import React from "react";
import { FaApple, FaGooglePlay } from "react-icons/fa";

const MobileApp = () => {
  return (
    <div className="w-[80%] mx-auto py-16">
      <div
        className="flex sm:flex-row flex-col items-center gap-10"
        data-aos="zoom-in"
        data-aos-anchor-placement="top-center"
        data-aos-delay="200"
      >
        <Image src="/images/app.png" alt="image" width={700} height={700} />
        <div className="flex flex-col gap-6">
          <h1 className="text-4xl font-extrabold">
            Connecting our user with iOS & Android apps. Download from iTune &
            Play store
          </h1>
          <p className="text-base">
            Pick one of our stock themes, or create your custom theme with the
            most advanced theme editor on any online survey building tool. We’re
            driven beyond just finishing the projects. We want to find solutions
            using our website & apps.
          </p>
          <div className="flex sm:flex-row flex-col gap-2">
            <div className="bg-black p-3 w-fit flex items-center gap-2 rounded-lg border-gray-200 border-[1px]">
              <FaApple className="w-6 h-6 text-white" />
              <div className="flex flex-col text-white">
                <p className="text-sm">Download on the </p>
                <p className="font-bold">App Store</p>
              </div>
            </div>
            <div className="bg-black p-3 w-fit flex items-center gap-2 rounded-lg border-gray-200 border-[1px]">
              <FaGooglePlay className="w-6 h-6 text-white" />
              <div className="flex flex-col text-white">
                <p className="text-sm">Download on the </p>
                <p className="font-bold">Google Store</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MobileApp;
