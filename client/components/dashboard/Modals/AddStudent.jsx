

'use client'
import React from 'react'
import Image from 'next/image';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { FormControl, InputLabel, MenuItem, Select, TextField } from '@mui/material';
import { Button, Modal, ModalHeader, ModalBody, ModalFooter, Row, Col, Input } from 'reactstrap';

import CloseIcon from '@mui/icons-material/Close';
import ProfilePic from '../ProfilePic';


import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import ProfilePic2 from '../ProfilePicParent';

const style = {
 
  transform: 'translate(-50%, -50%)',
  width:800,
  height: 500,
  bgcolor: 'background.paper',
  border: '1px solid #000',
 
  borderRadius: 6,
  boxShadow: 24,
  
  p: 4,
};

     
const schema = yup.object().shape({
  firstName: yup
    .string()
    .trim()
    .min(2, 'First name must be at least 2 characters')
    .max(50, 'First name must be at most 50 characters')
    .required('First name is required'),
  middleName: yup
    .string()
    .trim()
    .min(2, 'Middle name must be at least 2 characters')
    .max(50, 'Middle name must be at most 50 characters')
    .required('Middle name is required'),
  lastName: yup
    .string()
    .trim()
    .min(2, 'Last name must be at least 2 characters')
    .max(50, 'Last name must be at most 50 characters')
    .required('Last name is required'),
  email: yup
    .string()
    .email('Invalid email format')
    .required('Email is required'),
    birthDate: yup
    .date('Invalid date format')
    .transform(value => (value ? value : null)) 
    .nonNullable('Date of birth is required')
    .test(
      'is-valid-date',
      'Invalid date format',
      value => !isNaN(Date.parse(value))
    )
    .min(new Date(1900, 0, 1), 'Date of birth cannot be before 1900')
    .max(new Date(), 'Date of birth cannot be in the future')
    
    .required('Date of birth is required'),
  phone: yup
    .string()
    .matches(/^[0-9]{10,15}$/, 'Phone number must be between 10 to 15 digits')
    .required('Phone number is required'),
  grade: yup
    .number()
    .min(1, 'Grade must be at least 1')
    .max(12, 'Grade must be at most 12')
    .required('Grade is required'),
  gender: yup
    .string()
    .oneOf(['Male', 'Female'], 'Invalid gender')
    .required('Gender is required'),
});


export default function AddStudent({open,toggleModal}) {
  
    const router= useRouter()
   

      const { register, handleSubmit, formState: { errors,isLoading,isValid } } = useForm({
        resolver: yupResolver(schema),
       mode: 'onChange',
        
      });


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
   
     
    <Modal centered size='lg' isOpen={open} toggleModal={toggleModal} className=" "  >

<div className="flex flex-col p-4 h-full text-2xl font-bold ">
        <div className='flex justify-end items-center '>
            <CloseIcon className="w-10 h-10 hover:cursor-pointer" onClick={toggleModal} />
        </div>
        <h1 className=' border-b font-Space'>Add New Student</h1>
 
        <div className=" mt-4 w-full py-3 border border-dashed mb-4 flex flex-col justify-center items-center ">
        <div className='border  p-2'>
        <ProfilePic2 setProfilePic={setProfilePic} />
        </div>
        <h1 className=' text-sm' >Profile picture</h1>
        </div>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div className='flex flex-col sm:flex-row justify-between gap-5 pb-4'>
        <div className="flex-1  w-full" >
          <h1 className=" text-[14px] sm:text-[18px] font-Poppins mb-3 ">Student Name</h1>
          <input
            type="text"
            placeholder="Matiwos"
            {...register('firstName')}
            className=" p-2 w-full  placeholder:text-sm text-[18px] font-Mont border-[2px]  border-opacity-50  focus:outline-none rounded-lg bg-[#f7ffd7]"
          />
          {errors.firstName && <p className="text-red-500 text-sm">{errors.firstName.message}</p>}
          </div>
          <div className="flex-1  w-full" >
          <h1 className=" text-[14px] sm:text-[18px] font-Poppins mb-3 ">Father Name</h1>
          <input
            type="text"
            placeholder="Kassahun"
            {...register('middleName')}
            className=" p-2 w-full  placeholder:text-sm text-[18px] font-Mont border-[2px]  border-opacity-50  focus:outline-none rounded-lg bg-[#f7ffd7]"
          />
          {errors.middleName && <p className="text-red-500 text-sm">{errors.middleName.message}</p>}
          </div>
          <div className="flex-1  w-full" >
          <h1 className=" text-[14px] sm:text-[18px] font-Poppins mb-3 ">Grand Father Name</h1>
          <input
            type="text"
            placeholder="Yohannes"
            {...register('lastName')}
            className=" p-2 w-full  placeholder:text-sm text-[18px] font-Mont border-[2px]  border-opacity-50  focus:outline-none rounded-lg bg-[#f7ffd7]"
          />
          {errors.lastName && <p className="text-red-500 text-sm">{errors.lastName.message}</p>}
          </div>
          
        </div>


{/* Second row */}
        <div className='flex flex-col sm:flex-row justify-between gap-4 '>
        <div className="flex-1  w-full" >
          <h1 className=" text-[14px] sm:text-[18px] font-Poppins mb-3 ">Email</h1>
          <input
            type="email"
            placeholder="matios@gmail.com"
            {...register('email')}
            className=" p-2 w-full  placeholder:text-sm text-[18px] font-Mont border-[2px]  border-opacity-50  focus:outline-none rounded-lg bg-[#f7ffd7]"
          />
          {errors.email && <p className="text-red-500 text-sm">{errors.email.message}</p>}
          </div>
          <div className="flex-1  w-full" >
          <h1 className=" text-[14px] sm:text-[18px] font-Poppins mb-3 ">Phone</h1>
          <input
            type="phone"
            placeholder="093400045"
           {...register('phone')}
            className=" p-2 w-full  placeholder:text-sm text-[18px] font-Mont border-[2px]  border-opacity-50  focus:outline-none rounded-lg bg-[#f7ffd7]"
          />
          {errors.phone && <p className="text-red-500 text-sm">{errors.phone.message}</p>}
          </div>
        </div>

        {/* Third row */}
        <div className='flex  flex-col sm:flex-row justify-between items-center gap-4 mt-3 '>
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
          <h1 className=" text-[14px] sm:text-[18px] font-Poppins mb-3 ">Grade</h1>
          <select {...register('grade')} 
            className=" p-[12px] w-full  placeholder:text-sm text-[18px] font-Mont border-[2px]  border-opacity-50  focus:outline-none rounded-lg bg-[#f7ffd7]">
            <option value="10">10</option>
            <option value="11">11</option>
            <option value="12">12</option>
            </select>
            {errors.grade && <p className="text-red-500 text-sm">{errors.grade.message}</p>}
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
          
        </div>

        {/* fourth */}

       
        <div className="flex flex-row items-center justify-center gap-2 mt-5">
         <div className="btn-grad flex items-center justify-center my-4 text-center w-[200px]   px-6 py-2   rounded-lg border border-[#146ee3] bg-dark-blue">
         <button  type='submit' className={'flex items-center justify-center text-lg  disabled:opacity-30 disabled:cursor-not-allowed'} >
               Create{" "}
              
             </button>
           </div>
         </div>
         </form>
       </div>

    </Modal>
    
  );
}
