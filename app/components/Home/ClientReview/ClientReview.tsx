"use client";
import React from "react";
import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";
import ReviewCard from "./ReviewCard";

const ClientReview = () => {
  const responsive = {
    desktop: {
      breakpoint: { max: 3000, min: 1224 },
      items: 1,
    },
    tablet: {
      breakpoint: { max: 1224, min: 764 },
      items: 2,
    },
    mobile: {
      breakpoint: { max: 764, min: 0 },
      items: 1,
    },
  };
  return (
    <div className="my-16">
      <h1 className="text-xl sm:text-2xl font-extrabold text-center">
        What people say about us
      </h1>
      <div className="w-[80%] mx-auto mt-16">
        <Carousel
        
          showDots={false}
          responsive={responsive}
          infinite={true}
          autoPlay={true}
          autoPlaySpeed={4000}
        >
          <ReviewCard
            reviewTitle="Awesome Work!"
            userName="Jason Doe"
            userImage="/images/c1.png"
            role="UI UX Designer"
          />
          <ReviewCard
            reviewTitle="Great Work!"
            userName="Jason Doe"
            userImage="/images/c2.png"
            role="Web Developer"
          />
          <ReviewCard
            reviewTitle="Creative Work!"
            userName="Jason Doe"
            userImage="/images/c3.png"
            role="Web Developer"
          />
        </Carousel>
      </div>
    </div>
  );
};

export default ClientReview;
