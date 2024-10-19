"use client";
import React from "react";
import Image from 'next/image';
import { FaArrowRight } from "react-icons/fa";
import { motion, useTime, useTransform } from "framer-motion";
import { FaInstagram } from "react-icons/fa";
import { FaFacebook } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";
import { FaSquareXTwitter } from "react-icons/fa6";
import { MdOutlineMail } from "react-icons/md";
import { FaPhoneAlt } from "react-icons/fa";
import { CiLocationOn } from "react-icons/ci";
import Link from "next/link";
const Footer = () => {
  const time = useTime();
  const rotate = useTransform(time, [0, 4000], [0, 360], { clamp: false });

  return (
    <section className="relative  bg-[#D5D9E5]  py-[5%]">
      {/* <motion.div
        animate={{
          scale: [1, 2, 2, 1, 1],
          rotate: [0, 0, 270, 270, 0],
          borderRadius: ["20%", "20%", "50%", "50%", "20%"],
        }}
        transition={{
          duration: 2,
          ease: "easeInOut",
          times: [0, 0.2, 0.5, 0.8, 1],
          repeat: Infinity,
          repeatDelay: 1,
        }}
        className="absolute top-[25%] right-[30%] w-[30px] h-[30px] bg-[#D9D9D9] z-0"
      /> */}

      {/* <motion.div
        animate={{
          x: [0, 200, -200, 0],
          backgroundColor: ["#D9D9D9", "#11112B", "#D9D9D9", "#11112B"],
        }}
        transition={{
          duration: 4,
          ease: "easeInOut",
          times: [0, 0.2, 0.5, 0.8],
          repeat: Infinity,
          repeatDelay: 1,
        }}
        className="absolute top-[50%] left-[20%] w-[50px] h-[50px] bg-[#D9D9D9] z-0"
      /> */}

      {/* <motion.div
        animate={{
          scale: [1, 0.5, 0.5, 1, 1],
          rotate: [0, 0, 180, 180, 0],
          borderRadius: ["20%", "50%", "50%", "20%"],
        }}
        transition={{
          duration: 2,
          ease: "easeInOut",
          times: [0, 0.2, 0.5, 0.8, 1],
          repeat: Infinity,
          repeatDelay: 1,
        }}
        className="absolute top-[60%] right-[20%] w-[30px] h-[30px] bg-[#D9D9D9] z-0"
      /> */}

      <div className="flex flex-col  space-y-2 absolute top-[20%] z-0 ">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="100vw"
          height="300"
          viewBox="0 0 1920 379"
          fill="none"
          className="absolute top-0"
        >
          <path
            d="M-909.816 13.9912C-904.725 149.688 -786.781 262.396 -655.163 295.745C-523.546 329.094 -383.477 297.17 -258.206 244.799C-132.934 192.428 -16.8003 120.124 108.312 67.411C233.424 14.698 373.186 -18.0469 505.082 14.1799C665.041 53.2771 786.734 179.517 928.833 262.757C1152.81 394.001 1438.35 414.319 1678.63 316.096C1802.48 265.477 1926.36 161.598 1920.33 27.8742"
            stroke="gray"
            stroke-width="0.85"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </svg>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="100vw"
          height="300"
          viewBox="0 0 1920 379"
          fill="none"
          className="absolute top-4"
        >
          <path
            d="M-895.745 13.9637C-890.654 149.661 -772.709 262.369 -641.092 295.718C-509.475 329.067 -369.406 297.142 -244.134 244.772C-118.863 192.401 -2.72922 120.097 122.383 67.3835C247.495 14.6704 387.257 -18.0745 519.153 14.1524C679.112 53.2496 800.805 179.489 942.904 262.73C1166.88 393.973 1452.42 414.291 1692.7 316.068C1816.55 265.449 1940.44 161.57 1934.4 27.8466"
            stroke="gray"
            stroke-width="0.85"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </svg>

        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="100vw"
          height="300"
          viewBox="0 0 1920 379"
          fill="none"
          className="absolute top-12"
        >
          <path
            d="M-881.674 13.9361C-876.583 149.633 -758.639 262.341 -627.021 295.69C-495.404 329.039 -355.335 297.115 -230.064 244.744C-104.792 192.373 11.3415 120.069 136.454 67.3559C261.566 14.6428 401.328 -18.1021 533.224 14.1248C693.183 53.222 814.876 179.462 956.975 262.702C1180.95 393.946 1466.5 414.264 1706.77 316.04C1830.62 265.422 1954.51 161.543 1948.48 27.8191"
            stroke="gray"
            stroke-width="0.85"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </svg>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="100vw"
          height="300"
          viewBox="0 0 1920 379"
          fill="none"
          className="absolute top-[80px]"
        >
          <path
            d="M-867.636 13.914C-862.544 149.611 -744.6 262.319 -612.983 295.668C-481.366 329.017 -341.296 297.093 -216.025 244.722C-90.7538 192.351 25.3802 120.047 150.492 67.3339C275.605 14.6208 415.366 -18.1241 547.262 14.1028C707.222 53.2 828.915 179.44 971.014 262.68C1194.99 393.924 1480.53 414.242 1720.81 316.018C1844.66 265.399 1968.54 161.521 1962.51 27.797"
            stroke="gray"
            stroke-width="0.85"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </svg>
      </div>

      <div className="px-4 sm:px-6 lg:px-[5%] flex flex-col justify-between items-center text-center">
  
  <div className="flex flex-col justify-between items-center py-8 sm:py-10 lg:py-[5%] relative z-10">
    <div className="text-center">
      <p className="text-[4vw] sm:text-[5vw] md:text-[6vw] lg:text-[7vw] font-Space text-[#025D8F]">
        Need Educational Support?
      </p>
      <p className="text-[4vw] sm:text-[5vw] md:text-[6vw] lg:text-[7vw]">
        <span className="font-Space text-[#025D8F]">Let's </span>
        <span className="font-Poppins font-[300] italic text-[#025D8F]">start now.</span>
      </p>
     
      <div className="flex flex-col justify-center items-center mt-4">
        <Link href="/register">
        <motion.button
          style={{ borderRadius: '36px' }}
          whileHover={{ scaleX: 1.2, scaleY: 1.2, letterSpacing: '2px' }}
          transition={{ duration: 0.1 }}
          className="w-[200px] sm:w-[250px] md:w-[300px] h-[50px] sm:h-[60px] md:h-[70px] btn-grad flex items-center justify-center text-center text-[16px] sm:text-[18px] md:text-[20px] whitespace-nowrap border-white border-2 backdrop-filter backdrop-blur-5 text-[#219ebc] py-3 px-6 rounded-3xl font-Space"
        >
          ENROLL NOW
          <span className="pl-4 flex-shrink-0">
            <FaArrowRight width={30} />
          </span>
        </motion.button></Link>
        
      </div>
    </div>
  </div>

  <div className="px-4 sm:px-6 lg:px-[5%] lg:gap-8 flex flex-col w-full mt-10 sm:mt-12 lg:mt-[5vw]">
  
  <div className="flex flex-col sm:flex-row justify-between items-start">
   
    <div className="flex flex-col items-center mb-8 sm:mb-0">
      <img src="/Images/photo_2024-08-08_21-23-13.jpg" alt="logo of the school" className="w-[150px] h-[150px]"/>
      <div className="flex flex-row justify-around items-center mt-4 space-x-4">
        <div className="p-2 hover:bg-sky-700 rounded-full"><FaInstagram size={40} /></div>
        <div className="p-2 hover:bg-sky-700 rounded-full"><FaFacebook size={40} /></div>
        <div className="p-2 hover:bg-sky-700 rounded-full"><FaLinkedin size={40} /></div>
        <div className="p-2 hover:bg-sky-700 rounded-full"><FaSquareXTwitter size={40} /></div>
      </div>
    </div>

    <div className="flex flex-col text-[#025D8F] mb-8 sm:mb-0">
  <p className="font-Poppins text-[6vw] sm:text-[3.5vw] md:text-[3vw] lg:text-[2.5vw]">Explore</p>
  
  <Link href="/"><p className="font-Poppins font-bold text-[5vw] sm:text-[2.5vw] md:text-[2vw] lg:text-[1.5vw] cursor-pointer py-1">Home</p></Link>
<Link href="/about"><p className="font-Poppins font-bold text-[5vw] sm:text-[2.5vw] md:text-[2vw] lg:text-[1.5vw] cursor-pointer py-1">About</p></Link>
<Link href="/gallery"><p className="font-Poppins font-bold text-[5vw] sm:text-[2.5vw] md:text-[2vw] lg:text-[1.5vw] cursor-pointer py-1">Gallery</p></Link>
<Link href="/rules"><p className="font-Poppins font-bold text-[5vw] sm:text-[2.5vw] md:text-[2vw] lg:text-[1.5vw] cursor-pointer py-1">Rules</p></Link>
<Link href="/contact"><p className="font-Poppins font-bold text-[5vw] sm:text-[2.5vw] md:text-[2vw] lg:text-[1.5vw] cursor-pointer py-1">Contact</p></Link>
<Link href="/portal"><p className="font-Poppins font-bold text-[5vw] sm:text-[2.5vw] md:text-[2vw] lg:text-[1.5vw] cursor-pointer py-1">Parent Portal</p></Link>

</div>


<div className="flex flex-col text-[#025D8F] mb-8 sm:mb-0 pb-8 sm:pb-12 lg:pb-16">
  <p className="font-Poppins text-[5vw] sm:text-[2vw] md:text-[3vw] lg:text-[2.5vw]">Contacts</p>
  <p className="font-Poppins font-bold text-[4vw] sm:text-[1.9vw] md:text-[2vw] lg:text-[1.5vw] cursor-pointer py-3 flex items-center">
    <MdOutlineMail size={24} className="mr-2" />
    Schoolmontessorian@gmail.com
  </p>
  <p className="font-Poppins font-bold text-[4vw] sm:text-[1.9vw] md:text-[2vw] lg:text-[1.5vw] cursor-pointer py-2 flex items-center">
    <FaPhoneAlt size={24} className="mr-2" />
    0974020202, 0911245543
  </p>
  <p className="font-Poppins font-bold text-[3.5vw] sm:text-[1.9vw] md:text-[2vw] lg:text-[1.5vw] cursor-pointer py-3 flex items-center">
    <CiLocationOn size={24} className="mr-2" />
    Head Office, Ferensay Addis Ababa, Ethiopia
  </p>
</div>

  </div>

  <div className="flex flex-col w-full mt-8 sm:mt-10 lg:mt-[4vw]">
    <div className="w-full h-px bg-green-500"></div>
    <div className="flex flex-col sm:flex-row justify-between items-center mt-2">
      <p className="font-Poppins text-[4vw] sm:text-[1.9vw] md:text-[2vw] lg:text-[1.5vw] font-bold text-[#146ee3]">
        Copyright © 2024 Montessorian School
      </p>
      <p className="text-[#025D8F] font-bold font-Poppins text-[4vw] sm:text-[1.9vw] md:text-[2vw] lg:text-[1.5vw]">
        Powered by Montessorian School.
      </p>
    </div>
  </div>
</div>

</div>



    </section>
  );
};

export default Footer;
