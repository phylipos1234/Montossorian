'use client'
import React, { useEffect } from 'react'
import Image from 'next/image';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { FormProvider, get, useForm, useFormContext } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import ProfilePic from '../dashboard/ProfilePic';
import FileUploader from '../dashboard/FileUploader';
import TextFieldCustom from './TextFieldCustom';
import SelectCustom from './SelectCustom';
import Button from '@mui/material/Button';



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
    motherFirstName: yup
    .string()
    .trim()
    .min(2, 'Mother first name must be at least 2 characters')
    .max(50, 'Mother first name must be at most 50 characters')
    .required('Mother first name is required'),
  motherMiddleName: yup
    .string()
    .trim()
    .min(2, 'Mother middle name must be at least 2 characters')
    .max(50, 'Mother middle name must be at most 50 characters')
    .required('Mother middle name is required'),
  motherLastName: yup
    .string()
    .trim()
    .min(2, 'Mother last name must be at least 2 characters')
    .max(50, 'Mother last name must be at most 50 characters')
    .required('Mother last name is required'),
 
  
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
 
 
    
 
  gender: yup
    .string()
    .oneOf(['Male', 'Female'], 'Invalid gender')
    .required('Gender is required'),
  nationality: yup
    .string()
    .required('Nationality is required')
    .default('Ethiopian'),
    
    
  country: yup.string().required('Birth Country is required').default('Ethiopia'),
  city: yup.string().required('Birth City is required').default('Addis Ababa'),
  subCity: yup.string().required('Birth SubCity is required'),
  woreda: yup.string().required('Birth Woreda is required'),
   

  hasDisability: yup.boolean().default(false),
  disability: yup.string()
  
  // disability: yup.string().when('hasDisability', {
  //   is: true,
  //   then: yup.string().required('Disability is required'),
  //   otherwise: yup.string(),
  // }),
    
    
 
                        
                        
});

