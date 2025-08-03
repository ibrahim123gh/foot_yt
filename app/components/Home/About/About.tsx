import Image from "next/image";
import React from "react";

const About = () => {
  const data = [
    {
      id: 1,
      num: "01",
      title: "Easy to use application",
      description:
        "We’re driven beyond just finishing the projects. We want to find solutions using our website & apps",
    },
    {
      id: 2,
      num: "02",
      title: "Deliver Food within 30 min",
      description:
        "We’re driven beyond just finishing the projects. We want to find solutions using our website & apps",
    },
    {
      id: 3,
      num: "03",
      title: "100% Reliable with Privacy",
      description:
        "We’re driven beyond just finishing the projects. We want to find solutions using our website & apps",
    },
  ];
  return (
    <div className="py-16">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 w-[80%] mx-auto items-center">
        <div
          data-aos="fade-right"
          data-aos-anchor-placement="top-center"
        >
          <Image
            src={"/images/a.png"}
            alt="image"
            width={800}
            height={800}
            className="object-cover"
          />
        </div>
        <div className="flex flex-col gap-4">
          <h1 className="text-lg md:text-4xl font-extrabold">
            We deliver our products as fast as superman can do
          </h1>
          <p className="text-sm md:text-base leading-6 font-bold text-gray-600">
            Lorem ipsum, dolor sit amet consectetur adipisicing elit. Sed, quos
            distinctio eaque deserunt porro doloremque.
          </p>
          {data.map((item) => {
            return (
              <div key={item.id} className="flex items-center gap-10">
                <h1 className="text-5xl font-extrabold text-gray-400">
                  {item.num}
                </h1>
                <div className="flex flex-col gap-2">
                  <h3 className="font-extrabold text-base md:text-lg ">
                    {item.title}
                  </h3>
                  <p className="font-semibold text-gray-700">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default About;
