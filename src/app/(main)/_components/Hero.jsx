import React from "react";
import Image from "next/image";
import { ArrowCircleRight, ArrowRight } from "@/components/Atoms/Icons";
import HeroSlider from "./HeroSlider";

const Hero = () => {
  const listProduct = [
    {
      icon: "web-design",
      title: "Web Design Project",
      desc: "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque.",
    },
    {
      icon: "digital-artwork",
      title: "Digital Artwork",
      desc: "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque. Sed ut perspiciatis unde omnis iste natus.",
    },
    {
      icon: "web-development",
      title: "Website Development",
      desc: "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque. Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque.",
    },
  ];

  return (
    <section
      id="hero"
      className="container flex gap-5 py-12 items-center relative lg:flex-row flex-col"
    >
      {/* Left Content */}
      <div className="flex-1 lg:w-[50%]">
        <p className="uppercase text-sm text-gray-500 font-semibold tracking-wider">
          Hello World!
        </p>
        <h1 className="text-4xl md:text-[44px] font-extrabold leading-tight text-gray-900">
          We are creative agency.
          <br />
          We build digital work that
          <br />
          <span className="text-black">you will love!</span>
        </h1>
        <button className="mt-6 bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-md font-medium shadow-md transition flex items-center gap-2 text-base">
          Explore our portfolio
          <ArrowRight className="h-5 stroke-white" />
        </button>

        {/* Service Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-12">
          {listProduct.map((item, index) => {
            return (
              <div key={index} className="h-full flex items-end">
                <div
                  className={`border-t-4 ${
                    item.icon === "web-design"
                      ? "border-red-primary hover:bg-red-primary/5"
                      : item.icon === "digital-artwork"
                      ? "border-blue-primary hover:bg-blue-primary/5"
                      : "border-green-primary hover:bg-blue-primary/5"
                  } bg-white p-5 group shadow hover:shadow-lg h-fit flex flex-col gap-2 duration-300 transition-all`}
                >
                  <div
                    className={`${
                      item.icon === "web-design"
                        ? "text-red-primary"
                        : item.icon === "digital-artwork"
                        ? "text-blue-primary"
                        : "text-green-primary"
                    } text-2xl`}
                  >
                    {item.icon === "web-design"
                      ? "🖥️"
                      : item.icon === "digital-artwork"
                      ? "🎨"
                      : "💻"}
                  </div>
                  <div className="text-lg leading-5 font-bold text-gray-900">
                    {item.title}
                  </div>
                  <p className="text-sm text-gray-600">{item.desc}</p>
                  <div className="flex justify-end w-full">
                    <button className="cursor-pointer">
                      <ArrowCircleRight
                        className={`h-6 group-hover:animate-bounce ${
                          item.icon === "web-design"
                            ? "fill-red-primary"
                            : item.icon === "digital-artwork"
                            ? "fill-blue-primary"
                            : "fill-green-primary"
                        }`}
                      />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

        {/* Right Content - Slider */}
      <div className=" lg:w-[600px] w-full lg:h-full h-[600px] flex items-center justify-center">
        <HeroSlider />
      </div>
    </section>
  );
};

export default Hero;
