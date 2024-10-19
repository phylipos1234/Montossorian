

'use client'
import React, { useEffect } from 'react'
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import {  Modal} from 'reactstrap';
import { Theme, useTheme } from '@mui/material/styles';
import OutlinedInput from '@mui/material/OutlinedInput';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import Select, { SelectChangeEvent } from '@mui/material/Select';
import swal from 'sweetalert2';
import CloseIcon from '@mui/icons-material/Close';

import 'bootstrap/dist/css/bootstrap.min.css';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';

import * as yup from 'yup';
import axios from 'axios';
import { teal } from '@mui/material/colors';

const ITEM_HEIGHT = 48;
const ITEM_PADDING_TOP = 8;
const MenuProps = {
  PaperProps: {
    style: {
      maxHeight: ITEM_HEIGHT * 4.5 + ITEM_PADDING_TOP,
      width: 250,
    },
  },
};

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
    age: yup
    .number()
    .min(18, 'You must be at least 18 years old')
    .max(100, 'You must be at most 100 years old')
    .required('Age is required'),
    
    
  phone: yup
    .string()
    .matches(/^[0-9]{10,15}$/, 'Phone number must be between 10 to 15 digits')
    .required('Phone number is required'),

  gender: yup
    .string()
    .oneOf(['Male', 'Female'], 'Invalid gender')
    .required('Gender is required'),
});




const sections = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L', 'M', 'N', 'O', 'P', 'Q', 'R', 'S', 'T'];
// const allSections = grades.map(grade => sections.map(section => `${grade}-${section}`)).flat();

// const allSections = grades.map(grade => sections.slice(0, grade.sections).map(section => `${grade.grade}-${section}`)).flat();


