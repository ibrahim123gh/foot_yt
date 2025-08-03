import React from "react";
import { FaFacebookF, FaInstagram, FaTwitter, FaYoutube } from "react-icons/fa";
import { MdDeliveryDining } from "react-icons/md";

const Footer = () => {
  return (
    <div className="bg-gray-800 py-16">
      <div className="w-[80%] mx-auto items-start grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-10">
        <div>
          <div className="flex items-center space-x-2">
            <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center">
              <MdDeliveryDining className="w-7 h-7" />
            </div>
            <p className="hidden sm:block text-white font-extrabold text-2xl">
              Foodie
            </p>
          </div>
          <p className="mt-3 text-white text-base">
            Lorem ipsum dolor sit amet consectetur, adipisicing elit. Itaque
            ullam consequuntur voluptate eligendi, blanditiis ab quae maiores!
          </p>
          <div className="flex items-center gap-2 mt-3">
            <div className="bg-blue-500 w-8 h-8 rounded-full flex items-center justify-center">
              <FaFacebookF className="text-white" />
            </div>
            <div className="bg-pink-400 w-8 h-8 rounded-full flex items-center justify-center">
              <FaInstagram className="text-white" />
            </div>
            <div className="bg-blue-400 w-8 h-8 rounded-full flex items-center justify-center">
              <FaTwitter className="text-white" />
            </div>
            <div className="bg-red-500 w-8 h-8 rounded-full flex items-center justify-center">
              <FaYoutube className="text-white" />
            </div>
          </div>
        </div>
        <div className="space-y-4">
          <h1 className="text-white font-extrabold text-2xl">Company</h1>
          <p className="footer__links">About Us</p>
          <p className="footer__links">News & Press</p>
          <p className="footer__links">Our Customers</p>
          <p className="footer__links">Leadership</p>
          <p className="footer__links">Careers</p>
        </div>
        <div className="space-y-4">
          <h1 className="text-white font-extrabold text-2xl">Resources</h1>
          <p className="footer__links">Blog</p>
          <p className="footer__links">Webinar & Events</p>
          <p className="footer__links">Podcast</p>
          <p className="footer__links">E-book & Guides</p>
        </div>
        <div className="space-y-4">
          <h1 className="text-white font-extrabold text-2xl">Contact Us</h1>
          <div>
            <p className="text-white text-sm">Our Mobile Number</p>
            <p className="text-yellow-300 font-semibold text-[16px]">
              +1893842134923
            </p>
          </div>
          <div>
            <p className="text-white text-sm">Our Email</p>
            <p className="text-yellow-300 font-semibold text-[16px]">
              example@gmail.com
            </p>
          </div>
        </div>
      </div>
      <p className="h-[1px] w-[80%] mx-auto bg-gray-700 my-9"></p>
      <div className="w-[80%] mx-auto flex flex-col sm:flex-row space-y-3 items-center justify-between">
        <p className="text-white text-sm">
          Copyright © 2025 Webdev. All rights reserved
        </p>
        <p className="text-sm text-white flex items-center gap-2">
          Social :
          <span>
            <FaFacebookF />
          </span>
          <span>
            <FaTwitter />
          </span>
        </p>
      </div>
    </div>
  );
};

export default Footer;
