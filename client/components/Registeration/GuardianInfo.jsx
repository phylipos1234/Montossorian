'use client'
import React, { use, useEffect, useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation';
import { FormProvider, useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';


import SelectCustom from './SelectCustom';
import Button from '@mui/material/Button';
import TextFieldCustom from './TextFieldCustom';
import axios from 'axios';
import { toast } from 'react-toastify';
import { ThreeDot } from 'react-loading-indicators';


const parentSchema = yup.object().shape({
  parentFirstName: yup
    .string()
    .trim()
    .min(2, 'First name must be at least 2 characters')
    .max(50, 'First name must be at most 50 characters')
    .required('First name is required'),
  parentMiddleName: yup
    .string()
    .trim()
    .min(2, 'Middle name must be at least 2 characters')
    .max(50, 'Middle name must be at most 50 characters')
    .required('Middle name is required'),
  parentLastName: yup
    .string()
    .trim()
    .min(2, 'Last name must be at least 2 characters')
    .max(50, 'Last name must be at most 50 characters')
    .required('Last name is required'),

    parentGender: yup
    .string()
    .oneOf(['Male', 'Female'], 'Invalid gender')
    .required('Gender is required'),
    
  parentEmail: yup
    .string()
    .email('Invalid email format')
    .required('Email is required'),
  
  maritalStatus: yup
    .string()
    .oneOf(['Single', 'Married', 'Divorced', 'Widowed'], 'Invalid marital status')
    .required('Marital status is required'),

    profession: yup
    .string()
    .trim()
    .min(2, 'Proffesion must be at least 2 characters')
    .max(20, 'Proffesion must be at most 50 characters')
    .required('Proffesion is required'),
    
    parentBirthDate: yup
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
 
    parentPhone: yup
    .string()
    .required('Phone number is required'),

    
    
  
 
  parentNationality: yup
    .string()
    .required('Nationality is required')
    .default('Ethiopian'),
   
  parentCity: yup.string().required('Current City is required'),
  parentSubCity: yup.string().required('Current SubCity is required'),
  parentWoreda: yup.string().required('Current Woreda is required'),
    
  parentProfilePicture: yup
                  .mixed()
                  
                  
                  
                 

    
                        
});

const genderOptions = [
  "Male",
  "Female",
]


function GuardianInfo({setActiveStep,personalInfo,parentInfo,setParentInfo}) {

  // console.log("the parent info is ",parentInfo)
const [submitting, setSubmitting] = useState(false);
  const searchParams = useSearchParams();
    const editId = searchParams.get('edit'); 


  const form= useForm({
    resolver: yupResolver(parentSchema),
    mode: "all",
    delayError: 0,
  });

  const {
    register,
    handleSubmit,
    formState: { errors, isValid  },
    trigger,
    setValue,
    reset,
    getValues,
    

  } = form
    const router= useRouter()
   
  useEffect(() => {
    if(parentInfo){
      reset(parentInfo)
    }
  }, []);

      const onBack = () => {
        const data = getValues()
        setParentInfo(data)
        setActiveStep(0)
      }


      const updateStudent =async(data)=>{
        try {
           const url=`${process.env.NEXT_PUBLIC_API_URL}/students/${editId}`
           setSubmitting(true)
           console.log("Zemen ",data)
           const response = await axios.put(url,data,{
            withCredentials: true
          });

          setSubmitting(false);
                       toast.success("Student updated successfully")
          
        } catch (error) {
          
        }
      }
     
      const onSubmit = (data) => {
      if(editId){
        const studentData={...personalInfo,...data}
        // console.log("The update data ", studentData)
        updateStudent(studentData)
        return 
      }
        setParentInfo(data)
        setActiveStep(2)
        // Handle form submission
        
           
        };
       if(errors){
        console.log("the error is: ",errors)
       }
    

  return (
    <div  className="flex flex-col p-4 h-full  rounded-sm  ">
      
        <h1 className=' border-b font-Space text-2xl'>Parent/Guardina info</h1>
 
       
        <form onSubmit={handleSubmit(onSubmit)} className=" space-y-4 ">
        <FormProvider {...form}>
       

        
        
        
           
        <div className='flex flex-1 flex-col sm:flex-row justify-between items-start gap-5 '>
          <TextFieldCustom name='parentFirstName' label='First Name' type='text' />
          <TextFieldCustom name='parentMiddleName' label='Middle Name' type='text' />
          <TextFieldCustom name='parentLastName' label='Last Name' type='text' />
          
        </div>



        
        <div className='flex flex-1 flex-col sm:flex-row justify-between items-start gap-5 '>
          <TextFieldCustom name='parentBirthDate' label='Birth Date' type='date' />
          <SelectCustom name='parentGender' label="Gender" options={genderOptions} />
          <SelectCustom name='maritalStatus' label="Marital Status" options={["Single", "Married", "Divorced", "Widowed"]} />
          <TextFieldCustom name='profession' label='Profession' type='text' />

        </div>

        
 

        <div className='flex flex-1 flex-col sm:flex-row justify-between items-start gap-5 '>
        <TextFieldCustom name='parentEmail' label='Email' type='email' />
        <TextFieldCustom name='parentPhone' label='Phone' type='phone' />
        <TextFieldCustom name='parentNationality' label='National' type='text' />
        
      
        </div>
       

      {/* ###################################################################### */}
    
      <div className='border bg-[#f3f6f5] p-2 ' >
     <h1 className=' border-b font-Poppins text-lg text-[#56a9dd] ' >Adress</h1>

<div className='flex flex-col sm:flex-row justify-between  gap-4 p-2  '>
          <TextFieldCustom name='parentCity' label='City/Region' type='text' />
          <TextFieldCustom name='parentSubCity' label='Sub City/Zone' type='text' />
          <TextFieldCustom name='parentWoreda' label='Woreda' type='text' />
      


    </div>
     </div>


   

         </FormProvider>

         <div className='flex justify-between w-full px-5'>
          <Button
            color="primary"
            variant="contained"
            onClick={onBack}
            disabled={submitting}
            sx={{ mt: 3, ml: 1 }}
          >
            Back
          </Button>

          <Button
            
            color="primary"
            variant="contained"
            disabled={!isValid || submitting}
            type='submit'
           
            sx={{ mt: 3, ml: 1 }}
          >
            {editId?"Update":"Next"}
          </Button>



          </div>
          {submitting && <ThreeDot color="#1b251b" size="medium" text="" textColor="#624d4d" /> }
         </form>
       </div>

  )
}

export default GuardianInfo
