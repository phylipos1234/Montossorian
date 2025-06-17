'use client'

import Navbar from '@/components/Navbar'
import TextFieldCustom from '@/components/Registeration/TextFieldCustom'
import Link from 'next/link'
import React from 'react'
import { FormProvider, useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import Button from '@mui/material/Button';
import axios from 'axios'
import { useRouter } from 'next/navigation';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';



const schema = yup.object().shape({
    oldPassword: yup
      .string()
      .trim()
      .min(8, 'Old password must be at least 2 characters')
      .max(16, 'Old password must be at most 16 characters')
      .required('Old password is required'),
    newPassword: yup
      .string()
      .trim()
      .min(8, 'Old password must be at least 2 characters')
      .max(16, 'Old password must be at most 16 characters')
      .required('Old password is required'),
      
      
    confirmNewPassword: yup
      .string()
      .trim()
      .min(8, 'Confirm old password must be at least 2 characters')
      .max(16, 'Confirm old password must be at most 16 characters')
      .required('Confirm old password is required'),
    
   
                          
                          
  });

const page = () => {

    const form= useForm({
        resolver: yupResolver(schema),
        mode: "onChnage",
        delayError: 0,
      });
      const router =useRouter()
    
      const {
        
        handleSubmit,
        formState: { errors, isValid,  },
       
        
    
      } = form

      const onSubmit = async(data) => {

        const url=`${process.env.NEXT_PUBLIC_API_URL}/users/profile/change-password`;
        try {
          const response= await axios.put(url,{
            oldPassword:data.oldPassword,
            newPassword:data.newPassword,
           
        },
        {
            withCredentials:true
          }
    )
        
    router.push('/portal');
          
        } catch (error) {
          
        }
       
          
        };


        
    const notify = (message) => toast.error(message, {
      position: "top-right",
      autoClose: 5000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      theme: "light",
      
      });




       if(errors){
        console.log("the error is: ",errors)
       }
    
  return (
   <div>
     <ToastContainer />
    <Navbar/>
     <div className=" mx-auto bg-[#E5F1F7] w-full sm:w-1/2 p-8 rounded-lg shadow-lg font-Poppins mt-24">
      
      <h1 className="text-2xl  font-bold text-[#1c643c] mb-4">Please change your password</h1>
      
      <form onSubmit={handleSubmit(onSubmit)} className=" space-y-4 ">
      <FormProvider {...form}>
     
     <TextFieldCustom name="oldPassword" label="Your Password" type="text" />
    <div className='my-2'>
    <TextFieldCustom name="newPassword" label="New Password" type="text" />
    <TextFieldCustom name="confirmNewPassword" label="Confirm New Password" type="text" />
    </div>
  
     </FormProvider>

     <div className='flex justify-center w-full px-5'>
   

     <Button
       
       color="primary"
       variant="contained"
       type='submit'
      
      disabled={!isValid}
       sx={{ mt: 3, ml: 1,width:'200px' }}
     >
       Submit
     </Button>

    


     </div>
    </form>
    </div>
   </div>
  )
}

export default page