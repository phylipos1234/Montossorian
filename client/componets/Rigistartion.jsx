'use client'
import React from 'react'
import Image from 'next/image';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Box from '@mui/material/Box';
import Stepper from '@mui/material/Stepper';
import Step from '@mui/material/Step';
import StepLabel from '@mui/material/StepLabel';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import PersonalInfo from './Registeration/PersonalInfo';
import { yupResolver } from '@hookform/resolvers/yup';
import { useForm, FormProvider, useFormContext, set } from "react-hook-form";
import * as yup from 'yup';
import GuardianInfo from './Registeration/GuardianInfo';
import axios from 'axios';
import RegisterationSuccess from './Registeration/RegisterationSuccess';
import LoadingScreen from './LoadingScreen';


const steps = ['Personal Information', 'Parent/Guardian Inormation', 'Complete'];

     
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
  email: yup
    .string()
    .email('Invalid email format'),
    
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
    .string(),
    
    
  grade: yup
    .number()
    .min(1, 'Grade must be at least 1')
    .max(12, 'Grade must be at most 12')
    .required('Grade is required'),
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
   
   
      currentCity: yup.string().required('Current City is required').default('Addis Ababa'),
      currentSubCity: yup.string().required('Current SubCity is required'),
      currentWoreda: yup.string().required('Current Woreda is required'),
    
    profilePicture: yup
                  .mixed(),
                  
                  
                 

    reportCard: yup
                .mixed(),
                
                
                

   transferCertificate: yup
                        .mixed()
                        
                        
                        
});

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
 
  perentPhone: yup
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


function Rigistartion() {

  const [activeStep, setActiveStep] = React.useState(0);
  const [skipped, setSkipped] = useState();
  const [personalInfo,setPersonalInfo] =useState(null)
  const [parentInfo,setParentInfo] =useState(null)
  const [user,setUser] =useState(null)
  const [isLoading, setIsLoading] = useState(false);

  


  const handleBack = () => {
    setActiveStep((prevActiveStep) => prevActiveStep - 1);
  };


  const handleReset = () => {
    setActiveStep(0);
  };


       const router= useRouter()
   


  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting, isValid:isFirstValid,  },
    trigger,
    setValue,
    reset,
    getValues,
    

  } = useForm({
    resolver: yupResolver(schema),
    mode: "all",
    delayError: 0,
  });

  const {
    register:parentRegister,
    handleSubmit:parentHandleSubmit,
    formState: { errors:parentErros, isSubmitting:parentIsSubmitting, isValid:isParentValid,  },
    trigger:parentTrigger,
    setValue:parentSetValue,
    reset:parentReset,
    getValues:parentGetValues,
    

  } = useForm({
    resolver: yupResolver(parentSchema),
    mode: "all",
    delayError: 0,
  });

  const registerUser = async (dataToSend) => {

    try {
      const formData = new FormData();

// for (let key in dataToSend) {
//   if (dataToSend.hasOwnProperty(key)) {
//     formData.append(key, dataToSend[key]);
//   }
// }
    setIsLoading(true);
    const response = await axios.post(`${process.env.NEXT_PUBLIC_API_URL}/students`, dataToSend);
    console.log("the response from the server: ",response)
    setUser(response.data.data)
    setIsLoading(false);
      
    } catch (error) {
      setIsLoading(false);
    }

  }


  const onNext= async() => {
   

   
  if(activeStep === 0){
    const personalData = getValues();
    setPersonalInfo(personalData)
    setActiveStep((prevActiveStep) => prevActiveStep + 1);
  }
  if(activeStep === 1){
    const parentData = parentGetValues();
    setParentInfo(parentData)
    const dataToSend = { ...personalInfo, ...parentData };
    await registerUser(dataToSend)
    setActiveStep((prevActiveStep) => prevActiveStep + 1);
  }
  

    
    // setSkipped(newSkipped);
  };


  
      
      
    const isDisabled = activeStep === 0 ? !isFirstValid : !isParentValid;

    if(isLoading){
      return <LoadingScreen />
    }

  return (
    <div className=" flex justify-center mt-20   w-full   overflow-hidden p-4">
    {/* <div className="relative p-4 h-[84vh] w-[40%] hidden sm:block">
   <Image
     src="/Images/two-students.jpg" // Ensure the path starts with a slash (/) if the image is in the public directory
     alt="Background"
     layout="fill"
     objectFit="cover"
     className="opacity-50 rounded-md"
   />
 </div> */}
<Box sx={{ width: '100%',}}>
     <div className='w-full flex justify-center' >
     <div className='w-1/2 ' >
      <Stepper activeStep={activeStep}>
        {steps.map((label, index) => {
          const stepProps = {};
          const labelProps={};
          
         
          return (
            <Step key={label} {...stepProps}>
              <StepLabel {...labelProps}>{label}</StepLabel>
            </Step>
          );
        })}
      </Stepper>
      </div>
     </div>
      {activeStep === steps.length ? (
        <React.Fragment>
          <Typography sx={{ mt: 2, mb: 1 }}>
            All steps completed - you&apos;re finished
          </Typography>
          <Box sx={{ display: 'flex', flexDirection: 'row', pt: 2 }}>
            <Box sx={{ flex: '1 1 auto' }} />
            <Button onClick={handleReset}>Reset</Button>
          </Box>
        </React.Fragment>
      ) : (
        <div className='w-full px-[5%]' >
         {/* The content */}
         <FormProvider {...{ register, setValue, errors, trigger,handleSubmit,getValues }}>

         {activeStep ===0 && <PersonalInfo/> } 
         </FormProvider>
         <FormProvider {...{ parentRegister, parentSetValue, parentErros, parentTrigger,parentHandleSubmit,parentGetValues }}>
         {activeStep ===1 && <GuardianInfo/> }
          </FormProvider>
          {activeStep ===2 && user  && <RegisterationSuccess user={user} /> }
         
          {activeStep<2 && <div className='flex w-full px-5'>
          <Button
            color="primary"
            variant="contained"
            onClick={handleBack}
            sx={{ mt: 3, ml: 1 }}
          >
            Back
          </Button>

          <Button
            
            color="primary"
            variant="contained"
            disabled={isDisabled}
            onClick={onNext}
            sx={{ mt: 3, ml: 1 }}
          >
            {activeStep === steps.length - 2 ? 'Finish' : 'Next'}
          </Button>

         


          </div>}
        </div>
      )}
    </Box>

 </div>

  )
}

export default Rigistartion
