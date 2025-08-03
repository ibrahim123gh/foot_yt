import React from "react";
import HowItWorkCart from "./HowItWorkCart";

const HowItWork = () => {
  return (
    <div className="py-16">
      <h1 className="text-xl sm:text-2xl font-extrabold text-center">
        Let’s see how it works
      </h1>
      <div className="w-[90%] mx-auto mt-8 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-10">
        <div
          data-aos="fade-right"
          data-aos-anchor-placement="top-center"
          data-aos-delay="0"
        >
          <HowItWorkCart
            title="Become a Delivery Man"
            description="As a delivery driver, you'll make reliable money—working anytime, anywhere."
            num="01"
            image="/images/w1.png"
          />
        </div>
        <div
          data-aos="fade-right"
          data-aos-anchor-placement="top-center"
          data-aos-delay="100"
        >
          <HowItWorkCart
            title="Become a Partner"
            description="Grow your business and reach new customers by partnering with us."
            num="02"
            image="/images/w2.png"
          />
        </div>
        <div
          data-aos="fade-right"
          data-aos-anchor-placement="top-center"
          data-aos-delay="200"
        >
          <HowItWorkCart
            title="Try Android/iOS App"
            description="Get the best DoorDash experience with live order tracking."
            num="03"
            image="/images/w3.png"
          />
        </div>
      </div>
    </div>
  );
};

export default HowItWork;
