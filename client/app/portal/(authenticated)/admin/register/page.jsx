'use client'
import React, { useEffect } from 'react'
import { useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Box from '@mui/material/Box';
import Stepper from '@mui/material/Stepper';
import Step from '@mui/material/Step';
import StepLabel from '@mui/material/StepLabel';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import PersonalInfo from '@/components/Registeration/PersonalInfo';
import GuardianInfo from '@/components/Registeration/GuardianInfo';
import LoadingScreen from '@/components/LoadingScreen';
import GradeAndSection from '@/components/Registeration/GradeAndSection';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { Card, CardContent } from "@/components/ui/card"
import { ArrowLeft } from 'lucide-react'
import axios from 'axios';


const steps = ['Personal Information', 'Parent/Guardian Inormation', 'Grade and Section'];

function RegistrationPage({user}) {

  const [activeStep, setActiveStep] = React.useState(0);
  const [personalInfo,setPersonalInfo] =useState(null)
  const [parentInfo,setParentInfo] =useState(null)
  const [gradeInfo,setGradeInfo] =useState(null)
  const [isLoading, setIsLoading] = useState(false);
 


  const searchParams = useSearchParams();
  const editId = searchParams.get('edit'); 

  const handleReset = () => {
    setActiveStep(0);
  };


  const getStudentData = async (id) => {
    setIsLoading(true);
    try {
      const url=`${process.env.NEXT_PUBLIC_API_URL}/students/${id}`

      const response = await axios.get(url,{
        withCredentials: true
      });
      const studentData = response.data;
      console.log("the student data ",studentData)
      setPersonalInfo({...studentData,...studentData.address});
      setParentInfo(studentData.parentInfo);
      // setGradeInfo(studentData.gradeInfo);
      setIsLoading(false);
    } catch (error) {
      console.error('Error fetching student data:', error);
      setIsLoading(false);
      // toast.error('Failed to fetch student data');
    }
  };
  useEffect(() =>{
    // if(editId){
      getStudentData(editId)
    // }else{
    //   setPersonalInfo({})
    //   setParentInfo({})
    //   setGradeInfo({})
    // }
  },[editId])

    const router= useRouter()
   



    if(isLoading){
      return <LoadingScreen />
    }

  return (
    <div className=" flex justify-center py-6   w-full   overflow-hidden px-1 md:px-4">
      <ToastContainer />
      
<Box sx={{ width: '100%',}}>
<Card className="shadow-sm rounded-xl border border-gray-200 mb-3 mx-4">
              <CardContent className="p-1">
                <div className="flex items-center gap-4 mb-2">
                <button 
            onClick={() => router.push('/portal/admin/students')} 
            className=""
            aria-label="Go back"
          >
            <ArrowLeft className="h-8 w-8" />
          </button>
         
                  
                 
                </div>
              </CardContent>
            </Card>
     <div className='w-full flex justify-center' >
     <div className='w-full md:w-1/2 ' >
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
        <div className='w-full px-2 md:px-[5%]' >
         {/* The content */}
        

         {activeStep ===0 && <PersonalInfo  setActiveStep={setActiveStep} personalInfo={personalInfo} setPersonalInfo={setPersonalInfo} /> } 
      
        
         {activeStep ===1 && <GuardianInfo setActiveStep={setActiveStep} personalInfo={personalInfo} parentInfo={parentInfo} setParentInfo={setParentInfo} /> }

         {activeStep ===2 && <GradeAndSection 
         student={{...personalInfo,...parentInfo}}
         setParentInfo={setParentInfo}
         setPersonalInfo={setPersonalInfo}
         setActiveStep={setActiveStep} 
         gradeInfo={gradeInfo} 
         setGradeInfo={setGradeInfo} /> }
        
         
         
        </div>
      )}
    </Box>

 </div>

  )
}

export default RegistrationPage
