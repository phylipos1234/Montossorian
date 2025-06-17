

'use client'
import React, { useEffect } from 'react'
import Image from 'next/image';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { FormControl, InputLabel, MenuItem, Select, TextField } from '@mui/material';
import { Button, Modal, ModalHeader, ModalBody, ModalFooter, Row, Col, Input } from 'reactstrap';
import swal from 'sweetalert2';
import CloseIcon from '@mui/icons-material/Close';
import ProfilePic from '../ProfilePic';


import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import axios from 'axios';
// import ProfilePic2 from './ProfilePic2';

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
  
  result: yup
    .number()
    .min(0, 'Result must be at least 0')
    .max(100, 'Result must be at most 100')
    .required('Result is required'),
 
});


export default function AddGrade({open,toggleModal,subject,selectedStudent,selectedResult,getStudents}) {
  
    const router= useRouter()
   

      const { register, handleSubmit,reset,setValue, formState: { errors,isLoading,isValid } } = useForm({
        resolver: yupResolver(schema),
       mode: 'onChange',
        
      });

      useEffect(()=>{
        if(selectedResult){
          setValue('result',selectedResult)
        }else{
          reset()
        }

      },[selectedResult])


      const [profilePic, setProfilePic] = useState(null)


      

     
      const onSubmit = async(data) => {
       const gradeData = {...data,studentId:selectedStudent._id,studentGrade:selectedStudent.grade,subject:subject._id}
      //  console.log({gradeData})
        
       try {
        toggleModal()
        reset()
        swal.fire({
            title: 'Loading...',
            allowOutsideClick: false,
            allowEscapeKey: false,
            showConfirmButton:false,
            
            iconHtml: '<i class="fa fa-spinner fa-spin font-Poppins "></i>',
            
             
          
          
            });
            const response = await axios.post(`${process.env.NEXT_PUBLIC_API_URL}/courses/add-course-result`, gradeData,{
              withCredentials: true,
            });

            getStudents()
            swal.close()
            swal.fire("Success", "Teacher added successfuly.", "success");
        
    } catch (error) {
      console.log("the error is: ",error)
        swal.fire("Cancelled","something went wrong", "error");
        
    }
        
          
      
       }

  return (
   
     
    <Modal centered size='lg' isOpen={open} toggleModal={toggleModal} className=" "  >

<div className="flex flex-col p-4 h-full text-2xl font-bold ">
        <div className='flex justify-end items-center '>
            <CloseIcon className="w-10 h-10 hover:cursor-pointer" onClick={toggleModal} />
        </div>
        <h1 className=' border-b font-Space'>Add Grade</h1>
 
     
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div className='flex flex-col sm:flex-row justify-between gap-5 pb-4'>
        <div className="flex-1  w-full" >
          <h1 className=" text-[14px] sm:text-[18px] font-Poppins mb-3 ">Subject</h1>
         <h2 className='text-xl'>{subject.name}</h2>
          </div>
          
          
        </div>


{/* Second row */}
        <div className='flex flex-col sm:flex-row justify-between gap-4 '>
        <div className="flex-1  w-full" >
          <h1 className=" text-[14px] sm:text-[18px] font-Poppins mb-3 ">Grade result <span className=' text-red-400 text-sm' >(required)</span> </h1>
          <input
            type="number"
            placeholder="78"
            {...register('result')}
            className=" p-2 w-full  placeholder:text-sm text-[18px] font-Mont border-[2px]  border-opacity-50  focus:outline-none rounded-lg bg-[#f7ffd7]"
          />
          {errors.result && <p className="text-red-500 text-sm">{errors.result.message}</p>}
          </div>
         
        </div>

        {/* Third row */}
      

        {/* fourth */}

       
        <div className="flex flex-row items-center justify-center gap-2 mt-5">
         <button disabled={!isValid}  type='submit' className={'flex items-center justify-center text-lg bg-blue-500 text-white p-1 px-3 rounded-[10px] shadow-sm  disabled:opacity-30 disabled:cursor-not-allowed'} >
               Add result{" "}
              
             </button>
          
         </div>
         </form>
       </div>

    </Modal>
    
  );
}
