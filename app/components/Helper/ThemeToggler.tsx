"use client";
import { useTheme } from "next-themes";
import React, { useEffect, useState } from "react";
import { BiMoon, BiSun } from "react-icons/bi";

const ThemeToggler = () => {
  const [mounted, setMounted] = useState(false);

  const { theme, setTheme, systemTheme } = useTheme();

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;
  const currentTheme = theme === "system" ? systemTheme : theme;
  return (
    <button
      onClick={() => setTheme(currentTheme === "dark" ? "light" : "dark")}
      className="bg-blue-950 transition-all duration-300 delay-150 p-2 w-10 h-10 dark:bg-white dark:hover:bg-green-200 rounded-full flex items-center justify-center text-black dark:text-white"
    >
      {currentTheme === "dark" ? (
        <BiSun className="w-7 h-7 text-white dark:text-black cursor-pointer" />
      ) : (
        <BiMoon className="w-7 h-7 text-white dark:text-black cursor-pointer" />
      )}
    </button>
  );
};

export default ThemeToggler;
