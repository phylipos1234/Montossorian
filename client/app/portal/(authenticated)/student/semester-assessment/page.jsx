'use client'
import React, { useState,useEffect, useRef } from 'react'
import axios from 'axios';
import {
  createColumnHelper,
} from '@tanstack/react-table'
import LoadingScreen from '@/components/LoadingScreen';
import { useReactToPrint } from 'react-to-print';
import { IoPrintOutline } from "react-icons/io5";
import { usePortal } from '@/context/PortalContext'




const columnHelper = createColumnHelper()

function SemesterAssessment() {
  const {
              user,
              settings
            
            } = usePortal()
   
    const [loading,setLoading]=useState(false);
    const [showerror,setShowerror]=useState(false);
   
    
    const [gradeSelected,setGradeSelected]=useState(1);
    

    const [assessmentCategories, setAssessmentCategories] = useState([])
    const [gradeCourses,setGradeCourses]=useState([])
    const [assessments,setAssessments]=useState([])

    





    const contentRef = useRef();
    const reactToPrintFn = useReactToPrint({ contentRef })







 
   
      

   const getStudentResult = async ()=>{
    try {
        setLoading(true);
     const response= await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/students/${user.enrollmentId}/semsesterAssessment`,{
        withCredentials:true
    })
       const data = response.data.data
       const assessmentsData=data?data.assessments:[]
        setAssessments(assessmentsData)
       setLoading(false);

    } catch (error) {
        setLoading(false);
        setShowerror(true);
    }
   }

   const getGradeCourses = async ()=>{
    try {
        setLoading(true);
        const response= await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/courses/grade/${user.grade}`,{
            withCredentials:true
        })
        const data = response.data.data || []
       
        setGradeCourses(data)
        setLoading(false);
    } catch (error) {
        setLoading(false);
        setShowerror(true);
    }
    }





    const getAssessmentStructure = async ()=>{
        try {
            setLoading(true);
         const response= await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/assessments/structure/${user.grade}`,{
                withCredentials:true
            })
           const data = response.data
           const finalExam =data.categories.find(cat=>cat.name==="Final Exam")
           const otherCategories=data.categories.filter(cat=>cat.name!=="Final Exam")
           const otherPercentage=otherCategories.reduce((acc,cat)=>acc+cat.percentage,0)
           const otherCategory ={
              name:"Other",
              percentage:otherPercentage
           }
           const totalCategory={
              name:"Total",
              percentage:100
           }
            setAssessmentCategories([...otherCategories,otherCategory,finalExam,totalCategory]);
            setLoading(false);
    
        } catch (error) {
            setLoading(false);
            setShowerror(true);
        }
      }
    

     useEffect(() => {
        getStudentResult()
        },[])

    useEffect(() => {
        if(gradeSelected){
            getGradeCourses()
            getAssessmentStructure()
        }
    }
    ,[gradeSelected])






const findScore=(course,category)=>{

    const foundCourse=assessments.find(item=>item.course===course)
    if(!foundCourse){
        return ''
    }
   const  foundCategoryScores=foundCourse.categoryScores
    
    const scoredCategory=foundCategoryScores.find(item=>item.name===category)
    if(scoredCategory){
        return scoredCategory.score
    }
    return ''
}
   

    

   
    
     






   
    
    
   
   
  
  

   

if(loading){
  return <LoadingScreen/>
} 
if(showerror){
  return null
}


return (
    <div>
      {user.payment==='not paid' && <div className='p-5' >
      <h1 className="text-3xl font-semibold font-Roboto text-red-600" >Access Not Allowed!</h1>
      <h1 className="text-xl font-semibold font-Roboto text-red-600" >You are not allowed to see the semester report. please contact adminstrators.</h1>
    </div>}
      {user.payment==='paid' && <div>
    <div className='p-4' ref={contentRef  } >
      <div className="w-full md:px-6 font-Montserrat "  >
        <h1 className="text-3xl font-semibold font-Roboto">Semester Report</h1>
        <div className='flex justify-around items-start shadow-sm p-2 gap-3' >
       
       

       <div className='flex-1' >
         <h2 className=' text-xl'>Name: <span  className='text-green-500' > {user.firstName} {user.middleName} </span></h2>
         
         <h2 className=' text-xl'>Sex: <span  className='text-green-500' > {user.gender}  </span></h2>
         
         <h2 className=' text-xl' >Age: <span className='text-green-500' > {user.age} </span></h2>


       </div>

       <div className='flex-1' >
         <h2 className=' text-xl' >Grade: <span className='text-green-500' > {user.grade} </span></h2>
         <h2 className=' text-xl' >Section: <span className='text-green-500' > {user.section} </span>
         </h2>



       </div>

       <div className='flex-1' >
       <h2 className=' text-xl'>Calendar Year: <span  className='text-green-500' > {settings.calendarYear} </span></h2>
         <h2 className=' text-xl' >Semester: <span className='text-green-500' > {settings.semester} </span>
         </h2>



       </div>

       


       <div className=' flex-1' >
         

       </div>


      </div>
      </div>
      <div className='overflow-x-auto' >
            <table>
                <thead>
                    <tr className=' bg-[#f2f2f2]'>
                        <th className='border px-2' >Subect Name</th>
                      {  ...assessmentCategories.map(category => (
       
        <th className='border px-2  '>
          <h6>{category.name==='Other'?null:category.name}</h6>
          <h6 className="text-xs text-gray-500">{category.percentage}%</h6>
        </th>
                      )
                    )}       
                    </tr>
                </thead>
                <tbody>
                { gradeCourses.map(course=>(
                        <tr key={course._id} className='border py-2'>
                            <td className='border p-2'>{course.name}</td>
                            {assessmentCategories.map(category=>(
                               
                                <td className='border px-2'>{findScore(course._id,category.name)} </td>
                            ))}
                        </tr>
                    ))}
                </tbody>
            </table>
      
       </div>
       
    </div>
    <div className='flex items-center justify-end w-full' >
         <button onClick={reactToPrintFn} className="flex gap-2 items-center mt-4 px-4 p-2 bg-blue-500 text-white rounded">
            <IoPrintOutline/> Print
          </button>
         </div>
    </div>}
    </div>
  );
}

export default SemesterAssessment


