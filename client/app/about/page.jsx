'use client'
import Glance from '@/componets/Glance'
import Mission from '@/componets/Mission'
import React from 'react'
import  Navbar  from '../../componets/Navbar'
import Footer from '@/componets/Footer'

function page() {
  return (
    <div>
            <div className='  overflow-x-hidden'>
              <Navbar/>
              <div className='flex flex-col justify-center items-center w-full h-[95%] bg-[#D5D9E5] mb-0 mt-13'>
  <div className='grid grid-cols-1 md:grid-cols-2 min-w-[90%] h-auto gap-10 md:gap-20 p-5 mt-12 md:p-20'>
    {/* Image Section */}
    <div className='flex flex-col text-lg gap-5 text-[#025D8F] mt-5'>
      <img
        src="/Images/IMG_20240708_155506_306.jpg"
        alt="Description of image"
        className="border border-transparent hover:border-[5px] md:hover:border-[10px] hover:border-blue-500 transition duration-300 ease-in-out w-full"
      />
      <p className='text-2xl md:text-3xl font-bold font-Oswald py-2 leading-[30px] md:leading-[40px] text-[#025D8F]'>
        Solomon Negash, Executive Director
      </p>
    </div>

    {/* Text Section */}
    <div className='p-5 md:p-10 text-[#025D8F] font-Poppins font-bold'>
      <p className='text-2xl md:text-3xl font-bold font-Oswald py-2 leading-[30px] md:leading-[40px] text-[#025D8F] pb-5'>
        Principal's Welcome
      </p>
      <p className='text-base md:text-lg'>
        Welcome to Montessorian school! I am thrilled to have you as part of our school community. Our dedicated staff and we all are committed to providing a safe and nurturing environment where each student can thrive academically, socially, and emotionally.
        <br /><br />
        At Montessorian school, we believe in fostering a love of learning and encouraging students to reach their full potential. Our rigorous academic programs, combined with a variety of extracurricular activities, offer opportunities for students to discover their passions and develop their talents.
        <br /><br />
        We value the partnership between the school, parents, and the community, and I encourage you to get involved in your child's education and in school activities. Together, we can create a positive and supportive environment where every student feels valued and respected.
        <br /><br />
        I am excited for the upcoming school year and look forward to working with you to ensure that each student has a successful and rewarding experience at Montessorian school. If you have any questions or concerns, please don't hesitate to reach out to me or any member of our staff.
        <br /><br />
        Thank you for choosing our school. Here's to a fantastic year ahead!
      </p>
    </div>
  </div>
</div>

        
        </div>
       <Glance/>
       <Mission/>
       <Footer/>
        </div>
  )
}

export default page