'use client'
import React from 'react'
import Image from 'next/image';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm, useFormContext } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import ProfilePic from '../dashboard/ProfilePic';
import FileUploader from '../dashboard/FileUploader';





function PersonalInfo() {

  

    const router= useRouter()
   

     

      const { register, errors, setValue, trigger,handleSubmit } = useFormContext();


      const [profilePic, setProfilePic] = useState(null)

     
      const onSubmit = (data) => {
        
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
      
        <h1 className=' border-b font-Space text-2xl'>Personal info</h1>
 
       
        <form onSubmit={handleSubmit(onSubmit)} className=" space-y-4 ">

        {/* First row */}

        <div className='flex flex-col sm:flex-row justify-between items-start gap-5 '>
        {/* <div className='border  p-2 shadow-md w-full sm:w-[20%] flex flex-col justify-center items-center py-4'>
            <h4>Student photo</h4>
        <ProfilePic setProfilePic={setProfilePic} />
        </div> */}
        <div className='flex-1 w-full space-y-3' >
            {/* sub row one */}
        <div className='flex flex-1 flex-col sm:flex-row justify-between items-start gap-5 '>
        <div className="flex-1  w-full" >
          <h1 className=" text-[14px] sm:text-[18px] font-Poppins mb-3 ">First Name</h1>
          <input
            type="text"
            placeholder="Matiwos"
            {...register('firstName')}
            className=" p-2 w-full  placeholder:text-sm text-[18px] font-Mont border-[2px]  border-opacity-50  focus:outline-none rounded-lg bg-[#f7ffd7]"
          />
          {errors.firstName && <p className="text-red-500 text-sm">{errors.firstName.message}</p>}
          </div>
          <div className="flex-1  w-full" >
          <h1 className=" text-[14px] sm:text-[18px] font-Poppins mb-3 ">Middle Name</h1>
          <input
            type="text"
            placeholder="Kassahun"
            {...register('middleName')}
            className=" p-2 w-full  placeholder:text-sm text-[18px] font-Mont border-[2px]  border-opacity-50  focus:outline-none rounded-lg bg-[#f7ffd7]"
          />
          {errors.middleName && <p className="text-red-500 text-sm">{errors.middleName.message}</p>}
          </div>

          <div className="flex-1  w-full" >
          <h1 className=" text-[14px] sm:text-[18px] font-Poppins mb-3 "> Last Name</h1>
          <input
            type="text"
            placeholder="Yohannes"
            {...register('lastName')}
            className=" p-2 w-full  placeholder:text-sm text-[18px] font-Mont border-[2px]  border-opacity-50  focus:outline-none rounded-lg bg-[#f7ffd7]"
          />
          {errors.lastName && <p className="text-red-500 text-sm">{errors.lastName.message}</p>}
          </div>
        </div>

        {/* sub row two */}
        <div className='flex flex-1 flex-col sm:flex-row justify-between items-start gap-5 '>
        <div className="flex-1  w-full" >
          <h1 className=" text-[14px] sm:text-[18px] font-Poppins mb-3 ">Birth Date</h1>
          <input
            type="Date"
            placeholder="01/01/2000"
            {...register('birthDate')}
            className=" p-2 w-full  placeholder:text-sm text-[18px] font-Mont border-[2px]  border-opacity-50  focus:outline-none rounded-lg bg-[#f7ffd7]"
          />
          {errors.birthDate && <p className="text-red-500 text-sm">{errors.birthDate.message}</p>}
          </div>
          <div className="flex-1  w-full" >
          <h1 className=" text-[14px] sm:text-[18px] font-Poppins mb-3 ">Gender</h1>
          <select {...register('gender')}
            className=" p-[12px] w-full  placeholder:text-sm text-[18px] font-Mont border-[2px]  border-opacity-50  focus:outline-none rounded-lg bg-[#f7ffd7]">
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            
            </select>
            {errors.gender && <p className="text-red-500 text-sm">{errors.gender.message}</p>}
          </div>

          <div className="flex-1  w-full" >
          <h1 className=" text-[14px] sm:text-[18px] font-Poppins mb-3 ">Grade</h1>
          <select {...register('grade')} 
            className=" p-[12px] w-full  placeholder:text-sm text-[18px] font-Mont border-[2px]  border-opacity-50  focus:outline-none rounded-lg bg-[#f7ffd7]">
            {
              [1,2,3,4,5,6,7,8,9,10,11,12].map((grade,index)=>{
                return <option value={grade} key={index}>{grade}</option>
              }
              )
            }
        
            </select>
            {errors.grade && <p className="text-red-500 text-sm">{errors.grade.message}</p>}
          </div>

        
        </div>
        </div>
       
         
        </div>


{/* Second row */}
<div className='flex  flex-col sm:flex-row justify-between items-start gap-4 mt-3 '>
        
<div className="flex-1  w-full" >
          <h1 className=" text-[14px] sm:text-[18px] font-Poppins mb-3 ">Mother's First Name</h1>
          <input
            type="text"
            placeholder="Matiwos"
            {...register('motherFirstName')}
            className=" p-2 w-full  placeholder:text-sm text-[18px] font-Mont border-[2px]  border-opacity-50  focus:outline-none rounded-lg bg-[#f7ffd7]"
          />
          {errors.motherFirstName && <p className="text-red-500 text-sm">{errors.motherFirstName.message}</p>}
          </div>
          <div className="flex-1  w-full" >
          <h1 className=" text-[14px] sm:text-[18px] font-Poppins mb-3 "> Mother's Middle Name</h1>
          <input
            type="text"
            placeholder="Kassahun"
            {...register('motherMiddleName')}
            className=" p-2 w-full  placeholder:text-sm text-[18px] font-Mont border-[2px]  border-opacity-50  focus:outline-none rounded-lg bg-[#f7ffd7]"
          />
          {errors.motherMiddleName && <p className="text-red-500 text-sm">{errors.motherMiddleName.message}</p>}
          </div>

          <div className="flex-1  w-full" >
          <h1 className=" text-[14px] sm:text-[18px] font-Poppins mb-3 ">Mother's  Last Name</h1>
          <input
            type="text"
            placeholder="Yohannes"
            {...register('motherLastName')}
            className=" p-2 w-full  placeholder:text-sm text-[18px] font-Mont border-[2px]  border-opacity-50  focus:outline-none rounded-lg bg-[#f7ffd7]"
          />
          {errors.motherLastName && <p className="text-red-500 text-sm">{errors.motherLastName.message}</p>}
          </div>
        </div>

{/*  */}
        

        {/* Third row */}

        <div className='flex flex-col sm:flex-row justify-between gap-4 '>
        <div className="flex-1  w-full" >
          <h1 className=" text-[14px] sm:text-[18px] font-Poppins mb-3 ">Email(optional)</h1>
          <input
            type="email"
            placeholder="matios@gmail.com"
            {...register('email')}
            className=" p-2 w-full  placeholder:text-sm text-[18px] font-Mont border-[2px]  border-opacity-50  focus:outline-none rounded-lg bg-[#f7ffd7]"
          />
          {errors.email && <p className="text-red-500 text-sm">{errors.email.message}</p>}
          </div>
          <div className="flex-1  w-full" >
          <h1 className=" text-[14px] sm:text-[18px] font-Poppins mb-3 ">Phone(optional)</h1>
          <input
            type="text"
            placeholder="093400045"
           {...register('phone')}
            className=" p-2 w-full  placeholder:text-sm text-[18px] font-Mont border-[2px]  border-opacity-50  focus:outline-none rounded-lg bg-[#f7ffd7]"
          />
          {errors.phone && <p className="text-red-500 text-sm">{errors.phone.message}</p>}
          </div>
          <div className="flex-1  w-full" >
          <h1 className=" text-[14px] sm:text-[18px] font-Poppins mb-3 ">Nationality</h1>
          <input
            type="text"
            placeholder="Ethiopian"
           {...register('nationality')}
            className=" p-2 w-full  placeholder:text-sm text-[18px] font-Mont border-[2px]  border-opacity-50  focus:outline-none rounded-lg bg-[#f7ffd7]"
          />
          {errors.nationality && <p className="text-red-500 text-sm">{errors.nationality.message}</p>}
          </div>
        </div>
       

       

    {/* ###################################################################### */}
    
    <div className='border bg-[#f3f6f5] p-2 ' >
     <h1 className=' border-b font-Poppins text-lg text-[#56a9dd] ' >Place of  Birth</h1>

<div className='flex flex-col sm:flex-row justify-between  gap-4 p-2  '>
    <div className="flex-1  w-full" >
      <h1 className=" text-[14px] sm:text-[18px] font-Poppins mb-3 ">Country</h1>
      <input
        type="text"
        placeholder="Ethiopia"
        {...register('country')}
        className=" p-2 w-full  placeholder:text-sm text-[18px] font-Mont border-[2px]  border-opacity-50  focus:outline-none rounded-lg bg-[#f7ffd7]"
      />
      {errors.country && <p className="text-red-500 text-sm">{errors.country.message}</p>}
      </div>
      <div className="flex-1  w-full" >
      <h1 className=" text-[14px] sm:text-[18px] font-Poppins mb-3 ">City/region</h1>
      <input
        type="text"
        placeholder="Addis Ababa"
       {...register('city')}
        className=" p-2 w-full  placeholder:text-sm text-[18px] font-Mont border-[2px]  border-opacity-50  focus:outline-none rounded-lg bg-[#f7ffd7]"
      />
      {errors.city && <p className="text-red-500 text-sm">{errors.city.message}</p>}
      </div>
      <div className="flex-1  w-full" >
      <h1 className=" text-[14px] sm:text-[18px] font-Poppins mb-3 ">Sub City/Zone</h1>
      <input
        type="text"
        placeholder="Nifas Silk"
       {...register('subCity')}
        className=" p-2 w-full  placeholder:text-sm text-[18px] font-Mont border-[2px]  border-opacity-50  focus:outline-none rounded-lg bg-[#f7ffd7]"
      />
      {errors.subCity && <p className="text-red-500 text-sm">{errors.subCity.message}</p>}
      </div>

      <div className="flex-1  w-full" >
      <h1 className=" text-[14px] sm:text-[18px] font-Poppins mb-3 ">Woreda</h1>
      <input
        type="text"
        placeholder="Woreda 1"
       {...register('woreda')}
        className=" p-2 w-full  placeholder:text-sm text-[18px] font-Mont border-[2px]  border-opacity-50  focus:outline-none rounded-lg bg-[#f7ffd7]"
      />
      {errors.woreda && <p className="text-red-500 text-sm">{errors.woreda.message}</p>}
      </div>
    </div>
     </div>

    {/* ####################################################################### */}


      {/* ###################################################################### */}
    
      <div className='border bg-[#f3f6f5] p-2 ' >
     <h1 className=' border-b font-Poppins text-lg text-[#56a9dd] ' >Current Adress</h1>

<div className='flex flex-col sm:flex-row justify-between  gap-4 p-2  '>
    
      <div className="flex-1  w-full" >
      <h1 className=" text-[14px] sm:text-[18px] font-Poppins mb-3 ">City/region</h1>
      <input
        type="text"
        placeholder="Addis Ababa"
       {...register('currentCity')}
        className=" p-2 w-full  placeholder:text-sm text-[18px] font-Mont border-[2px]  border-opacity-50  focus:outline-none rounded-lg bg-[#f7ffd7]"
      />
      {errors.currentCity && <p className="text-red-500 text-sm">{errors.currentCity.message}</p>}
      </div>
      <div className="flex-1  w-full" >
      <h1 className=" text-[14px] sm:text-[18px] font-Poppins mb-3 ">Sub City/Zone</h1>
      <input
        type="text"
        placeholder="Nifas Silk"
       {...register('currentSubCity')}
        className=" p-2 w-full  placeholder:text-sm text-[18px] font-Mont border-[2px]  border-opacity-50  focus:outline-none rounded-lg bg-[#f7ffd7]"
      />
      {errors.currentSubCity && <p className="text-red-500 text-sm">{errors.currentSubCity.message}</p>}
      </div>

      <div className="flex-1  w-full" >
      <h1 className=" text-[14px] sm:text-[18px] font-Poppins mb-3 ">Woreda</h1>
      <input
        type="text"
        placeholder="woreda 1"
       {...register('currentWoreda')}
        className=" p-2 w-full  placeholder:text-sm text-[18px] font-Mont border-[2px]  border-opacity-50  focus:outline-none rounded-lg bg-[#f7ffd7]"
      />
      {errors.currentWoreda && <p className="text-red-500 text-sm">{errors.currentWoreda.message}</p>}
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
      <FileUploader name='reportCard' />
      <p class="text-xs text-gray-400 mt-2">PDF,PNG, JPG SVG, WEBP are Allowed.</p>
    </div>
    <div class="flex-1 font-[sans-serif]  mx-auto">
      <label class="text-base text-gray-500 font-semibold mb-2 block">Transfer Certificate <span className=' text-red-300'>(if you are transfered from another school)</span></label>
      <FileUploader name='transferCertificate' />
      <p class="text-xs text-gray-400 mt-2">PNG, JPG SVG, WEBP are Allowed.</p>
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

export default PersonalInfo
