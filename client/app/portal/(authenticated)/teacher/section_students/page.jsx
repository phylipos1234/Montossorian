'use client'
import React, { useState,useEffect, useMemo, useRef } from 'react'
import axios from 'axios';


import { IoPrintOutline } from "react-icons/io5";
import { useReactToPrint } from 'react-to-print';
import LoadingScreen from '@/components/LoadingScreen';
import { FormControl, InputLabel, MenuItem, Select } from '@mui/material';
import { usePortal } from '@/context/PortalContext'
import {  CardTitle } from "@/components/ui/card"
import PostRemark from '@/components/dashboard/Modals/PostRemark';
import PromotionModal from '@/components/dashboard/Modals/PromotionModal';
import { Users } from 'lucide-react';
import RosterTable from '@/components/roster/RosterTable';
import { useMediaQuery } from 'react-responsive';









const findCourseResult = (course,assessments)=>{
  const result = assessments.find(assessment=>assessment.course===course)
    if(result){
      return result.totalScore
    }
  return null
  
}



function SectionStudents() {

    const {
        user,
      
      } = usePortal()
    
    const [loading,setLoading]=useState(true);
    const [showerror,setShowerror]=useState(false);
    const [gradeSelected,setGradeSelected]=useState(null);
    const [sectionSelected,setSectionSelected]=useState(user?.homeroomFor?.section);
    const [gradeOptions,setGradeOptions]=useState([])
    const [sectionOptions,setSectionOptions]=useState([user?.homeroomFor?.section])
    const [open, setOpen] = React.useState(false);
    const [openPromotion, setOpenPromotion] = React.useState(false)
    const [selectedStudent, setSelectedStudent] = useState(null);
    const [remark,setRemark]=useState(null)

 

  


    const contentRef = useRef();
    const reactToPrintFn = useReactToPrint({ contentRef })

  const toggleModal = (student,semester) => {
    if(student){
      setSelectedStudent(student)
      console.log("the student in toggle is ",student)
      const conduct=student[semester].conduct
      const remark=student[semester].remark
      const absentDays=student[semester].absentDays

      setRemark({
        conduct,
        absentDays,
        remark
      })
      
    }else{
      setSelectedStudent(null)
      setRemark(null)
      
    }
    setOpen(!open);
  }

  const togglePromotionModal = (student) => {
    if(student){
      setSelectedStudent(student)
    }else{
      setSelectedStudent(null)
    }
    setOpenPromotion(!openPromotion);
  }



    const [students, setStudents] = React.useState([])
    const isMobile = useMediaQuery({ maxWidth: 640 })

  
    const getGradeOptions = async () => {
      try {
          setLoading(true);
        const response = await axios(`${process.env.NEXT_PUBLIC_API_URL}/courses/grades?year=2017`,{
          withCredentials:true
        });
        const grades = response.data.data;
        const foundGrade = grades.find(item=>item.grade===user.homeroomFor.grade)
     
        setGradeOptions([foundGrade]);
        setGradeSelected(foundGrade);
        setLoading(false);
      } catch (error) {
          setLoading(false);
          setShowerror(true);
      }
    };

    const getStudents = async ()=>{
        
      axios.get(`${process.env.NEXT_PUBLIC_API_URL}/students/sections/result`,
          {
          params:{
            grade:gradeSelected.grade,
            section:sectionSelected
          },
         
          withCredentials:true
      })
           
      .then((response) => {
          const students = response.data.data;
         

           setStudents(students);
           setLoading(false);
       })
      .catch((error) => {
           console.error('Error:', error);
           setShowerror(true);
           setLoading(false);
       });

  }

    const postStudentRemark = async (studentId,conduct,remark,absentDays) => {
      try {
          setLoading(true);
        const response = await axios.post(`${process.env.NEXT_PUBLIC_API_URL}/assessments/remark`,{
          studentId:studentId,
          conduct:conduct,
          remark:remark,
          absentDays:absentDays
          

        },{
          withCredentials:true
        });
      //  getStudents()
       setLoading(false);
      } catch (error) {
          setLoading(false);
          setShowerror(true);
      }
    };

    


  


   
    useEffect(() => {
      getGradeOptions()
   
    }, []);
    
    useEffect(() => {
       if(gradeSelected && sectionSelected){
      getStudents()
    }
     }, [gradeSelected,sectionSelected]);



    



  
 
     




const handleGradeChange =(e)=>{
  setGradeSelected(e.target.value)

}

const handleSectionChange =(e)=>{
  setSectionSelected(e.target.value)

}


   
    
    
   
   
  
    

   

if(loading){
  return <LoadingScreen/>
} 
if(showerror){
  return null
}
  return (
   
    
     
     
    <div className='p-4'>
    <div className="flex flex-col space-y-2">
           <div className="flex items-center gap-2">
             <Users className="h-6 w-6 text-blue-600" />
             <CardTitle className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-blue-800">
               Roster Management
             </CardTitle>
           </div>
           <p className="text-sm text-gray-500">
             Manage and view student academic performance
           </p>
         </div>
 
 
           <div className="flex flex-col gap-3 md:flex-row items-center justify-end w-full mt-4 ">
          
          <FormControl sx={{ m: 1, minWidth: 120 }}>
           <InputLabel id="grade-label">Grade</InputLabel>
           <Select
             labelId="grade-label"
             id="grade"
             value={gradeSelected}
           
             onChange={handleGradeChange}
             sx={{width:isMobile?'340px':'150px',height:'40px',borderRadius:'5px',border:'1px solid #E0E0E0',paddingLeft:'10px',fontStyle:'Poppins',color:'#595959'}}
           >
                   
                   
             
            {
                 gradeOptions.map((item,index)=>(
                   <MenuItem value={item} key={index}>{item.grade}</MenuItem>
                 ))
            }
           </Select>
           </FormControl>
   
           
   
           <FormControl sx={{ m: 1, minWidth: 120 }}>
           <InputLabel id="section-label">Section</InputLabel>
           <Select
             labelId="section-label"
             id="section"
             value={sectionSelected}
            
             onChange={handleSectionChange}
             sx={{width:isMobile?'340px':'150px',height:'40px',borderRadius:'5px',border:'1px solid #E0E0E0',paddingLeft:'10px',fontStyle:'Poppins',color:'#595959'}}
           >
                   
                   
             
            {
                 sectionOptions.map((item,index)=>(
                   <MenuItem value={item} key={index}>{item}</MenuItem>
                 ))
            }
           </Select>
           </FormControl>
   
          
   
                  
               </div>
       
         
   
   
      
       <RosterTable
   students={students}
   gradeSelected={gradeSelected}
   toggleModal={toggleModal}
   togglePromotionModal={togglePromotionModal}
   findCourseResult={findCourseResult}
 />
 
 
    <div   className='flex items-center justify-end w-full' >
            <button onClick={()=>{}} className="flex gap-2 items-center mt-4 px-4 p-2 bg-blue-500 text-white rounded">
               <IoPrintOutline /> Print
             </button>
            </div>
   <PostRemark open={open} toggleModal={toggleModal} user={user} selectedStudent={selectedStudent} remark={remark} postStudentRemark={postStudentRemark} />
   <PromotionModal open={openPromotion} toggleModal={togglePromotionModal} user={user} selectedStudent={selectedStudent}  />
   </div>
    
  )
}

export default SectionStudents