export default function AssignTeacher2({open,toggleModal,gradeOptions,selectedTeacher,getTeahcers}) {

  const theme = useTheme();
  const [selectedClasses, setSelectedClasses] = React.useState([]);
  const [selectedSection, setSelectedSection] = React.useState(null);
  const [selectedSubject, setSelectedSubject] = React.useState(null);
  const [selectedGrade, setSelectedGrade] = React.useState(null);
  const [subjectOptions, setSubjectOptions] = React.useState([]);
  const [sectionOptions, setSectionOptions] = React.useState([]);
 




 
  const handleGradeChange = (event) => {
    const {
      target: { value },
    } = event;
    setSelectedGrade(
     
       value
    );
  };

  const handleSectionChange = (event) => {
    const {
      target: { value },
    } = event;
    setSelectedSection(

      value
    );
  };
 


  const handleSubjectChange = (event) => {  
    const {
      target: { value },
    } = event;
    setSelectedSubject(

      value
    );
  };

  const handleClassesAdd = () => {
    setSelectedClasses([...selectedClasses,{grade:selectedGrade,section:selectedSection,subject:selectedSubject}]);

    setSelectedGrade(null);
    setSelectedSection(null);
    setSelectedSubject(null);
  }
  

  const handleClassesRemove = (index) => {
    setSelectedClasses(selectedClasses.filter((_, i) => i !== index));
  }


  const handleSubmit = async () => {
    const teacherData = {classes:selectedClasses,teacherId:selectedTeacher._id}
    console.log("And dawit d teacher data is: ",teacherData)
    try {
        toggleModal()
       
        swal.fire({
            title: 'Loading...',
            allowOutsideClick: false,
            allowEscapeKey: false,
            showConfirmButton:false,
            
            iconHtml: '<i class="fa fa-spinner fa-spin font-Poppins "></i>',
            
             
          
          
            });

            
            const response = await axios.post(`${process.env.NEXT_PUBLIC_API_URL}/users/assign-teacher`, teacherData,{
              withCredentials: true,
            });

            getTeahcers()
            swal.close()
            swal.fire("Success", "Teacher added successfuly.", "success");
        
    } catch (error) {
        console.log("the error is temu ",error)
        swal.fire("Cancelled","something went wrong", "error");
        
    }
  }


  

  useEffect(() =>{
    if(selectedGrade){
      const subjects = gradeOptions.find(grade => grade.grade === selectedGrade)?.courses;
      const teacherSubjectsIds = selectedTeacher.classes.map(cl => cl.subject._id);
      const otherSubjects = subjects.filter(sub=>!teacherSubjectsIds.includes(sub._id));
      const sectionsSize = gradeOptions.find(grade => grade.grade === selectedGrade)?.sections.length;
      const gradeSections = sectionsSize ? sections.slice(0, sectionsSize) : [];
      setSectionOptions(gradeSections);
      setSubjectOptions(otherSubjects);
    }
  
  },[selectedGrade]);

  

  
    const router= useRouter()
   

      


     



  return (
   
     
    <Modal centered size='lg' isOpen={open} toggleModal={toggleModal} className=" "  >

<div className="flex flex-col p-4 h-full text-2xl  font-Poppins ">
        <div className='flex justify-end items-center '>
            <CloseIcon className="w-10 h-10 hover:cursor-pointer" onClick={()=>toggleModal()} />
        </div>
        <h1 className=' border-b font-Space'>Assign class </h1>
 
        


        {/* fourth */}
        <div className=' '>
          <h1 className=" text-[14px] sm:text-[18px] font-Poppins mb-3 ">Classes</h1>
        <div className="flex-1  flex  flex-col sm:flex-row justify-between items-center gap-4 mt-3 w-full" >

          <FormControl sx={{ m: 1, width: 200 }}>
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
      <FormControl sx={{ m: 1, width: 200 }}>
        <InputLabel id="demo-multiple-name-label">Section</InputLabel>
        <Select
          labelId="demo-multiple-name-label"
          id="demo-multiple-name"
          
          value={selectedSection}
          onChange={handleSectionChange}
          input={<OutlinedInput label="Grade" />}
         
        >
          {sectionOptions.map((section) => (
            <MenuItem
              key={section}
              value={section}
             
            >
              {section}
            </MenuItem>
          ))}
        </Select>
      </FormControl>

      <FormControl sx={{ m: 1, width: 200 }}>
        <InputLabel id="demo-multiple-name-label">Subject</InputLabel>
        <Select
          labelId="demo-multiple-name-label"
          id="demo-multiple-name"
          
          value={selectedSubject}
          onChange={handleSubjectChange}
          input={<OutlinedInput label="Subject" />}
         
        >
          {subjectOptions.map((subject) => (
            <MenuItem
              key={subject._id}
              value={subject}
             
            >
              {subject.name}
            </MenuItem>
          ))}
        </Select>
      </FormControl>

          <button disabled={!selectedGrade || !selectedSection || !selectedSubject} onClick={handleClassesAdd}  className='bg-red-500 text-white p-2 rounded-md font-Poppins text-sm disabled:opacity-30 disabled:cursor-not-allowed' >+Add</button>
          </div>

        </div>
       {/* classes */}
        <div className="flex flex-col gap-2 mt-4">
          <h1 className=" text-[14px] sm:text-[18px] font-Poppins mb-3 ">Selected Classes</h1>
          <div className="flex flex-col gap-2">
            {selectedClasses.map((item, index) => (
              <div key={index} className="flex justify-between items-center border p-2 text-sm">
                <h1 className='text-[14px]' >{item.grade} - {item.section} - {item.subject.name}</h1>
                <button onClick={() => handleClassesRemove(index)} className="text-red-500">Remove</button>
              </div>
            ))}
          </div>
        </div>



       
        <div className="flex flex-row items-center justify-center gap-2 mt-5">
         
         <button onClick={handleSubmit} type='button'  className={' bg-blue-700 text-white px-3 min-w-40 rounded-lg py-2 flex items-center  justify-center text-lg  disabled:opacity-30 disabled:cursor-not-allowed'} >
               Create{" "}
              
             </button>
          
         </div>
        
       </div>

    </Modal>
    
  );
}
