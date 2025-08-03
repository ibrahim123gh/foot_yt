import React from "react";

const Category = () => {
  const categories = [
    { name: "Pizza" },
    { name: "Breakfast" },
    { name: "Japanese" },
    { name: "Halal" },
    { name: "Dessert" },
    { name: "Lebanese" },
    { name: "American" },
    { name: "Sushi" },
    { name: "Greek" },
    { name: "Thai" },
    { name: "Vegetarian" },
    { name: "Italian" },
    { name: "Mexican" },
    { name: "Indian" },
    { name: "Chinese" },
    { name: "Breakfast" },
    { name: "Burgers" },
  ];
  return (
    <div className="my-14">
      <h1 className="text-xl sm:text-2xl font-extrabold text-center">
        Popular categories by food
      </h1>
      <div className="w-[90%] mx-auto mt-8">
        <div className="flex flex-wrap justify-center gap-5">
          {categories.map((category, i) => {
            return (
              <span
                data-aos="zoom-in"
                data-aos-anchor-placement="top-center"
                data-aos-delay={i * 100}
                key={i}
                className="px-5 text-lg font-bold dark:bg-gray-900 sm:text-xl py-2.5 bg-gray-100 rounded-full hover:bg-green-400 hover:text-white transition-all duration-300 cursor-pointer"
              >
                {category.name}
              </span>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Category;
