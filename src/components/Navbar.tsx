import Image from "next/image";
import React from "react";

type Props = {};

function Navbar({}: Props) {
  return (
    <nav className="flex items-center  z-40 absolute top-0 w-full justify-between ">
      <div className="max-w-7xl mx-auto flex items-center justify-between w-full py-4 ">
        <div className="flex items-center gap-2 justify-between p-4">
          <Image src="/logo.svg" alt="Logo" width={40} height={40} />
          <h1 className="text-2xl  tracking-wide font-medium text-white">
            Portal
          </h1>
        </div>
        <div className="flex items-center gap-4 font-inter">
          <h2 className="text-white font-pnr">Product</h2>
          <button className="bg-white z-50  cursor-pointer active:scale-95 text-black px-4 py-2 rounded-md hover:bg-gray-200 transition-colors">
            Get Started
          </button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