const disabilityOptions =[
    'Visual impairment',
    'Hearing impairment',
    'Mobility needs',
    'Learning differences',
    'Other'
]
function PersonalInfo({setActiveStep,personalInfo,setPersonalInfo}) {
  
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

  const [hasDisability, setHasDisability] = useState(getValues('hasDisability') || false);
  const [disability,setDisability]=useState('')
  

    const router= useRouter()
   

     const genderOptions =[
      "Male",
      "Female",
     ]

   
     useEffect(()=>{
      if(personalInfo){
        reset(personalInfo)
      }
     },[])
      
   


        

     

      const handleChangeHasDisability = (e) => {
        const val = e.target.value === 'true'? true : false;
        
        setHasDisability(val);
        // setValue('hasDisability', val);
      };

      const handleChangeDisability = (e) => {
        const val = e.target.value;
        if(val === 'Other'){
          setValue('disability', '');
        }else{
          setValue('disability', val);
        }
        setDisability(val);
      }

  

     
      const onSubmit = (data) => {
        
        setPersonalInfo(data)
        setActiveStep(1)
          //   fetch(`${process.env.NEXT_PUBLIC_API_URL}/users/signup`, {
          //   method: 'POST',
          //   headers: {
          //     'Content-Type': 'application/json', 
              
          //   },
          //   body: JSON.stringify(data), 
          // })
          //   .then((response) => {
          //     if (!response.ok) {
          //       throw new Error('Network response was not ok');
          //     }
           
          //     console.log("succsefully registerd")
          //     router.push("/login")
               
          //   })
          //   .catch((error) => {
          //     console.error('Error:', error); 
          //   });
        };
       if(errors){
        console.log("the error is: ",errors)
       }
    

  return (
    <div  className="flex flex-col p-4 h-full  rounded-sm  ">
      
        <h1 className=' border-b font-Space text-2xl'>Personal info</h1>
 
       
        <form onSubmit={handleSubmit(onSubmit)} className=" space-y-4 ">
        <FormProvider {...form}>

        



        <div className='flex flex-1 flex-col sm:flex-row justify-between items-start gap-5 '>
       <TextFieldCustom name ='firstName' label='First Name' type='text' />
       <TextFieldCustom name ='middleName' label='Middle Name' type='text' />
       <TextFieldCustom name ='lastName' label='Last Name' type='text' />
         
        </div>

       
        <div className='flex flex-1 flex-col sm:flex-row justify-between items-start gap-5 '>
        <TextFieldCustom name ='birthDate' label='Date of Birth' type='date' />
        <SelectCustom name='gender' label='Gender' options={genderOptions} />
        <TextFieldCustom name='nationality' label='Nationality' type='text' />

        </div>


        


<div className='flex  flex-col sm:flex-row justify-between items-start gap-4 mt-3 '>
  <TextFieldCustom name='motherFirstName' label='Mother First Name' type='text' />
  <TextFieldCustom name='motherMiddleName' label='Mother Middle Name' type='text' />
  <TextFieldCustom name='motherLastName' label='Mother Last Name' type='text' />
          
        </div>


        


        
       

       

    {/* ###################################################################### */}
    
    <div className='border bg-[#f3f6f5] p-2 ' >
     <h1 className=' border-b font-Poppins text-lg text-[#56a9dd] ' >Address</h1>

<div className='flex flex-col sm:flex-row justify-between  gap-4 p-2  '>
    <TextFieldCustom name= 'country' label='Country' type='text' />
    <TextFieldCustom name= 'city' label='City/region' type='text' />
    <TextFieldCustom name= 'subCity' label='Sub City/Zone' type='text' />
    <TextFieldCustom name= 'woreda' label='Woreda' type='text' />
    </div>


     </div>

    


      {/* ###################################################################### */}
    
      

     <div className='flex  flex-col sm:flex-row  items-start gap-4 mt-3 '>
     <h1 className=" text-[14px] sm:text-[18px] font-Poppins mb-3 text-[#e56e32] border-b ">Any Health condition?</h1>
      <div className='flex items-center gap-4'>
      <input
        type='radio'
        value={false}
        name='hasDisability'
        checked={!hasDisability}
        onChange={handleChangeHasDisability}
      />
      <label htmlFor='no'>No</label>
      <input
        type='radio'
        value={true}
        name='hasDisability'
        checked={hasDisability}
        onChange={handleChangeHasDisability}
      />
      <label htmlFor='yes'>Yes</label>

      

    </div>

          
        </div>
      
        <div className='flex  flex-col sm:flex-row  items-start gap-4 mt-3 '>
          {(hasDisability )  && (
              <div className="flex-1  w-full" >
              <h1 className=" text-[14px] sm:text-[18px] font-Poppins mb-3 ">Disability</h1>
              <select {...register('disability')} 
                    onChange={handleChangeDisability}
                className=" p-[12px] w-full  placeholder:text-sm text-[18px] font-Mont border-[2px]  border-opacity-50  focus:outline-none rounded-lg bg-[#f8f8f6]">
                {
                  disabilityOptions.map((item,index)=>{
                    return <option value={item} key={index}>{item}</option>
                  }
                  )
                }
            
                </select>
                {errors.disability && <p className="text-red-500 text-sm">{errors.disability.message}</p>}
              </div>
          )
          }
          
          </div>
          <div>
          {(hasDisability && disability === 'Other') &&
             (
              <textarea  className=' h-44 border w-full p-3 font-Poppins' placeholder='Enter disability here...' {...register('disability')} />
            )
          }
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
         </FormProvider>

          <div className='flex justify-end w-full px-5'>
        

          <Button
            
            color="primary"
            variant="contained"
            type='submit'
           
           disabled={!isValid}
            sx={{ mt: 3, ml: 1 }}
          >
            Next
          </Button>

         


          </div>
         </form>
       </div>

  )
}

export default PersonalInfo
