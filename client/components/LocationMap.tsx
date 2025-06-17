import React from 'react';
import { MdOutlineMail } from "react-icons/md";
import { FaPhoneAlt } from "react-icons/fa";
import { CiLocationOn } from "react-icons/ci";
const LocationMap = () => {
  return (
    <div className='flex flex-col lg:flex-row bg-[#D5D9E5] '>
 

 
    <iframe
      className='w-full h-64 sm:h-80 lg:h-96'
      frameBorder="0"
      scrolling="no"
      src="https://maps.google.com/maps?width=100%25&amp;height=800%20m&amp;hl=en&amp;q=Montessorian%20primary%20school%20%7C%20Ferensay%20%7C%20%E1%88%9E%E1%8A%95%E1%89%B6%E1%88%B6%E1%88%AA%E1%8B%AB%E1%8A%95%20%E1%89%B5/%E1%89%A4%E1%89%B5%20%7C%20%E1%8D%88%E1%88%A8%E1%8A%95%E1%88%B3%E1%8B%AD,%203Q5F+MQ3,%20Addis%20Ababa+(montessorian)&amp;t=&amp;z=14&amp;ie=UTF8&amp;iwloc=B&amp;output=embed"
      title="Montessorian Primary School Map"
    >
      <a href="https://www.gps.ie/">gps devices</a>
    </iframe>

</div>

   

  );
}

export default LocationMap;


