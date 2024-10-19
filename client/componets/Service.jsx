// Service.jsx
import React from 'react';
import Card from './Card';

function Service() {
  const cardData = [
    {
      imageSrc: "/Images/download-1.jpg",
      title: "Science",
      description: "The Montessorian school has long placed strong emphasis on science education. Modern laboratories support the school’s science teaching."
    },
    {
      imageSrc: "/Images/Mathematics.png",
      title: "Mathematics",
      description: "The Montessorian school has long placed strong emphasis on science education. Modern laboratories support the school’s science teaching."
    },
    {
      imageSrc: "/Images/istockphoto-1226927264-612x612-1.jpg",
      title: "Languages",
      description: "The Montessorian school has long placed strong emphasis on science education. Modern laboratories support the school’s science teaching."
    },
    {
      imageSrc: "/Images/GleamingReflectingCricket.webp",
      title: "Technology ",
      description: "The Montessorian school has long placed strong emphasis on science education. Modern laboratories support the school’s science teaching."
    },
    {
      imageSrc: "/Images/motivation-1.jpg",
      title: "Motivation",
      description: "The Montessorian school has long placed strong emphasis on science education. Modern laboratories support the school’s science teaching."
    },
    {
      imageSrc: "/Images/18449257_1843134749270828_1123735674264882976_o-1536x1152.jpg",
      title: "Fine Arts",
      description: "The Montessorian school has long placed strong emphasis on science education. Modern laboratories support the school’s science teaching."
    }
  ];

  return (
    <div className='min-h-screen bg-[#D5D9E5] bg-cover bg-center mt-0 pb-5'>
    <div className='grid grid-cols-1 lg:grid-cols-2 place-items-start mb-5'>
      <div className='py-6 lg:py-10 text-4xl lg:text-6xl text-slate-900 ml-4'>
        OUR FOCUS
      </div>
      <div className='py-6 lg:py-10 text-slate-900 mr-4 lg:mr-7'>
        <div className='w-full rounded-full h-1 overflow-hidden mb-4 lg:mb-5'>
          <div className='bg-blue-600 h-full text-center text-xs text-white leading-none rounded-full w-full'></div>
        </div>
        <p className='font-Poppins p-4 text-[#025D8F] text-sm lg:text-base'>
          Montessorian school aims at offering all our students a broad and balanced curriculum that provides rewarding and stimulating activities to prepare them for the best social and cultural life.
        </p>
      </div>
    </div>
    <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 p-2'>
      {cardData.map((card, index) => (
        <Card
          key={index}
          imageSrc={card.imageSrc}
          title={card.title}
          description={card.description}
        />
      ))}
    </div>
  </div>
  
  );
}

export default Service;

