import React from 'react';
import { MdOutlineMail } from "react-icons/md";
import { FaPhoneAlt } from "react-icons/fa";
import { CiLocationOn } from "react-icons/ci";
const LocationMap = () => {
  return (
    <div className='flex flex-col lg:flex-row bg-[#D5D9E5] py-8 px-4 lg:px-8'>
  <div className='flex flex-col gap-7 lg:w-1/2'>
    <p className='flex flex-col text-[#025D8F] pl-5 mt-6 text-lg sm:text-xl md:text-2xl'>
      <CiLocationOn size={30} className='mb-2' /> ADDRESS:
      <span>Ferensay, Addis Ababa, Ethiopia</span>
    </p>
    <p className='flex flex-col text-[#025D8F] pl-5 mt-6 text-lg sm:text-xl md:text-2xl'>
      <FaPhoneAlt size={30} className='mb-2' /> PHONE:
      <span>+251974020202 (ET)</span>
      <span>+251911245543 (ET)</span>
    </p>
    <p className='flex flex-col text-[#025D8F] pl-5 mt-6 text-lg sm:text-xl md:text-2xl'>
      <MdOutlineMail size={30} className='mb-2' /> EMAIL:
      <span>Schoolmontessorian@gmail.com</span>
    </p>
  </div>

  <div className='w-full lg:w-1/2 mt-6 lg:mt-0'>
    <iframe
      className='w-full h-64 sm:h-80 lg:h-96'
      frameBorder="0"
      scrolling="no"
      marginHeight="0"
      marginWidth="0"
      src="https://maps.google.com/maps?width=100%25&amp;height=800%20m&amp;hl=en&amp;q=Montessorian%20primary%20school%20%7C%20Ferensay%20%7C%20%E1%88%9E%E1%8A%95%E1%89%B6%E1%88%B6%E1%88%AA%E1%8B%AB%E1%8A%95%20%E1%89%B5/%E1%89%A4%E1%89%B5%20%7C%20%E1%8D%88%E1%88%A8%E1%8A%95%E1%88%B3%E1%8B%AD,%203Q5F+MQ3,%20Addis%20Ababa+(montessorian)&amp;t=&amp;z=14&amp;ie=UTF8&amp;iwloc=B&amp;output=embed"
      title="Montessorian Primary School Map"
    >
      <a href="https://www.gps.ie/">gps devices</a>
    </iframe>
  </div>
</div>

   

  );
}

export default LocationMap;


