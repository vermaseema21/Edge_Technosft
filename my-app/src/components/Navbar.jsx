import React from "react";

export default function Navbar() {
  const menuItems = ["Home", "Services", "About", "Contact", "FAQ"];

  return (
    <div className="sticky top-0 z-50 bg-[#FFFBF2]">
      {/* Inner container with limited width */}
      <div className="mx-auto flex justify-between items-center px-2 py-2 border-b border-orange-300 w-full max-w-[500px]  md:max-w-[800px]  lg:max-w-[1100px]  xl:max-w-[1100px]  2xl:max-w-[1600px]">
        {/* Logo Section */}
        <div className="flex items-center">
          <img
            src="/edge-logo.webp"
            alt="Logo"
            className="h-12 w-auto object-contain"
          />
        </div>

        {/* Navigation Links */}
        <ul className="hidden md:flex text-[15px] font-semibold text-gray-700">
          {menuItems.map((item, index) => (
            <li
              key={index}
              className={`cursor-pointer px-4 hover:text-orange-500 transition-colors ${index !== menuItems.length - 1 ? "border-r border-orange-400" : ""
                }`}
            >
              {item}
            </li>
          ))}
        </ul>

        {/* Mobile Menu */}
        <div className="md:hidden">
          <button className="text-orange-500 font-bold text-lg">☰</button>
        </div>
      </div>
    </div>
  );
}
