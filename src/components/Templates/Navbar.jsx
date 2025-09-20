"use client";
import React, { useState } from "react";
import { Menu } from "../Atoms/Icons";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <>
      <div className="fixed h-[64px] w-full shadow-sm bg-white z-30">
        {/* mobile menu */}
        <div className="container h-full w-full md:hidden block">
          <div className="flex items-center justify-between h-full">
            <div className="text-2xl font-bold text-gray-800">TNT</div>
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="flex items-center"
            >
              <Menu className="stroke-gray-800 h-6 hover:text-orange-primary" />
            </button>
          </div>
        </div>

        {/* tablet-desktop menu */}
        <div className="container h-full w-full md:block hidden">
          <div className="relative flex items-center gap-10 md:flex-row flex-col h-full w-full">
            <div className="text-2xl font-bold text-gray-800">TNT</div>
            <nav className="flex gap-8 text-sm font-medium">
              <a href="#" className="hover:text-orange-primary text-gray-800">
                About
              </a>
              <a href="#" className="hover:text-orange-primary text-gray-800">
                Services
              </a>
              <a href="#" className="hover:text-orange-primary text-gray-800">
                Portfolio
              </a>
              <a href="#" className="hover:text-orange-primary text-gray-800">
                Team
              </a>
              <a href="#" className="hover:text-orange-primary text-gray-800">
                Contact
              </a>
            </nav>
          </div>
        </div>
      </div>

      {/* pop up menu mobile */}
      <div className="block lg:hidden">
        <div
          onClick={() => setIsMenuOpen(false)}
          className={`${
            isMenuOpen ? "block" : "hidden"
          } bg-black z-40 opacity-60 fixed h-full w-full`}
        />
        <div
          className={`${
            isMenuOpen ? "left-0" : "-left-[60%]"
          } fixed w-[60%] h-full top-0 bg-white z-50 transition-all duration-200 ease-linear`}
        >
          <div className="py-5 px-4 flex flex-col gap-5">
            <div className="text-2xl font-bold text-gray-800">TNT</div>
            <div className="flex flex-col gap-4 text-sm font-medium">
              <a href="#" className="hover:text-orange-primary text-gray-800">
                About
              </a>
              <a href="#" className="hover:text-orange-primary text-gray-800">
                Services
              </a>
              <a href="#" className="hover:text-orange-primary text-gray-800">
                Portfolio
              </a>
              <a href="#" className="hover:text-orange-primary text-gray-800">
                Team
              </a>
              <a href="#" className="hover:text-orange-primary text-gray-800">
                Contact
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;
