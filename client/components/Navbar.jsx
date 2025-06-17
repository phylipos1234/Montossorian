"use client";

import React from "react";
import Image from "next/image";
import { useState, useEffect } from "react";
import { IoIosArrowForward } from "react-icons/io";
import { GiHamburgerMenu } from "react-icons/gi";
import { MdClose } from "react-icons/md";
import Link from "next/link";
function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const handleClick = () => setIsOpen(!isOpen);
  return (
    <div className=" fixed top-0 z-50   flex justify-between items-center w-full h-20  p-1  bg-white opacity-80 ">
      <Link href="/"><img
        src="/Images/photo_2024-08-08_21-23-13.jpg"
        alt="logo of the school"
        width="50"
        height="60"
        className="ml-6"
      /></Link>
      
      <ul className="  hidden md:flex justify-between items-center cursor-pointer gap-6 pr-5 text-black font-Montserrat opacity-100">
        <Link href="/">
          <li className="relative px-2 group  ">
            {" "}
            <span className="h-[3px] w-0 bg-[#14f750] absolute left-0 right-0 -bottom-2 group-hover:w-full transition-width ease duration-700">
              &nbsp;
            </span>{" "}
            Home
          </li>
        </Link>
        <Link href="/about">
          <li className="relative px-2 group  ">
            {" "}
            <span className="h-[3px] w-0 bg-[#14f750]  absolute left-0 right-0 -bottom-2 group-hover:w-full transition-width ease duration-700">
              &nbsp;
            </span>{" "}
            About
          </li>
        </Link>
        <Link href="/gallery">
          <li className="relative px-2 group  ">
            {" "}
            <span className="h-[3px] w-0 bg-[#14f750]  absolute left-0 right-0 -bottom-2 group-hover:w-full transition-width ease duration-700">
              &nbsp;
            </span>{" "}
            Gallery
          </li>
        </Link>
        <Link href="/rules">
          <li className="relative px-2 group  ">
            {" "}
            <span className="h-[3px] w-0 bg-[#14f750]  absolute left-0 right-0 -bottom-2 group-hover:w-full transition-width ease duration-700">
              &nbsp;
            </span>{" "}
            Rules
          </li>
        </Link>
        <Link href="/contact">
          <li className="relative px-2 group  ">
            {" "}
            <span className="h-[3px] w-0 bg-[#14f750]  absolute left-0 right-0 -bottom-2 group-hover:w-full transition-width ease duration-700">
              &nbsp;
            </span>{" "}
            Contact
          </li>
        </Link>
        <Link href="/portal">
          <li className="relative px-2 group  ">
            {" "}
            <span className="h-[3px] w-0 bg-[#14f750]  absolute left-0 right-0 -bottom-2 group-hover:w-full transition-width ease duration-700">
              &nbsp;
            </span>{" "}
            Parent Portal
          </li>
        </Link>
        <Link href="/register">
          <li className="relative px-2 group  ">
            {" "}
            <span className="h-[3px] w-0 bg-[#14f750]  absolute left-0 right-0 -bottom-2 group-hover:w-full transition-width ease duration-700">
              &nbsp;
            </span>{" "}
            Registration form
          </li>
        </Link>
      </ul>

      <div onClick={handleClick} className="md:hidden ">
        {!isOpen ? (
          <GiHamburgerMenu size={40} className="text-[#3e8ae0] relative z-50" />
        ) : (
          <MdClose size={40} className="text-[#3e8ae0] relative z-50" />
        )}
      </div>

      <ul
        className={`md:hidden   font-Montserrat flex flex-col items-center gap-8 py-5 absolute top-0 left-0 w-full z-30 transition-transform duration-300 ${
          isOpen ? "translate-y-0 bg-white" : "-translate-y-full"
        }`}
      >
        <Link href="/">
          <li className="relative px-2 group text-[#3e8ae0] font-bold">
            <span className="h-[3px] w-0 bg-[#14f750]  absolute left-0 right-0 -bottom-2 group-hover:w-full transition-width ease duration-700">
              &nbsp;
            </span>{" "}
            Home
          </li>
        </Link>
        <Link href="/about">
          <li className="relative px-2 group text-[#3e8ae0] font-bold">
            <span className="h-[3px] w-0 bg-[#14f750] absolute left-0 right-0 -bottom-2 group-hover:w-full transition-width ease duration-500">
              &nbsp;
            </span>{" "}
            About
          </li>
        </Link>
        <Link href="/gallery">
          <li className="relative px-2 group text-[#3e8ae0] font-bold">
            <span className="h-[3px] w-0 bg-[#14f750] absolute left-0 right-0 -bottom-2 group-hover:w-full transition-width ease duration-500">
              &nbsp;
            </span>{" "}
            Gallery
          </li>
        </Link>
        <Link href="/rules">
          <li className="relative px-2 group text-[#3e8ae0] font-bold">
            <span className="h-[3px] w-0 bg-[#14f750]  absolute left-0 right-0 -bottom-2 group-hover:w-full transition-width ease duration-500">
              &nbsp;
            </span>{" "}
            Rules
          </li>
        </Link>
        <Link href="/contact">
          <li className="relative px-2 group text-[#3e8ae0] font-bold">
            <span className="h-[3px] w-0 bg-[#14f750]  absolute left-0 right-0 -bottom-2 group-hover:w-full transition-width ease duration-500">
              &nbsp;
            </span>{" "}
            Contact
          </li>
        </Link>
        <Link href="/portal">
          <li className="relative px-2 group text-[#3e8ae0] font-bold">
            <span className="h-[3px] w-0 bg-[#14f750] absolute left-0 right-0 -bottom-2 group-hover:w-full transition-width ease duration-500">
              &nbsp;
            </span>{" "}
            Parent Portal
          </li>
        </Link>
        <Link href="/register">
          <li className="relative px-2 group text-[#3e8ae0] font-bold">
            <span className="h-[3px] w-0 bg-[#14f750]  absolute left-0 right-0 -bottom-2 group-hover:w-full transition-width ease duration-500">
              &nbsp;
            </span>{" "}
            Registration form
          </li>
        </Link>
      </ul>
    </div>
  );
}

export default Navbar;
