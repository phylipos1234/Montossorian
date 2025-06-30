import React, { useEffect, useRef, useState } from 'react'
import LoadingScreen from '@/components/LoadingScreen';
import axios from 'axios';
import { useReactToPrint } from 'react-to-print';
import '@/components/dashboard/print.css'
import { usePortal } from '@/context/PortalContext'
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Printer, User, School, Calendar } from "lucide-react"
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

const StudentGradeReport = ({user}) => {
    const {
        settings
      
      } = usePortal()


const [loading,setLoading]=useState(true);
const [showerror,setShowerror]=useState(false);
const [student,setStudent]=useState(null);
const [courses,setCourses]=useState([]);
const [year,setYear]=useState(settings?.calendarYear);
const [rank,setRank]=useState(null);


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
  documentTitle: ` Grade Report`,
});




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
    <div ref={contentRef} className="space-y-2">
    <Card className="border-0 shadow-sm p-0">
      {/* Print-only school header (first page) */}
      <div className="printonly hidden">
        <div className="flex flex-col items-center justify-center py-8">
          <img 
            src="/logo.svg"
            alt="School Logo" 
            className="h-24 w-24 mb-4"
          />
          <h1 className="text-2xl font-bold text-center">Montossorian School</h1>
          <h2 className="text-xl text-center mt-2">Official Grade Report</h2>
        </div>
      </div>

      {/* Screen view header */}
      <CardHeader>
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <CardTitle className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-blue-800 no-print">
              Grade Report
            </CardTitle>
            <p className="text-sm text-gray-500 mt-1 no-print">
              Academic performance overview
            </p>
          </div>
          
          {rank && (
            <div className="no-print w-full md:w-auto">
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

        <div className=" no-print grid grid-cols-1 md:grid-cols-3 gap-6 pt-6">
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
                   
                  </div>
                </div>


                </div>

                {/* print student information */}
                <div className="  printonly row hidden ">
                <div className="">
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

                <div className="">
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

                <div className="">
                  <div className="flex items-center gap-2 text-blue-600">
                    <Calendar className="h-5 w-5" />
                    <span className="font-medium">Academic Period</span>
                  </div>
                  <div className="space-y-1 pl-7">
                    <p className="text-sm">
                      <span className="font-medium">Year:</span> {settings.calendarYear}
                    </p>
                   
                  </div>
                </div>


                </div>
      </CardHeader>

      {/* Report table (second page in print) */}
      <CardContent className="space-y-6">
        <div className="rounded-lg border overflow-hidden">
          <ResultTable findCourseResult={findCourseResult} courses={courses} student={student} rank={rank} />
        </div>
        <div className=" printonly break-after-page"></div> 

        {/* Teacher remarks (third page in print) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <HomeRoomRemarks remarks={{
            firstSemester: student?.firstSemester?.remark,
            secondSemester: student?.secondSemester?.remark
          }} />
        </div>
      </CardContent>

      <CardFooter className="flex justify-end no-print">
        <Button 
          onClick={reactToPrintFn}
          className="gap-2 bg-gradient-to-r text-white from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800"
        >
          <Printer className="h-4 w-4" />
          Print Report
        </Button>
      </CardFooter>
    </Card>

    
  </div>
  )
}

export default StudentGradeReport