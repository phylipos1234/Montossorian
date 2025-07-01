'use client'
import React, { useState,useEffect, useMemo } from 'react'
import '@/components/dashboard/print.css'
import { usePortal } from '@/context/PortalContext'










const findCourseResult = (course,assessments)=>{
  const result = assessments.find(assessment=>assessment.course===course)
    if(result){
      return result.totalScore
    }
  return null
  
}



function PrntableRoster({students,gradeSelected}) {

    const {
        user,
      
      } = usePortal()
    
 
  return (
  
     
    <div className='p-4'>
  
         
      
       
  
  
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
          <th className="py-3 px-2 text-left">Action</th>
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
              <td   className="py-1.5 px-2 border">
                {/* <button onClick={()=>toggleModal(student,'firstSemester')} className='  bg-cyan-500 w-32 font-Montserrat py-1 px-2 text-white rounded-[10px] shadow-sm' > Remark <span className=' text-[#66FF66]' >(1st)</span> </button> */}
              </td>
             
            </tr>


            <tr>
              <td className="py-1.5 px-2 border">Second</td>
              {gradeSelected && gradeSelected.courses.map((course) => (
        <td key={course.id} className="py-1.5 px-2 border text-left">{findCourseResult(course._id,student.assessments.secondAssessments)} </td>
      ))}


              
<td className="py-1.5 px-2 border">{student.secondSemester.totalScore}</td>
              <td className="py-1.5 px-2 border">{student.secondSemester.averageScore}</td>
              <td className="py-1.5 px-2 border">{student.secondSemester.conduct}</td>
                <td   className="py-1.5 px-2 border">
                {/* <button onClick={()=>toggleModal(student,'secondSemester')} className='  bg-cyan-500 w-32 font-Montserrat py-1 px-2 text-white rounded-[10px] shadow-sm' > Remark <span className=' text-[#FF6666]' >(2nd)</span> </button> */}
              </td>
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
    
  )
}

export default PrntableRoster