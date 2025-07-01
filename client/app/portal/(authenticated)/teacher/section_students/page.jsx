'use client'
import React, { useState,useEffect, useMemo, useRef } from 'react'
import axios from 'axios';
import '@/components/dashboard/print.css'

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
import PrntableRoster from '@/components/roster/PrntableRoster';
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
       const reactToPrintFn = useReactToPrint({
         contentRef: contentRef,
         pageStyle: `
           @page {
             size: A4;
             margin: 5mm 5mm;
           }
           @media print {
             body {
               -webkit-print-color-adjust: exact;
             }
             .page-break {
               page-break-after: always;
               margin-bottom: 0;
             }
             .printonly {
               display: block !important;
             }
             .no-print {
               display: none !important;
             }
           }
         `,
         documentTitle: ` Semester Report`,
       });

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
           console.log("Student data " ,students)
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


      {/* printable part*/}
        <div ref={contentRef} className=" printonly px-3">
        
        <div className="flex flex-col items-center justify-center py-3">
          <img 
            src="/logo.svg"
            alt="School Logo" 
            className="h-24 w-24"
          />
          <h1 className="text-2xl font-bold text-center">Montossorian School</h1>
          <h2 className="text-xl text-center ">Grade {gradeSelected.grade }  Students Roster </h2>
        </div>

           <div className="overflow-x-auto roster">
              <table className="min-w-full bg-white border border-gray-200 shadow-md rounded-lg overflow-hidden">
                <thead className="bg-gray-50 text-gray-700 uppercase tracking-wide">
                  <tr>
                    <th className="py-3 px-2 text-left">Name</th>
                    <th className="py-3 px-2 text-left">Age</th>
                    <th className="py-3 px-2 text-left">Sex</th>
                    <th className="py-3 px-2 text-left">Semester</th>
                    {gradeSelected && gradeSelected.courses.map((course,index) => (
                      <th key={index} className="py-3 px-2 text-left">{course.name.slice(0,3)}</th>
                    ))}
                    <th className="py-3 px-2 text-left">Tot</th>
                    <th className="py-3 px-2 text-left">Ave</th>
                    <th className="py-3 px-2 text-left">Con</th>
                    <th className="py-3 px-2 text-left">Rank</th>
                    {/* <th className="py-3 px-2 text-left">Action</th> */}
                  </tr>
                </thead>
                <tbody className="divide-y border divide-gray-200 ">
                 
                 {
                  students.map((student,indexF)=>(
                    <React.Fragment key={student._id}>
          
                    <tr className='border text-[10px] '>
                      <td rowSpan='4' className=" px-2 border">
                        {`${student.student.firstName} ${student.student.middleName} ${student.student.lastName}`}
                      </td>
                      <td rowSpan='4' className=" px-2 border">
                        {student.student.age}
                      </td>
                      <td rowSpan='4' className=" px-2 border">
                        {student.student.gender}
                      </td>
          
                    </tr>
          
                    <tr>
          
                        <td className="py-1.5 px-2 border">First</td>
          
                       
          {gradeSelected && gradeSelected.courses.map((course) => (
                  <td key={course.id} className="py-1.5 px-2 border text-left">{findCourseResult(course._id,student.assessments.firstAssessments)} </td>
                ))}
                       
          
          
                        <td className="py-1.5 px-2 border">{student.firstSemester.totalScore}</td>
                        <td className="py-1.5 px-2 border">{student.firstSemester.averageScore}</td>
                        <td className="py-1.5 px-2 border">{student.firstSemester.conduct}</td>
                       
                        
                        <td rowSpan='4'  className="py-1.5 px-2 border">{indexF+1}</td>
                       
                       
                      </tr>
          
          
                      <tr>
                        <td className="py-1.5 px-2 border">Second</td>
                        {gradeSelected && gradeSelected.courses.map((course) => (
                  <td key={course.id} className="py-1.5 px-2 border text-left">{findCourseResult(course._id,student.assessments.secondAssessments)} </td>
                ))}
          
          
                        
          <td className="py-1.5 px-2 border">{student.secondSemester.totalScore}</td>
                        <td className="py-1.5 px-2 border">{student.secondSemester.averageScore}</td>
                        <td className="py-1.5 px-2 border">{student.secondSemester.conduct}</td>
                          
                      </tr>
          
                      
          
                      <tr className='border' >
                        <td className="py-1.5 px-2 border">Average</td>
                        {gradeSelected && gradeSelected.courses.map((course) => (
                  <td key={course.id} className="py-1.5 px-2 border text-left">{findCourseResult(course._id,student.assessments.averageAssessments)} </td>
                ))}
          
          
                        
          <td className="py-1.5 px-2 border">{student?.average?.totalScore}</td>
                        <td className="py-1.5 px-2 border">{student?.average?.averageScore}</td>
                      </tr>
                     
                     
                     
                      </React.Fragment>
                  ))
                 }
                     
                   
                 
                 
                
            </tbody>
              </table>
            </div>

          </div>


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
            <button onClick={reactToPrintFn} className="flex gap-2 items-center mt-4 px-4 p-2 bg-blue-500 text-white rounded">
               <IoPrintOutline /> Print
             </button>
            </div>
   <PostRemark open={open} toggleModal={toggleModal} user={user} selectedStudent={selectedStudent} remark={remark} postStudentRemark={postStudentRemark} />
   <PromotionModal open={openPromotion} toggleModal={togglePromotionModal} user={user} selectedStudent={selectedStudent}  />
   </div>
    
  )
}

export default SectionStudents

