'use client'
import React, { useEffect, useRef, useState } from 'react'
import LoadingScreen from '@/components/LoadingScreen';
import axios from 'axios';
import { IoPrintOutline } from "react-icons/io5";
import { useReactToPrint } from 'react-to-print';
import '@/components/dashboard/print.css'
import { usePortal } from '@/context/PortalContext'
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Printer, User, School, Calendar, Award, ClipboardList, AlertTriangle } from "lucide-react"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

import ResultTable from '@/components/grade_report/ResultTable'
import HomeRoomRemarks from '@/components/grade_report/HomeRoomRemarks'







const findCourseResult = (course,assessments)=>{
  const result = assessments?.find(assessment=>assessment.course===course)
    if(result){
      return result.totalScore
    }
  return null
  
}

const findSemesterResult = (semester,remarks,type)=>{
  if(remarks.length===0){
    return null
  }
  const remark=remarks[0]
  if(semester==='First'){
    const firstResult =remark.firstSemester
    if(firstResult){
      return firstResult[type]
    }else{
      return null
    }
  }else if(semester ==='Second'){
    const secondResult= remark.secondSemester
    if(secondResult){
      return secondResult[type]
    }else{
      return null
    }

  }else{
    const averageReslt= remark.average
    if(averageReslt){
      return averageReslt[type]
    }else{
      return null
    } 
  }
  
 
  
}




const GradeReport = () => {
 const {
               user,
               settings
             
             } = usePortal()
  
  const [loading,setLoading]=useState(true);
  const [showerror,setShowerror]=useState(false);
  const [student,setStudent]=useState(null);
  const [courses,setCourses]=useState([]);
  const [year,setYear]=useState(settings.calendarYear);
  const [rank,setRank]=useState(null);


  const contentRef = useRef();
  const reactToPrintFn = useReactToPrint({ contentRef })
 
  const handlePrint = () => {
    window.print();
  };
 

  const getCourses = async () => {
    try {
        setLoading(true);
      const response = await axios(`${process.env.NEXT_PUBLIC_API_URL}/courses/grade/${user.grade}`,{
        
       
        withCredentials:true
    });

   const responseData = response.data.data
     
      setCourses(responseData)
    

     
      setLoading(false);
    } catch (error) {
        setLoading(false);
        setShowerror(true);
    }
  };

  const getStudentRank = async () => {
    try {
        setLoading(true);
      const response = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/students/${user._id}/rank?year=${year}`,{
        
       
        withCredentials:true
    });
      
      console.log("filteredGrade stdent rank: ",response.data.data) 
      setRank(response.data.data)

     
      setLoading(false);
    } catch (error) {
        setLoading(false);
        setShowerror(true);
    }
  };




  const getStudentResult = async ()=>{
        setLoading(true);
    axios.get(`${process.env.NEXT_PUBLIC_API_URL}/students/result/${user._id}`,
          {
        
       
        withCredentials:true
    })
         
    .then((response) => {
        const student = response.data.data
       
        setStudent(student);
         setLoading(false);
     })
    .catch((error) => {
         console.error('Error:', error); 
         setShowerror(true);
         setLoading(false);
     });

}


const handleYearChange =(e)=>{
  setYear(e.target.value)

}





useEffect(()=>{
  getCourses()
  
  
},[])

useEffect(()=>{
  getStudentResult()
  getStudentRank()
},[year])


    
   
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
              <AlertTriangle className="h-16 w-16 text-red-500" />
            </div>
            
            <h2 className="text-3xl font-bold text-gray-800 mb-3">
              Access Restricted
            </h2>
            
            <p className="text-lg text-gray-600 mb-6 max-w-md">
              Your grade report is currently unavailable due to pending payment.
              Please contact the administration office to resolve this issue.
            </p>
            
            <Button className="bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white">
              Contact Administration
            </Button>
          </div>
        </Card>
      ) : (
        <div className="space-y-6">
          <Card className="border-0 shadow-sm">
            <CardHeader>
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div>
                  <CardTitle className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-blue-800">
                    Grade Report
                  </CardTitle>
                  <p className="text-sm text-gray-500 mt-1">
                    Academic performance overview
                  </p>
                </div>
                
                {rank && (
                  <div className="w-full md:w-auto">
                    <Select value={year} onValueChange={handleYearChange}>
                      <SelectTrigger className="w-[180px]">
                        <SelectValue placeholder="Select year" />
                      </SelectTrigger>
                      <SelectContent>
                        {rank.enrollmentYears.map((item, index) => (
                          <SelectItem key={index} value={item}>
                            {item}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6">
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-blue-600">
                    <User className="h-5 w-5" />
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
                  <div className="flex items-center gap-2 text-blue-600">
                    <School className="h-5 w-5" />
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
                  <div className="flex items-center gap-2 text-blue-600">
                    <Calendar className="h-5 w-5" />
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

            <CardContent className="space-y-6">
              <div className="rounded-lg border overflow-hidden">
                <ResultTable findCourseResult={findCourseResult} courses={courses} student={student} rank={rank} />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <HomeRoomRemarks remarks={{
                  firstSemester: student?.firstSemester?.remark,
                  secondSemester: student?.secondSemester?.remark
                }} />
              </div>
            </CardContent>

            <CardFooter className="flex justify-end">
              <Button 
                onClick={reactToPrintFn}
                className="gap-2 bg-gradient-to-r text-white d from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800"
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

export default GradeReport