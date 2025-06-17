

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
import Select  from '@mui/material/Select';
import swal from 'sweetalert2';
import CloseIcon from '@mui/icons-material/Close';

import 'bootstrap/dist/css/bootstrap.min.css';


import axios from 'axios';
import TeacherClasses from './TeacherClasses';




const sections = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J'];
const classessData =[
  
]


export default function AssignClasses({open,toggleModal,gradeOptions,selectedTeacher,getTeahcers}) {

  
  const [selectedClasses, setSelectedClasses] = React.useState([]);
  const [selectedSection, setSelectedSection] = React.useState(null);
  const [selectedSubject, setSelectedSubject] = React.useState(null);
  const [selectedGrade, setSelectedGrade] = React.useState(null);
  const [subjectOptions, setSubjectOptions] = React.useState([]);
 




 
  const handleGradeChange = (event) => {
    const {
      target: { value },
    } = event;
    setSelectedGrade(value);
  };

  const handleSectionChange = (event) => {
    const {
      target: { value },
    } = event;
    setSelectedSection(value);
  };
 


  const handleSubjectChange = (event) => {  
    const {
      target: { value },
    } = event;
    setSelectedSubject(value);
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
      setSubjectOptions(otherSubjects);
    }
  
  },[selectedGrade]);

  

  
   

      


     



  return (
   
     
    <Modal centered size='lg' isOpen={open} toggleModal={toggleModal} className=" "  >

<div className="flex flex-col p-4 h-full text-2xl  font-Poppins ">
        <div className='flex justify-end items-center '>
            <CloseIcon className="w-10 h-10 hover:cursor-pointer" onClick={()=>toggleModal()} />
        </div>

        <TeacherClasses classes={selectedTeacher?.classes || classessData} selectedTeacher={selectedTeacher} toggleModal={toggleModal} getTeahcers={getTeahcers} />


        <h1 className=' border-b font-Space'>Assign class </h1>
 
        


        {/* fourth */}
        <div className=' '>
          <h1 className=" text-[14px] sm:text-[18px] font-Poppins mb-3 ">Classes</h1>
        <div className="flex-1  flex  flex-col sm:flex-row justify-between items-center gap-4 mt-3 w-full" >

          <FormControl sx={{ m: 1, width: 200 }}>
        <InputLabel id="grade">Grade</InputLabel>
        <Select
          labelId="grade"
          id="id-grade"
          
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
        <InputLabel id="section">Section</InputLabel>
        <Select
          labelId="section"
          id="section-id"
          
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

      <FormControl sx={{ m: 1, width: 200 }}>
        <InputLabel id="subject">Subject</InputLabel>
        <Select
          labelId="subject"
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

          <button disabled={!selectedGrade || !selectedSection || !selectedSubject} onClick={handleClassesAdd}  className='bg-[#008080] text-white p-2 rounded-[10px] font-Poppins text-sm disabled:opacity-30 disabled:cursor-not-allowed' >+Add</button>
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
         
         <button disabled={selectedClasses.length==0} onClick={handleSubmit} type='button'  className={' bg-blue-700 text-white px-3 min-w-40 rounded-lg py-2 flex items-center  justify-center text-lg  disabled:opacity-30 disabled:cursor-not-allowed'} >
               Add{" "}
              
             </button>
          
         </div>
        
       </div>

    </Modal>
    
  );
}
