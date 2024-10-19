// Card.jsx
import React from 'react';
import Image from 'next/image';

function Card({ imageSrc, title, description }) {
  return (
    <div className='p-4 lg:p-7 mx-2 shadow-2xl rounded-2xl mt-3 mb-0'>
  <div className='relative flex justify-center items-center border rounded-xl overflow-hidden transition-transform transform hover:scale-105 bg-blue-500 text-white p-4 h-[200px] sm:h-[250px] lg:h-[350px]'>
    <Image
      src={imageSrc}
      alt='Card Image'
      layout='fill'
      objectFit='cover'
      className='absolute inset-0 w-full h-full'
    />
  </div>
  <div className='mt-4'>
    <h1 className='text-2xl sm:text-3xl lg:text-5xl py-2 text-slate-900'>{title}</h1>
    <h5 className='text-base sm:text-lg lg:text-xl text-slate-900'>{description}</h5>
  </div>
</div>

  );
}

export default Card;
