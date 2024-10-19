import React from 'react'
import  Navbar  from '@/componets/Navbar'
import Footer from '@/componets/Footer'

function page() {
  return (
    <div className='overflow-hidden'>
    <Navbar />
    <div className='flex flex-col justify-center items-center w-full min-h-screen bg-[#D5D9E5] pt-20 pb-8'>
      <div className='flex flex-col text-lg gap-7 text-[#025D8F] px-4 sm:px-6 lg:px-10'>
        <h1 className='text-2xl sm:text-3xl lg:text-4xl font-bold font-Oswald py-2 text-[#025D8F] leading-tight'>
          School Rules and Regulations
        </h1>
        <div className='w-full rounded-full h-1 overflow-hidden mb-5'>
          <div className='bg-blue-600 h-full text-center text-xs text-white leading-none rounded-full w-[100%]'></div>
        </div>
      </div>
      <div className='grid grid-cols-1 sm:grid-cols-2 gap-6 px-4 sm:px-6 lg:px-10'>
        <div className='p-6 font-bold shadow-xl rounded-lg hover:scale-105 transition-transform duration-300 ease-in-out'>
          <h2 className='text-lg sm:text-xl lg:text-2xl text-[#025D8F]'>
            1. Uniform and Attire
          </h2>
          <div className='w-full rounded-full h-1 overflow-hidden mb-5'>
            <div className='bg-blue-600 h-full text-center text-xs text-white leading-none rounded-full w-[30%]'></div>
          </div>
          <p className='text-sm sm:text-base lg:text-lg text-[#025D8F] font-Oswald'>
            Pupils are to wear the prescribed school uniform and modification to the uniforms is not allowed.
          </p>
        </div>
        <div className='p-6 font-bold shadow-xl rounded-lg hover:scale-105 transition-transform duration-300 ease-in-out'>
          <h2 className='text-lg sm:text-xl lg:text-2xl text-[#025D8F]'>
            2. Emergency
          </h2>
          <div className='w-full rounded-full h-1 overflow-hidden mb-5'>
            <div className='bg-blue-600 h-full text-center text-xs text-white leading-none rounded-full w-[30%]'></div>
          </div>
          <p className='text-sm sm:text-base lg:text-lg text-[#025D8F] font-Oswald'>
            In an emergency or when a pupil is unwell, the teacher will give his/her parents a call. It is important that pupils give the form teacher the correct home, office and/or hand phone numbers. Parents who need to contact the school or any teacher urgently are to call the Office at.
          </p>
        </div>
        <div className='p-6 font-bold shadow-xl rounded-lg hover:scale-105 transition-transform duration-300 ease-in-out'>
          <h2 className='text-lg sm:text-xl lg:text-2xl text-[#025D8F]'>
            3. Visitors to the School
          </h2>
          <div className='w-full rounded-full h-1 overflow-hidden mb-5'>
            <div className='bg-blue-600 h-full text-center text-xs text-white leading-none rounded-full w-[30%]'></div>
          </div>
          <p className='text-sm sm:text-base lg:text-lg text-[#025D8F] font-Oswald'>
            Visitors to the school (parents included) are required to report to the Security Post outside General Office first regarding the nature of the visit.
          </p>
        </div>
        <div className='p-6 font-bold shadow-xl rounded-lg hover:scale-105 transition-transform duration-300 ease-in-out'>
          <h2 className='text-lg sm:text-xl lg:text-2xl text-[#025D8F]'>
            4. Punctuality
          </h2>
          <div className='w-full rounded-full h-1 overflow-hidden mb-5'>
            <div className='bg-blue-600 h-full text-center text-xs text-white leading-none rounded-full w-[30%]'></div>
          </div>
          <p className='text-sm sm:text-base lg:text-lg text-[#025D8F] font-Oswald'>
            Pupils should attend school punctually and regularly throughout the term. Pupils must be in school by 7.35am. Absence from school must be supported with a Medical Certificate or letter from the child's parent.
          </p>
        </div>
        <div className='p-6 font-bold shadow-xl rounded-lg hover:scale-105 transition-transform duration-300 ease-in-out'>
          <h2 className='text-lg sm:text-xl lg:text-2xl text-[#025D8F]'>
            5. Use of Hand Phone
          </h2>
          <div className='w-full rounded-full h-1 overflow-hidden mb-5'>
            <div className='bg-blue-600 h-full text-center text-xs text-white leading-none rounded-full w-[30%]'></div>
          </div>
          <p className='text-sm sm:text-base lg:text-lg text-[#025D8F] font-Oswald'>
            Hand phones can only be used after school at the canteen, porch (General Office), or the various waiting areas on the ground floor. Hand phones used during school hours would be taken away by teachers and given to the general office for collection by parents.
          </p>
        </div>
        <div className='p-6 font-bold shadow-xl rounded-lg hover:scale-105 transition-transform duration-300 ease-in-out'>
          <h2 className='text-lg sm:text-xl lg:text-2xl text-[#025D8F]'>
            6. Permission to Leave School Early
          </h2>
          <div className='w-full rounded-full h-1 overflow-hidden mb-5'>
            <div className='bg-blue-600 h-full text-center text-xs text-white leading-none rounded-full w-[30%]'></div>
          </div>
          <p className='text-sm sm:text-base lg:text-lg text-[#025D8F] font-Oswald'>
            Seek the permission of the Principal or Vice-Principal if there is a need to leave school before dismissal. The student must be accompanied by a parent or an authorized person.
          </p>
        </div>
      </div>
    </div>
    <Footer />
  </div>
  

  )
}

export default page