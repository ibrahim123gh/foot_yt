import React from "react";
import RestaurantCard from "./RestaurantCard";

const Restaurant = () => {
  return (
    <div className="py-16">
      <h1 className="text-center font-extrabold text-xl sm:text-2xl">
        Available Restaurant Nearby Area
      </h1>
      <div className="w-[80%] mx-auto grid md:grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-10 mt-14">
        <div data-aos="fade-up" data-aos-anchor-placement="top-center">
          <RestaurantCard
            images="/images/r1.jpg"
            title="Pizza Hut Delicious Pizza"
          />
        </div>
        <div
          data-aos="fade-up"
          data-aos-anchor-placement="top-center"
          data-aos-delay="200"
        >
          <RestaurantCard
            images="/images/r2.jpg"
            title="Chipotle Mexican Grill (2675 Geary Boulevard)"
          />
        </div>
        <div
          data-aos="fade-up"
          data-aos-anchor-placement="top-center"
          data-aos-delay="300"
        >
          <RestaurantCard
            images="/images/r3.jpg"
            title="McDonald's® Burgers (Fillmore)"
          />
        </div>
        <div
          data-aos="fade-up"
          data-aos-anchor-placement="top-center"
          data-aos-delay="400"
        >
          <RestaurantCard
            images="/images/r4.jpg"
            title="The Baked Bear San Francisco"
          />
        </div>
        <div
          data-aos="fade-up"
          data-aos-anchor-placement="top-center"
          data-aos-delay="500"
        >
          <RestaurantCard
            images="/images/r5.jpg"
            title="Shake Shack (3060 Fillmore Street)"
          />
        </div>
        <div
          data-aos="fade-up"
          data-aos-anchor-placement="top-center"
          data-aos-delay="600"
        >
          <RestaurantCard
            images="/images/r6.jpg"
            title="Chubby Noodle Chinese Takeout"
          />
        </div>
      </div>
      <div className="mt-16 text-center">
        <button className="sm:px-12 px-9 py-2.5 sm:py-4 cursor-pointer dark:text-black dark:bg-cyan-400 dark:hover:bg-cyan-300 bg-cyan-700 hover:bg-cyan-950 transition-colors duration-300 rounded-full text-white font-bold sm:text-lg text-base">
          Discover More &rarr;
        </button>
      </div>
    </div>
  );
};

export default Restaurant;
