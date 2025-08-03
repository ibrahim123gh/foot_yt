import { Navlinks } from "@/constant/constant";
import Link from "next/link";
import React from "react";
import { CgClose } from "react-icons/cg";

type Props = {
  showNav: boolean;
  setShowNav: React.Dispatch<React.SetStateAction<boolean>>;
};
const MobileNav = ({ setShowNav, showNav }: Props) => {
  const navShow = showNav ? "translate-x-0" : "-translate-x-full";
  return (
    <div className="">
      <div
        className={`w-full fixed h-screen ${navShow} delay-200 bg-black/75 transition-all duration-500 inset-0 z-[1002]`}
      ></div>
      <div
        className={`bg-blue-950 fixed flex flex-col justify-center space-y-6 w-[80%] sm:w-[60%] transition-all transform duration-500 ${navShow} z-[1003] delay-300 h-screen`}
      >
        {Navlinks.map((item) => {
          return (
            <Link
              onClick={() => setShowNav(false)}
              key={item.id}
              href={item.url}
            >
              <p className="text-white w-fit pb-1 border-b-[1.5px] ml-12 font-bold text-[30px] border-white">
                {item.label}
              </p>
            </Link>
          );
        })}
        <CgClose
          onClick={() => setShowNav(false)}
          className="w-7 h-7 sm:w-8 sm:h-8 text-white absolute top-[0.9rem] right-[1.4rem]"
        />
      </div>
    </div>
  );
};

export default MobileNav;
