"use client";
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import Image from "next/image";

// Gambar/slide data
const astronautImages = [
  {
    src: "/images/image1.jpg",
    title: "Enjoy the space",
    desc: "Artwork project",
  },
  {
    src: "/images/image2.jpg",
    title: "Astronaut Adventure",
    desc: "Artwork project",
  },
  {
    src: "/images/image3.jpg",
    title: "Cosmic Journey",
    desc: "Artwork project",
  },
];

export default function HeroSlider() {
  return (
    <div className="bg-orange-100 w-full h-full flex items-center justify-center rounded-xl">
      <div className="w-full h-full lg:max-w-[600px] lg:max-h-full max-h-[600px] relative flex items-center justify-center">
        <Swiper
          modules={[Pagination, Autoplay]}
          pagination={{
            el: ".custom-swiper-pagination",
            clickable: true,
            renderBullet: (index, className) => {
              return `<span class="${className} custom-bullet"></span>`;
            },
          }}
          autoplay={{
            delay: 3500,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
          }}
          slidesPerView={1}
          spaceBetween={0}
          loop={true}
          style={{ width: "100%", height: "100%" }}
        >
          {astronautImages.map((img, idx) => (
            <SwiperSlide key={idx}>
              <div className="relative w-full lg:h-full h-[600px] flex items-center justify-center">
                <div className="relative w-full lg:max-h-full lg:h-[600px] h-full">
                  <Image
                    src={img.src}
                    alt={img.title}
                    fill="true"
                    objectFit="cover"
                    sizes="size-auto"
                    style={{ boxShadow: "0 4px 32px rgba(0,0,0,0.10)" }}
                  />
                </div>
                <div className="absolute left-8 bottom-8 text-white drop-shadow-lg">
                  <div className="text-base font-semibold">{img.desc}</div>
                  <div className="text-lg font-bold">{img.title}</div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
        {/* Custom pagination bar */}
        <div className="custom-swiper-pagination absolute left-0 right-0 bottom-4 flex justify-center items-center z-10" />
      </div>
      {/* Custom styles for pagination bar */}
      <style jsx global>{`
        .custom-swiper-pagination {
          height: 8px;
          display: flex;
          justify-content: end;
          gap: 4px;
          margin-right: 16px;
        }
        .custom-swiper-pagination .custom-bullet {
          display: block;
          width: 48px;
          height: 2px;
          border-radius: 4px;
          background: #f6e8b5;
          opacity: 0.5;
          transition: opacity 0.2s, background 0.2s;
          cursor: pointer;
        }
        .custom-swiper-pagination .swiper-pagination-bullet-active {
          background: #ffb300;
          opacity: 1;
        }
      `}</style>
    </div>
  );
}
