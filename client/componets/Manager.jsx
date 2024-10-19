import React from 'react';
import Image from 'next/image';
import { FaArrowRight } from "react-icons/fa";
import Link from 'next/link';
function Manager() {
  return (
    <div className='flex justify-center items-center w-full h-[95%] bg-[#D5D9E5] mb-0'>
  <div className='grid grid-cols-1 lg:grid-cols-2 min-w-[90%] h-[90%] gap-5 lg:gap-20 p-4 lg:p-20'>
    <div className='flex flex-col text-base lg:text-lg gap-2 lg:gap-5 shadow-xl text-[#025D8F]'>
      <h1 className='text-2xl lg:text-3xl font-bold font-Oswald py-1 leading-[32px] lg:leading-[40px] text-[#025D8F]'>
        Meet Our School Founder
      </h1>
      <h3 className='text-xl lg:text-2xl font-bold py-1 leading-[32px] lg:leading-[40px] text-[#025D8F]'>
        Ms. Abinet Mengesha
      </h3>
      <p className='font-Poppins p-1 lg:p-4 text-sm lg:text-base'>
        As the founder of Montessori School, I established this institution with a deep commitment to the Montessori philosophy, fostering a learning environment where children can explore and grow at their own pace. Our school is dedicated to nurturing each child's natural curiosity, encouraging independence, and cultivating a lifelong love of learning. By embracing Dr. Maria Montessori's principles, we provide a holistic education that respects each child's individuality. Our mission is to empower young minds, preparing them for future success with confidence and creativity.
      </p>
      <div className='btn-grad flex items-center justify-center my-2 text-center w-[50vw] md:w-[30vw] lg:w-[20vw] h-[10vw] md:h-[8vw] lg:h-[4vw] rounded-lg border border-[#146ee3] bg-dark-blue'>
      <Link href="/about">
      <button className='flex items-center justify-center text-[4vw] md:text-[2vw] lg:text-[1.3vw]'>
          EXPLORE NOW
          <span className='pl-4 flex-shrink-0'>
            <FaArrowRight />
          </span>
        </button>
      </Link>
        
      </div>
    </div>
    <div className='flex justify-center lg:justify-end'>
      <img
        src='/Images/photo_2023-08-16_20-28-58.jpg'
        alt='Description of image'
        className='w-full h-auto max-w-[90%] lg:max-w-full'
      />
    </div>
  </div>
</div>

  );
}

export default Manager;

