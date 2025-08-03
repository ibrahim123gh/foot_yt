import Image from "next/image";
import React from "react";

const Feature = () => {
  const data = [
    {
      id: 1,
      title: "Analytics Business",
      description:
        "We’re driven beyond just finishing the projects. We want to find smart solutions.",
      image: "/images/f1.svg",
    },
    {
      id: 2,
      title: "Largest People",
      description:
        "We’re driven beyond just finishing the projects. We want to find smart solutions.",
      image: "/images/f2.svg",
    },
    {
      id: 3,
      title: "Wide Coverage Map",
      description:
        "We’re driven beyond just finishing the projects. We want to find smart solutions.",
      image: "/images/f3.svg",
    },
    {
      id: 4,
      title: "Artificial Intelligence",
      description:
        "We’re driven beyond just finishing the projects. We want to find smart solutions.",
      image: "/images/f4.svg",
    },
    {
      id: 5,
      title: "Trusted & Secure",
      description:
        "We’re driven beyond just finishing the projects. We want to find smart solutions.",
      image: "/images/f5.svg",
    },
    {
      id: 6,
      title: "Mobile Apps",
      description:
        "We’re driven beyond just finishing the projects. We want to find smart solutions.",
      image: "/images/f6.svg",
    },
  ];
  return (
    <div className="py-16">
      <h1 className="text-xl sm:text-2xl font-extrabold text-center">
        Meet our Quality Features
      </h1>
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-10 mt-14">
        {data.map((item,i) => {
          return (
            <div
              key={item.id}
              data-aos="fade-up"
              data-aos-anchor-placement="top-center"
              data-aos-delay={i * 100}
            >
              <Image
                src={item.image}
                alt="image"
                width={100}
                height={100}
                className="object-cover mx-auto"
              />
              <h1 className="text-center text-xl font-bold mt-4">
                {item.title}
              </h1>
              <p className="text-center mt-4 text-gray-700 sm:w-[80%] mx-auto dark:text-gray-300 font-medium">
                {item.description}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Feature;
