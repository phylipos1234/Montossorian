'use client'
import React, { useState,useEffect, useRef } from 'react'
import axios from 'axios';
import LoadingScreen from '@/components/LoadingScreen';
import { useReactToPrint } from 'react-to-print';
import { usePortal } from '@/context/PortalContext'
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/card"
import { Calendar, Printer, School, User } from 'lucide-react';
import { Button } from "@/components/ui/button"




function StudentSemesterReport({user}) {
  const {
              settings
            
            } = usePortal()

                  console.log("The user in student semester report: ",user)
            
   
    const [loading,setLoading]=useState(false);
    const [showerror,setShowerror]=useState(false);
   
    
    const [gradeSelected,setGradeSelected]=useState('kg-1');
    

    const [assessmentCategories, setAssessmentCategories] = useState([])
    const [gradeCourses,setGradeCourses]=useState([])
    const [assessments,setAssessments]=useState([])

    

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
    <div ref={contentRef} className="space-y-6 font-Poppins">
      <Card className="border-0 shadow-sm">
         {/* Print-only school header (first page) */}
      <div className="printonly hidden">
        <div className="flex flex-col items-center justify-center py-8">
          <img 
            src="/logo.svg"
            alt="School Logo" 
            className="h-24 w-24 mb-4"
          />
          <h1 className="text-2xl font-bold text-center">Montossorian School</h1>
          <h2 className="text-xl text-center mt-2">Official Semester Report</h2>
        </div>
      </div>

        <CardHeader>
          <CardTitle className=" no-print text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-blue-800">
            Semester Report
          </CardTitle>
          <div className=" no-print grid grid-cols-1 md:grid-cols-3 gap-4 pt-4">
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
                      <th key={category.name} className="px-4 py-2 text-center text-sm font-medium text-gray-700">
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
                      <td className="px-4 py-2 whitespace-nowrap text-sm font-medium text-gray-900">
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
            className=" no-print gap-2 bg-gradient-to-r text-white from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800"
          >
            <Printer className="h-4 w-4" />
            Print Report
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}

export default StudentSemesterReport
