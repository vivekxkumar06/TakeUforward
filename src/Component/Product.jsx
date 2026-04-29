import React from "react";
import { FaAngleDoubleDown } from "react-icons/fa";
import Dash from "../../public/assets/Dash.png";

export default function Product() {
  return (
    <div className="bg-black min-w-screen w-full h-350 mt-10 text-white">
      <div className="text-center">
        <p className="bg-[#1D1C20] inline-block px-3 py-1 rounded-2xl mt-13 text-[#5e747f] text-2xl">
          Crafted by Top Engineers
        </p>
      </div>
      <div className="text-center text-white">
        <h1 className="font-bold text-6xl mt-5">Upskill yourself With</h1>
        <div className="text-center flex justify-center mt-1">
          <h1 className="text-6xl bg-[#EA763F] inline-block font-bold mt-4 px-3 py-1  rotate-2">
            Just One
          </h1>
          <h1 className="font-bold text-6xl">Subscription</h1>
        </div>
        <p className="text-2xl mt-8">
          The most trusted platform for engineers to upskill and crack tech
          <br /> interviews in the least time
        </p>
      </div>

      <div className="text-white text-center justify-center  mt-15 text-2xl flex gap-3">
        <button className="flex items-center gap-2  border border-b-white bg-[#314750] px-4 py-2">
          Explore Offerings <FaAngleDoubleDown />
        </button>
        <button className="flex items-center gap-2 border border-b-white bg-[#EA763F] px-13 py-2 hover:bg-amber-900">
          Buy Now
        </button>
      </div>
      <div>
        <img
          src={Dash}
          alt="img"
          className="w-24 md:w-40 lg:w-250 mx-auto mt-30"
        />
      </div>
      <div className="flex justify-center mt-30 gap-70">
        <div>
          <h1 className="text-7xl font-bold">5644+</h1>
          <p className="pl-6 pt-3 text-2xl">Users Joined</p>
        </div>
        <div>
          <h1 className="text-7xl font-bold">200+</h1>
          <p className="pl-6 pt-3 text-2xl">Topics Covered</p>
        </div>
        <div>
          <h1 className="text-7xl font-bold">1000+</h1>
          <p className="pl-6 pt-3 text-2xl">Questions</p>
        </div>
      </div>
    </div>
  );
}
