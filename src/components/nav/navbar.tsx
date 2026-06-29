import Image from "next/image";
import React from "react";
import { MegaMenuDemo } from "./middle.setup";
import { Button } from "../ui/button";
import { FaSearch } from "react-icons/fa";
import { ModeToggle } from "../ui/toggle.btn";
import { TiShoppingCart } from "react-icons/ti";
import { IoMdHeart } from "react-icons/io";
import Link from "next/link";

const Navbar = () => {

  
  return (
    <nav className="flex flex-col justify-between items-center w-full h-full gap-4 px-4 py-2">
      {/* ## Top Section */}
      <div className="flex justify-between items-center w-full h-full gap-4">
        <div className="relative w-35 h-20">
          <Image
            src="/images/others/logo-bg.png"
            alt="Logo"
            fill
            loading="eager"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-contain"
          />
        </div>
        <div className="border dark:border-white rounded-2xl p-2 w-150 flex justify-start items-center gap-3">
          <FaSearch />
          <input
            type="search"
            placeholder="Search...."
            className="w-full border-none outline-none"
          />
        </div>

        <div className="flex justify-between items-center">
          <div className="flex justify-between items-center gap-4 text-white">
            <Link href={"/auth/register"} className="w-18 h-10 text-[12px] font-bold bg-[#10B981] cursor-pointer border-2 rounded-xl flex justify-center items-center">
              Sign up
            </Link>
             <Link href={"/auth/login"} className="w-18 h-10 text-[12px] font-bold bg-[#10B981] cursor-pointer border-2 rounded-xl flex justify-center items-center">
              Log in
            </Link>
          </div>
        </div>

        <div className="flex justify-between items-center gap-5">
          <div className="relative">
            <p className="absolute dark:bg-white bg-black text-[#10B981] w-4 h-4 rounded-2xl flex justify-center items-center bottom-4.5 left-4 ">
              1
            </p>
            <TiShoppingCart className="text-2xl cursor-pointer" />
          </div>
          <div className="relative">
            <p className="absolute dark:bg-white bg-black text-[#10B981] w-4 h-4 rounded-2xl flex justify-center items-center bottom-4.5 left-4 ">
              1
            </p>
            <IoMdHeart className="text-2xl cursor-pointer text-red-600 " />
          </div>
        </div>

        <select name="languages" id="Eng" className="mr-2">
          <option value="English">Eng</option>
          <option value="French">Frc</option>
        </select>

        <ModeToggle />
      </div>

      {/* ## lower Section with dropdown */}
      <div className="w-full h-full px-7 ">
        <MegaMenuDemo />
      </div>
    </nav>
  );
};

export default Navbar;
