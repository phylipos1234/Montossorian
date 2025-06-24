

'use client'
import React, { useEffect } from 'react'
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import {  Modal} from 'reactstrap';
import OutlinedInput from '@mui/material/OutlinedInput';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import Select, { SelectChangeEvent } from '@mui/material/Select';
import swal from 'sweetalert2';
import CloseIcon from '@mui/icons-material/Close';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';

import 'bootstrap/dist/css/bootstrap.min.css';

import Button from '@mui/material/Button';
import axios from 'axios';
import { set, useForm } from 'react-hook-form';



const schema = yup.object().shape({
    grade: yup
      .string()
      .trim()
      .required('Grade name is required'),
    section: yup
      .string()
      .trim()
      .required('Section name is required'),
    
  });

     





const sections = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J'];



export default function AssignHomeRoomSection({open,toggleModal,gradeOptions,selectedTeacher,getTeahcers}) {

  
  const [selectedClasses, setSelectedClasses] = React.useState([]);
  const [selectedSection, setSelectedSection] = React.useState(null);
  const [selectedSubject, setSelectedSubject] = React.useState(null);
  const [selectedGrade, setSelectedGrade] = React.useState(null);
  const [hasChanged, setHasChanged] = React.useState(false);

const {register,handleSubmit,setValue,reset,trigger,watch, formState:{errors,isLoading,isValid}}=useForm({
    resolver: yupResolver(schema),
    mode: "onChnage",
    delayError: 0,
  });

  console.log("the grade options are ",gradeOptions)


  useEffect(() => {
    if(selectedTeacher && selectedTeacher.isHomeRoom && selectedTeacher.homeroomFor){
      // reset(selectedTeacher.homeroomFor)
      setSelectedGrade(selectedTeacher.homeroomFor.grade)
      setSelectedSection(selectedTeacher.homeroomFor.section)
    }
  },[selectedTeacher])

  const watchGrade = watch('grade',selectedTeacher?.homeroomFor?.grade);
  const watchSection = watch('section',selectedTeacher?.homeroomFor?.section);

  useEffect(() => {
    if (watchGrade || watchSection) {
      setHasChanged(true);
    }
  }, [watchGrade,watchSection]);

 
  const handleGradeChange = (event) => {
    const {
      target: { value },
    } = event;

   setSelectedGrade(value);
    setValue('grade', value);
    trigger('grade')

  };

  const handleSectionChange = (event) => {
    const {
      target: { value },
    } = event;
    setSelectedSection(value);
    setValue('section', value);
    trigger('section')
  };
 


  



 


  const onSubmit = async () => {
    const sectionData = {
        isHomeRoom:true,
        sectionData:{ grade:selectedGrade,
          section:selectedSection,
          },
        teacherId:selectedTeacher._id
      } 
    try {
        toggleModal()
       
        swal.fire({
            title: 'Loading...',
            allowOutsideClick: false,
            allowEscapeKey: false,
            showConfirmButton:false,
            
            iconHtml: '<i class="fa fa-spinner fa-spin font-Poppins "></i>',
            
            });
           await axios.put(`${process.env.NEXT_PUBLIC_API_URL}/users/assign-homeroom-section`, sectionData,{
              withCredentials: true,
            });

            reset()
            setHasChanged(false)
            setSelectedGrade(null)
            setSelectedSection(null)
            getTeahcers()
            swal.close()
            swal.fire("Success", "Teacher added successfuly.", "success");
        
    } catch (error) {
        swal.fire("Cancelled","something went wrong", "error");
        
    }
  }

  const handleRemoveSection = async () => {
    const sectionData = {
      isHomeRoom:false,
      sectionData:null,
      teacherId:selectedTeacher._id
    } 
  try {
      toggleModal()
     
      swal.fire({
          title: 'Loading...',
          allowOutsideClick: false,
          allowEscapeKey: false,
          showConfirmButton:false,
          
          iconHtml: '<i class="fa fa-spinner fa-spin font-Poppins "></i>',
          
          });
         await axios.put(`${process.env.NEXT_PUBLIC_API_URL}/users/assign-homeroom-section`, sectionData,{
            withCredentials: true,
          });

          reset()
            setHasChanged(false)
            setSelectedGrade(null)
            setSelectedSection(null)

          getTeahcers(null,'assign')
          swal.close()
          swal.fire("Success", "Teacher added successfuly.", "success");
      
  } catch (error) {
      swal.fire("Cancelled","something went wrong", "error");
      
  }
  
  }




  

  
    const router= useRouter()
   

      


     



  return (
   
     
    <Modal centered size='lg' isOpen={open} toggleModal={toggleModal} className=" "  >

<div className="flex flex-col p-4 h-full text-2xl  font-Poppins ">
        <div className='flex justify-end items-center '>
            <CloseIcon className="w-10 h-10 hover:cursor-pointer" onClick={()=>{
              setSelectedGrade(null)
              setSelectedSection(null)
              setHasChanged(false)
              toggleModal()}} />
        </div>
        <h1 className=' border-b font-Space'>Homeroom section </h1>
 
        


        <form onSubmit={handleSubmit(onSubmit)} >
      
        <div className=' '>
          <h1 className=" text-[14px] sm:text-[18px] font-Poppins mb-3 ">Sections</h1>
        <div className="flex-1  flex  flex-col sm:flex-row justify-between items-center gap-4 mt-3 w-full" >
          <FormControl sx={{ m: 1, width: "100%" }}>
        <InputLabel id="demo-multiple-name-label">Grade</InputLabel>
        <Select
          labelId="demo-multiple-name-label"
          id="demo-multiple-name"
          
          value={selectedGrade}
          onChange={handleGradeChange}
          input={<OutlinedInput label="Grade" />}
         
        >
          {gradeOptions.map((grade) => (
            <MenuItem
              key={grade.grade}
              value={grade.grade}
             
            >
              {grade.grade}
            </MenuItem>
          ))}
        </Select>
      </FormControl>

      <FormControl sx={{ m: 1,width: "100%" }}>
        <InputLabel id="demo-multiple-name-label">Section</InputLabel>
        <Select
          labelId="demo-multiple-name-label"
          id="demo-multiple-name"
          
          value={selectedSection}
          onChange={handleSectionChange}
          input={<OutlinedInput label="Grade" />}
         
        >
          {sections.map((section) => (
            <MenuItem
              key={section}
              value={section}
             
            >
              {section}
            </MenuItem>
          ))}
        </Select>
      </FormControl>

      


          </div>

        </div>
     
        <div className="flex flex-row items-center justify-center gap-2 mt-5">

        <Button
               
               color="primary"
               variant="contained"
               type='button'
                onClick={()=>{handleRemoveSection()}}
               
              
              disabled={!(selectedTeacher?.homeroomFor)}
               sx={{  ml: 1,width:'30%',backgroundColor:'#ee2737' }}
             >
              Remove
             </Button>
         
         <Button
               
               color="primary"
               variant="contained"
               type='submit'
              
              disabled={!isValid || !hasChanged}
               sx={{  ml: 1,width:'30%' }}
             >
               {selectedTeacher?.homeroomFor?'Update':'Assign'}
             </Button>
             
            </div>

      </form>

       
        
        
       </div>

    </Modal>
    
  );
}
