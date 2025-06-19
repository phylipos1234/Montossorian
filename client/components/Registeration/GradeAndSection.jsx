'use client'
import React, { useEffect } from 'react'
import { useState } from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import SelectCustom from './SelectCustom';
import Button from '@mui/material/Button';
import axios from 'axios';
import { ThreeDot } from 'react-loading-indicators';
import { toast } from 'react-toastify';




const gradeOptions =[
    'kg-1','kg-2','kg-3',
    '1','2','3','4','5','6','7','8','9','10','11','12'
   ]


const streamOptions =[
    'Natural','Social'
   ]

const sectionOptions =[
    'A','B','C','D','E','F'
    ]

    const filterGradeOptions = (grades,start,end)=>{
      const result  = grades.slice(start,end)
      return result
    }


const GradeAndSection = ({setActiveStep,gradeInfo,setGradeInfo,student,setPersonalInfo,setParentInfo}) => {
    const [grade, setGrade] = useState(null);
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState(null);

    const schema = yup.object().shape({

        stream: yup
          .string()
          .trim(),
         
        grade: yup
          .string()
          .required('Grade is required'),
        
        
        
        section: yup
          .string()
          .trim()
          .required('Section is required'),
        
                              
                              
      });

    const form= useForm({
        resolver: yupResolver(schema),
        mode: "onChnage",
        delayError: 0,
      });
    
      const {
        register,
        handleSubmit,
        formState: { errors, isValid,  },
        trigger,
        setValue,
        reset,
        getValues,
        
    
      } = form


      // useEffect(() =>{
      //   if(user.role==='teacher' &&user.isHomeRoom && user.homeroomFor ){

      //   }
      // },[user])
    

       const handleGradeChange = (e) => {
        const val = e.target.value;
        setValue('grade', val);
        setGrade(val);
        
      }

      useEffect(() => {
        if(gradeInfo){

            reset(gradeInfo)
        }
      }, []);

      const onBack = () => {
        const data = getValues()
        setGradeInfo(data)
        setActiveStep(1)
      }

      const registerStudent = async (dataToSend) => {
             try {
                // console.log("student data: ",dataToSend)
                setSubmitting(true);
   
                const res = await axios.post(`${process.env.NEXT_PUBLIC_API_URL}/students/register`,dataToSend)
                setSubmitting(false);
                setActiveStep(0)
                toast.success("Student registered successfully")
                setPersonalInfo(null)
                setParentInfo(null)
             } catch (error) {
                toast.error("Error occured while registering student")
                setError(error)
                setSubmitting(false);
                
             }


           

      }


      const onSubmit = (data) => {
      
        setGradeInfo(data)
        const dataToSend = {...student,...data}
        registerStudent(dataToSend)
        };
       if(errors){
        console.log("the error is: ",errors)
       }


  return (
      <div  className="flex flex-col p-4 h-full  rounded-sm  ">
      
        <h1 className=' border-b font-Space text-2xl'>Grade and Section</h1>
 
       
        <form onSubmit={handleSubmit(onSubmit)} className=" space-y-4 ">
        <FormProvider {...form}>

        <div className='flex flex-1 flex-col sm:flex-row justify-between items-start gap-5 '>
        <div className="flex-1  w-full" >
              <h1 className=" text-[14px] sm:text-[18px] font-Poppins mb-3 ">Grade</h1>
              <select {...register('grade')} 
                    onChange={handleGradeChange}
                className=" p-[12px] w-full  placeholder:text-sm text-[18px] font-Mont border-[2px]  border-opacity-50  focus:outline-none rounded-lg bg-[#f8f8f6]">
                {
                  gradeOptions.map((item,index)=>{
                    return <option value={item} key={index}>{item}</option>
                  }
                  )
                }
            
                </select>
                {errors.grade && <p className="text-red-500 text-sm">{errors.grade.message}</p>}
              </div>

              <SelectCustom name='section' label='Section' options={sectionOptions} /> 
         
        </div>

        {(grade=='11' || grade == '12') && <div className='flex flex-1 flex-col sm:flex-row justify-between items-start gap-5 '>
        

              <SelectCustom name='stream' label='Stream' options={streamOptions} /> 
         
        </div>}

        </FormProvider>

        <div className='flex justify-between w-full px-5'>
          <Button
            color="primary"
            variant="contained"
            type='button'
            disabled={submitting}
            onClick={onBack}
            sx={{ mt: 3, ml: 1 }}
          >
            Back
          </Button>
           
          {submitting && <ThreeDot color="#1b251b" size="medium" text="" textColor="#624d4d" /> }

          <Button
            
            color="primary"
            variant="contained"
            disabled={!isValid || submitting}
            type='submit'
           
            sx={{ mt: 3, ml: 1 }}
          >
            Submit
          </Button>

         


          </div>

          


</form>

</div>
  )
}

export default GradeAndSection