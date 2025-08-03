"use client";
import React, { useEffect, useState } from "react";
import { FaArrowUp } from "react-icons/fa";

const ScrollToTop = () => {
  const [isShow, setIsShow] = useState(false);

  useEffect(() => {
    const isToggle = () => {
      if (window.scrollY > 300) {
        setIsShow(true);
      } else {
        setIsShow(false);
      }
    };

    window.addEventListener("scroll", isToggle);

    return () => window.removeEventListener("scroll", isToggle);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };
  return (
    <div className="fixed bottom-4 right-4">
      {isShow && (
        <button
          className="bg-cyan-300 scroll-smooth w-12 h-12 rounded-full text-white flex items-center justify-center cursor-pointer"
          onClick={scrollToTop}
        >
          <FaArrowUp />
        </button>
      )}
    </div>
  );
};

export default ScrollToTop;
