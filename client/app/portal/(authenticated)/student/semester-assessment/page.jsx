'use client'
import React, { useState,useEffect, useRef } from 'react'
import axios from 'axios';
import {
  createColumnHelper,
} from '@tanstack/react-table'
import LoadingScreen from '@/components/LoadingScreen';
import { useReactToPrint } from 'react-to-print';
import { usePortal } from '@/context/PortalContext'
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/card"
import { Calendar, Printer, School, User } from 'lucide-react';
import { Button } from "@/components/ui/button"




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
  <div className="font-Poppins">
  {user.payment === 'not paid' ? (
    <Card className="w-full max-w-2xl mx-auto shadow-lg rounded-xl border-0 bg-gradient-to-br from-red-50 to-red-100">
      <div className="flex flex-col items-center justify-center p-8 text-center">
        <div className="mb-6 p-4 bg-white rounded-full shadow-inner">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-16 w-16 text-red-500"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={1.5}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
            />
          </svg>
        </div>
        
        <h2 className="text-3xl font-bold text-gray-800 mb-3">
          Access Restricted
        </h2>
        
        <p className="text-lg text-gray-600 mb-6 max-w-md">
          Your semester report is currently unavailable due to pending payment.
          Please contact the administration office to resolve this issue.
        </p>
        
        <Button className="bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white">
          <Mail className="mr-2 h-4 w-4" />
          Contact Administration
        </Button>
      </div>
    </Card>
  ) : (
    <div className="space-y-6">
      <Card className="border-0 shadow-sm">
        <CardHeader>
          <CardTitle className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-blue-800">
            Semester Report
          </CardTitle>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <User className="h-5 w-5 text-blue-500" />
                <span className="font-medium">Student Information</span>
              </div>
              <div className="space-y-1 pl-7">
                <p className="text-sm">
                  <span className="font-medium">Name:</span> {user.firstName} {user.middleName}
                </p>
                <p className="text-sm">
                  <span className="font-medium">Gender:</span> {user.gender}
                </p>
                <p className="text-sm">
                  <span className="font-medium">Age:</span> {user.age}
                </p>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <School className="h-5 w-5 text-blue-500" />
                <span className="font-medium">Academic Details</span>
              </div>
              <div className="space-y-1 pl-7">
                <p className="text-sm">
                  <span className="font-medium">Grade:</span> {user.grade}
                </p>
                <p className="text-sm">
                  <span className="font-medium">Section:</span> {user.section}
                </p>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <Calendar className="h-5 w-5 text-blue-500" />
                <span className="font-medium">Academic Period</span>
              </div>
              <div className="space-y-1 pl-7">
                <p className="text-sm">
                  <span className="font-medium">Year:</span> {settings.calendarYear}
                </p>
                <p className="text-sm">
                  <span className="font-medium">Semester:</span> {settings.semester}
                </p>
              </div>
            </div>
          </div>
        </CardHeader>

        <CardContent>
          <div className="rounded-lg border overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gradient-to-r from-blue-50 to-blue-100">
                  <tr>
                    <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Subject</th>
                    {assessmentCategories.map(category => (
                      <th key={category.name} className="px-4 py-3 text-center text-sm font-medium text-gray-700">
                        <div className="flex flex-col items-center">
                          <span>{category.name === 'Other' ? 'Additional' : category.name}</span>
                          <span className="text-xs text-blue-600">{category.percentage}%</span>
                        </div>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {gradeCourses.map(course => (
                    <tr key={course._id} className="hover:bg-gray-50">
                      <td className="px-4 py-3 whitespace-nowrap text-sm font-medium text-gray-900">
                        {course.name}
                      </td>
                      {assessmentCategories.map(category => (
                        <td key={`${course._id}-${category.name}`} className="px-4 py-3 whitespace-nowrap text-sm text-center text-gray-500">
                          {findScore(course._id, category.name) || '-'}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </CardContent>

        <CardFooter className="flex justify-end">
          <Button 
            onClick={reactToPrintFn}
            className="gap-2 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800"
          >
            <Printer className="h-4 w-4" />
            Print Report
          </Button>
        </CardFooter>
      </Card>
    </div>
  )}
</div>
  );
}

export default SemesterAssessment


