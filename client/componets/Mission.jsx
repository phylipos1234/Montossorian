import React from 'react'

function Mission() {
  return (
    <div className='overflow-hidden overflow-x-hidden '>
  <div className='flex flex-col justify-center items-center w-full h-[95%] bg-[#D5D9E5]   mt-13'>
    {/* Mission Statement Section */}
    <div className='grid grid-cols-1 md:grid-cols-2 min-w-[90%] gap-5 md:gap-20 p-5 md:p-20'>
      {/* Heading and Line */}
      <div className='flex flex-col text-lg gap-5 text-[#025D8F]'>
        <h1 className='text-2xl md:text-3xl font-bold font-Oswald py-2 text-[29px] leading-[40px] pt-10'>
          Mission Statement
        </h1>
        <div className="w-full rounded-full h-1 overflow-hidden mb-5">
          <div className="bg-blue-600 h-full text-center text-xs text-white leading-none rounded-full w-full"></div>
        </div>
      </div>

      {/* Mission Statement Text */}
      <div className='text-[#025D8F] font-Poppins font-bold p-4'>
        Our mission at Montessori School Name is to provide an enriching educational environment that nurtures the holistic development of each student, from kindergarten through grade 12. Guided by the Montessori philosophy, we strive to foster independence, creativity, and a deep love of learning. We are dedicated to cultivating a supportive and inclusive community where students are encouraged to explore their passions and develop critical thinking skills. Our goal is to empower each child to reach their full potential, both academically and personally, by providing a personalized learning experience that respects their individuality. We are committed to preparing our students not only for academic success but also for their roles as compassionate, responsible citizens who are equipped to contribute positively to society. Through our mission, we aim to inspire a lifelong pursuit of knowledge and a commitment to making a difference in the world.
      </div>
    </div>
  </div>
</div>

  )
}

export default Mission