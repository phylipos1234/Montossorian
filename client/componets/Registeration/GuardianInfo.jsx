'use client'
import React from 'react'
import Image from 'next/image';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm, useFormContext } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import ProfilePic from '../dashboard/ProfilePic';
import ProfilePicParent from '../dashboard/ProfilePicParent';





function GuardianInfo() {

  

    const router= useRouter()
   

     

      const { parentRegister:register, parentSetValue:setValue, parentErros:errors, parentTrigger:trigger,parentHandleSubmit:handleSubmit,parentGetValues:getValues } = useFormContext();


      const [profilePic, setProfilePic] = useState(null)

     
      const onSubmit = (data) => {
       console.log("the data in the form is: ",data)
        
        // Handle form submission
        
            fetch(`${process.env.NEXT_PUBLIC_API_URL}/users/signup`, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json', 
              
            },
            body: JSON.stringify(data), 
          })
            .then((response) => {
              if (!response.ok) {
                throw new Error('Network response was not ok');
              }
           
              console.log("succsefully registerd")
              router.push("/login")
               
            })
            .catch((error) => {
              console.error('Error:', error); 
            });
        };
       if(errors){
        console.log("the error is: ",errors)
       }
    

  return (
    <div  className="flex flex-col p-4 h-full  rounded-sm  ">
      
        <h1 className=' border-b font-Space text-2xl'>Parent/Guardina info</h1>
 
       
        <form onSubmit={handleSubmit(onSubmit)} className=" space-y-4 ">

        {/* First row */}

        <div className='flex flex-col sm:flex-row justify-between items-start gap-5 '>
        {/* <div className='border  p-2 shadow-md w-full sm:w-[20%] flex flex-col justify-center items-center py-4'>
            <h4>Parent photo</h4>
        <ProfilePicParent setProfilePic={setProfilePic} />
        </div> */}
        <div className='flex-1 w-full space-y-3' >
            {/* sub row one */}
        <div className='flex flex-1 flex-col sm:flex-row justify-between items-start gap-5 '>
        <div className="flex-1  w-full" >
          <h1 className=" text-[14px] sm:text-[18px] font-Poppins mb-3 ">First Name</h1>
          <input
            type="text"
            placeholder="Matiwos"
            {...register('parentFirstName')}
            className=" p-2 w-full  placeholder:text-sm text-[18px] font-Mont border-[2px]  border-opacity-50  focus:outline-none rounded-lg bg-[#f7ffd7]"
          />
          {errors.parentFirstName && <p className="text-red-500 text-sm">{errors.parentFirstName.message}</p>}
          </div>
          <div className="flex-1  w-full" >
          <h1 className=" text-[14px] sm:text-[18px] font-Poppins mb-3 ">Middle Name</h1>
          <input
            type="text"
            placeholder="Kassahun"
            {...register('parentMiddleName')}
            className=" p-2 w-full  placeholder:text-sm text-[18px] font-Mont border-[2px]  border-opacity-50  focus:outline-none rounded-lg bg-[#f7ffd7]"
          />
          {errors.parentMiddleName && <p className="text-red-500 text-sm">{errors.parentMiddleName.message}</p>}
          </div>

          <div className="flex-1  w-full" >
          <h1 className=" text-[14px] sm:text-[18px] font-Poppins mb-3 "> Last Name</h1>
          <input
            type="text"
            placeholder="Yohannes"
            {...register('parentLastName')}
            className=" p-2 w-full  placeholder:text-sm text-[18px] font-Mont border-[2px]  border-opacity-50  focus:outline-none rounded-lg bg-[#f7ffd7]"
          />
          {errors.parentLastName && <p className="text-red-500 text-sm">{errors.parentLastName.message}</p>}
          </div>
        </div>

        {/* sub row two */}
        <div className='flex flex-1 flex-col sm:flex-row justify-between items-start gap-5 '>
        <div className="flex-1  w-full" >
          <h1 className=" text-[14px] sm:text-[18px] font-Poppins mb-3 ">Birth Date</h1>
          <input
            type="Date"
            placeholder="01/01/2000"
            {...register('parentBirthDate')}
            className=" p-2 w-full  placeholder:text-sm text-[18px] font-Mont border-[2px]  border-opacity-50  focus:outline-none rounded-lg bg-[#f7ffd7]"
          />
          {errors.parentBirthDate && <p className="text-red-500 text-sm">{errors.parentBirthDate.message}</p>}
          </div>
          <div className="flex-1  w-full" >
          <h1 className=" text-[14px] sm:text-[18px] font-Poppins mb-3 ">Gender</h1>
          <select {...register('parentGender')}
            className=" p-[12px] w-full  placeholder:text-sm text-[18px] font-Mont border-[2px]  border-opacity-50  focus:outline-none rounded-lg bg-[#f7ffd7]">
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            
            </select>
            {errors.parentGender && <p className="text-red-500 text-sm">{errors.parentGender.message}</p>}
          </div>

          <div className="flex-1  w-full" >
          <h1 className=" text-[14px] sm:text-[18px] font-Poppins mb-3 ">Marital Status</h1>
          <select {...register('maritalStatus')} 
            className=" p-[12px] w-full  placeholder:text-sm text-[18px] font-Mont border-[2px]  border-opacity-50  focus:outline-none rounded-lg bg-[#f7ffd7]">
            <option value="Single">Single</option>
            <option value="Married">Married</option>
            <option value="Divorced">Divorced</option>
            </select>
            {errors.maritalStatus && <p className="text-red-500 text-sm">{errors.maritalStatus.message}</p>}
          </div>

        
        </div>
        </div>
       
          
        </div>



{/*  */}
        

        {/* Third row */}

        <div className='flex flex-col sm:flex-row justify-between gap-4 '>
        <div className="flex-1  w-full" >
          <h1 className=" text-[14px] sm:text-[18px] font-Poppins mb-3 ">Email</h1>
          <input
            type="email"
            placeholder="matios@gmail.com"
            {...register('parentEmail')}
            className=" p-2 w-full  placeholder:text-sm text-[18px] font-Mont border-[2px]  border-opacity-50  focus:outline-none rounded-lg bg-[#f7ffd7]"
          />
          {errors.parentEmail && <p className="text-red-500 text-sm">{errors.parentEmail.message}</p>}
          </div>
          <div className="flex-1  w-full" >
          <h1 className=" text-[14px] sm:text-[18px] font-Poppins mb-3 ">Phone</h1>
          <input
            type="phone"
            placeholder="093400045"
           {...register('perentPhone')}
            className=" p-2 w-full  placeholder:text-sm text-[18px] font-Mont border-[2px]  border-opacity-50  focus:outline-none rounded-lg bg-[#f7ffd7]"
          />
          {errors.perentPhone && <p className="text-red-500 text-sm">{errors.perentPhone.message}</p>}
          </div>
          <div className="flex-1  w-full" >
          <h1 className=" text-[14px] sm:text-[18px] font-Poppins mb-3 ">Nationality</h1>
          <input
            type="text"
            placeholder="Ethiopian"
           {...register('parentNationality')}
            className=" p-2 w-full  placeholder:text-sm text-[18px] font-Mont border-[2px]  border-opacity-50  focus:outline-none rounded-lg bg-[#f7ffd7]"
          />
          {errors.parentNationality && <p className="text-red-500 text-sm">{errors.parentNationality.message}</p>}
          </div>
        </div>
       

       

  


      {/* ###################################################################### */}
    
      <div className='border bg-[#f3f6f5] p-2 ' >
     <h1 className=' border-b font-Poppins text-lg text-[#56a9dd] ' >Adress</h1>

<div className='flex flex-col sm:flex-row justify-between  gap-4 p-2  '>
    
      <div className="flex-1  w-full" >
      <h1 className=" text-[14px] sm:text-[18px] font-Poppins mb-3 ">City/region</h1>
      <input
        type="text"
        placeholder="Addis Ababa"
       {...register('parentCity')}
        className=" p-2 w-full  placeholder:text-sm text-[18px] font-Mont border-[2px]  border-opacity-50  focus:outline-none rounded-lg bg-[#f7ffd7]"
      />
      {errors.parentCity && <p className="text-red-500 text-sm">{errors.parentCity.message}</p>}
      </div>
      <div className="flex-1  w-full" >
      <h1 className=" text-[14px] sm:text-[18px] font-Poppins mb-3 ">Sub City/Zone</h1>
      <input
        type="text"
        placeholder="Arada"
       {...register('parentSubCity')}
        className=" p-2 w-full  placeholder:text-sm text-[18px] font-Mont border-[2px]  border-opacity-50  focus:outline-none rounded-lg bg-[#f7ffd7]"
      />
      {errors.parentSubCity && <p className="text-red-500 text-sm">{errors.parentSubCity.message}</p>}
      </div>

      <div className="flex-1  w-full" >
      <h1 className=" text-[14px] sm:text-[18px] font-Poppins mb-3 ">Woreda</h1>
      <input
        type="text"
        placeholder="Woreda 10"
       {...register('parentWoreda')}
        className=" p-2 w-full  placeholder:text-sm text-[18px] font-Mont border-[2px]  border-opacity-50  focus:outline-none rounded-lg bg-[#f7ffd7]"
      />
      {errors.parentWoreda && <p className="text-red-500 text-sm">{errors.parentWoreda.message}</p>}
      </div>
    </div>
     </div>


    {/* ####################################################################### */}

     {/* fourth */}
     {/* <div class="w-full f   mt-4 mx-auto">
     
     <h1 className=' border-b font-Poppins text-lg text-[#56a9dd] ' >Documents</h1>
     <div className='flex items-center gap-6 w-full'>

     <div class=" flex-1 font-[sans-serif]  mx-auto">
      <label class="text-base text-gray-500 font-semibold mb-2 block">Latest report card</label>
      <input type="file"
        class="w-full text-gray-400 font-semibold text-sm bg-white border file:cursor-pointer cursor-pointer file:border-0 file:py-3 file:px-4 file:mr-4 file:bg-gray-100 file:hover:bg-gray-200 file:text-gray-500 rounded" />
      <p class="text-xs text-gray-400 mt-2">PNG, JPG SVG, WEBP, and GIF are Allowed.</p>
    </div>
    <div class="flex-1 font-[sans-serif]  mx-auto">
      <label class="text-base text-gray-500 font-semibold mb-2 block">Transfer Certificate <span className=' text-red-300'>(if you are transfered from another school)</span></label>
      <input type="file"
        class="w-full text-gray-400 font-semibold text-sm bg-white border file:cursor-pointer cursor-pointer file:border-0 file:py-3 file:px-4 file:mr-4 file:bg-gray-100 file:hover:bg-gray-200 file:text-gray-500 rounded" />
      <p class="text-xs text-gray-400 mt-2">PNG, JPG SVG, WEBP, and GIF are Allowed.</p>
    </div>
     </div>
          
         </div> */}

       
        {/* <div className="flex flex-row items-center justify-center gap-2 mt-5">
         <div className="btn-grad flex items-center justify-center my-4 text-center w-[200px]   px-6 py-2   rounded-lg border border-[#146ee3] bg-dark-blue">
         <button  type='submit' className={'flex items-center justify-center text-lg  disabled:opacity-30 disabled:cursor-not-allowed'} >
               Create{" "}
              
             </button>
           </div>
         </div> */}
         </form>
       </div>

  )
}

export default GuardianInfo
