import { Roboto_Slab } from "next/font/google";

import React from "react";
const robotoSlab = Roboto_Slab({
  variable: "--font-roboto-slab",
  subsets: ["latin"],
  weight: ["400", "700"],
});
const Header = () => {
  return (
    <header className="fixed top-0 left-0 w-full h-24 bg-transparent flex items-center justify-between p-20 z-50 mb-24">
      {/* Logo */}
      <a href="/">
        <div className="text-2xl font-bold">
          Perez
          {/* superscript */}
          <sup
            className={`align-super font-light text-[#F7B538]  ${robotoSlab.className} text-sm`}
          >
            233
          </sup>
        </div>
      </a>

      {/* Navigation */}
      <button className=" py-2 overflow-hidden  cursor-pointer">
        <p className=" text-animate ">Menu</p>
      </button>
    </header>
  );
};

export default Header;
