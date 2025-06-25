'use client'
import React, { useState,useEffect, useMemo, useRef } from 'react'
import axios from 'axios';
import {
  createColumnHelper,
 
} from '@tanstack/react-table'
import LoadingScreen from '@/components/LoadingScreen';
// import { FormControl, InputLabel, MenuItem, Select } from '@mui/material';
// import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

import { useReactToPrint } from 'react-to-print';
import '@/components/dashboard/print.css'
import { usePortal } from '@/context/PortalContext'

import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Printer, BarChart2, Table, Home, ChevronRight } from "lucide-react"
import { ResponsiveContainer, BarChart, CartesianGrid, XAxis, YAxis, Tooltip, Legend, Bar } from 'recharts'
import { Label } from "@/components/ui/label"



const columnHelper = createColumnHelper()


function getBackgroundColor(status){
  switch(status){
      case 'pending':
          return 'bg-[#FFB169]'
      case 'approved':
          return 'bg-[#088DA5]'
      case 'reejected':
          return 'bg-[#ff4c4c]'
      default:
       return  'bg-[#088DA5]'
  }


}


function formatDate (date){
  const d = new Date(date);
  return d.toLocaleDateString();

}



const sections = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J'];

const filterGradeOptions = (grades,adminGrades)=>{
  const result  = grades.filter(item=>adminGrades.includes(item.grade))
  return result
}



  const statistics = [
    {
      category: 'male',
      lessThan49: 0,
      between50And74: 0,
      between75And100: 0,
      total: 0,
    },
    {
      category: 'female',
      lessThan49: 0,
      between50And74: 0,
      between75And100: 0,
      total: 0,
    },
    {
      category: 'total',
      lessThan49: 0,
      between50And74: 0,
      between75And100: 0,
      total: 0,
    },
  ];
  
 
  const calculateStatistics = (enrollments, selectedCourses ) => {

    console.log("calculating ", selectedCourses)
    const statistics = [
      { category: 'male', lessThan49: 0, between50And74: 0, between75And100: 0, total: 0 },
      { category: 'female', lessThan49: 0, between50And74: 0, between75And100: 0, total: 0 },
      { category: 'total', lessThan49: 0, between50And74: 0, between75And100: 0, total: 0 },
    ];
  
    enrollments.forEach(enrollment => {
      const { student ,assessments} = enrollment;
      const { gender } = student;
  
      let totalScore = 0
      if(enrollment.average && enrollment.average.totalScore){

        totalScore = enrollment.average.totalScore
      }
  
      if (selectedCourses && assessments) {
        const foundAssessments = assessments.filter(assessment =>
          selectedCourses._id ==assessment.course
        );
        const totalScoresSum = foundAssessments.reduce((acc, curr) => acc + curr.totalScore, 0);
        const totalScoresCount = foundAssessments.length;
        totalScore = totalScoresCount > 0 ? totalScoresSum / totalScoresCount : 0;
       
      }
  
      let scoreRange;
      if (totalScore < 49) {
        scoreRange = 'lessThan49';
      } else if (totalScore >= 50 && totalScore <= 74) {
        scoreRange = 'between50And74';
      } else if (totalScore >= 75 && totalScore <= 100) {
        scoreRange = 'between75And100';
      }
  
      const genderCategory = statistics.find(stat => stat.category === gender.toLowerCase());
      if (genderCategory) {
        genderCategory[scoreRange]++;
        genderCategory.total++;
      }
      const totalCategory = statistics.find(stat => stat.category === 'total');
      totalCategory[scoreRange]++;
      totalCategory.total++;
    });

    console.log("benefit ",statistics)
  
    return statistics;
  };
  
 
  
  
  
  
 




function Analysis() {

    const {
        user,
      
      } = usePortal()
    
    const [loading,setLoading]=useState(true);
    const [showerror,setShowerror]=useState(false);
   
    
    const [gradeSelected,setGradeSelected]=useState(null);
    const [sectionSelected,setSectionSelected]=useState('A');
    const [yearSelected,setYearSelected]=useState('2017');
    const [gradeOptions,setGradeOptions]=useState([])
    const [enrollments,setEnrollments]=useState([])
    const [stats,setStats]=useState([])
   
    const [gradeCourses,setGradeCourses]=useState([])

    const [courseSelected,setCourseSelected]=useState('')
    const [selected, setSelected] = React.useState('table');
    const handleChange = (value) => {
        setSelected(value);
    }

  const contentRef = useRef();
   const reactToPrintFn = useReactToPrint({ contentRef })

  const getAnalysis = async ()=>{
    try {
       
        const response= await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/students/analysis?grade=${gradeSelected.grade}&section=${sectionSelected}&year=${yearSelected}`,{
            withCredentials:true
        })
        const responseData = response.data
        const enrollmentsData=responseData?responseData.data:[]
        setEnrollments(enrollmentsData)
        setLoading(false);
    } catch (error) {
        setLoading(false);
        setShowerror(true);
    }
    }




    const getGradeOptions = async () => {
      // console.log("getting grades ",setting )
        try {
          
          const response = await axios(`${process.env.NEXT_PUBLIC_API_URL}/courses/grades?year=2017`,{
            withCredentials:true
          });
          const grades = response.data.data;
          const filteredGrades =  user.role === 'admin'?filterGradeOptions(grades,user.adminGrades):grades
          setGradeOptions(filteredGrades);
          setGradeSelected(filteredGrades[0]);
          setLoading(false);
        } catch (error) {

          console.log("error getting grades: ",error)
            setLoading(false);
            setShowerror(true);
        }
      };
  

   


    const getGradeCourses = async ()=>{
      try {
         
          const response= await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/courses/grade/${gradeSelected.grade}`,{
              withCredentials:true
          })
          const data = response.data.data || []
          console.log("grade courses: ",data)
          setGradeCourses(data)
          setCourseSelected(data[0])
          setLoading(false);
      } catch (error) {
          setLoading(false);
          setShowerror(true);
      }
      }
   

    
    useEffect(() => {
       
        
            const statsD = calculateStatistics(enrollments,courseSelected);
            setStats(statsD)
          
        
    },[enrollments,courseSelected])



    

    useEffect(() => {
      getGradeOptions()
      // getStudentRemarks()
    }, []);

    
    useEffect(() => {
       if(gradeSelected && sectionSelected){
        getAnalysis()
        getGradeCourses()
    }
     }, [gradeSelected,sectionSelected]);



    



  
      

      

     




const handleGradeChange =(e)=>{
  setGradeSelected(e)

}

const handleSectionChange =(e)=>{
  setSectionSelected(e)

}

const handleCourseChange =(e)=>{
  setCourseSelected(e)

}



if(loading){
  return <LoadingScreen/>
} 
if(showerror){
  return <div>Error</div>
}
return (
  <div className="p-4">
    <Card className="border-0 shadow-sm">
      <CardHeader>
        <div className="flex flex-col space-y-2">
          <div className="flex items-center gap-2">
            <BarChart2 className="h-6 w-6 text-blue-600" />
            <CardTitle className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-blue-800">
              Performance Analysis
            </CardTitle>
          </div>
          <div className="flex items-center text-sm text-gray-500">
            <Home className="h-4 w-4 mr-1" />
            <ChevronRight className="h-4 w-4 mx-1" />
            <span className="text-blue-600">Analysis</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-2 pt-6">
          <div>
            <Label>Grade</Label>
            <Select value={gradeSelected} onValueChange={handleGradeChange}>
              <SelectTrigger>
                <SelectValue placeholder="Select grade" />
              </SelectTrigger>
              <SelectContent className='bg-white' >
                {gradeOptions.map((item) => (
                  <SelectItem key={item._id} value={item}>
                    {item.grade}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label>Section</Label>
            <Select value={sectionSelected} onValueChange={handleSectionChange}>
              <SelectTrigger>
                <SelectValue placeholder="Select section" />
              </SelectTrigger>
              <SelectContent className='bg-white' >
                {sections.map((item) => (
                  <SelectItem key={item} value={item}>
                    {item}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label>Subject</Label>
            <Select value={courseSelected} onValueChange={handleCourseChange}>
              <SelectTrigger>
                <SelectValue placeholder="Select subject" />
              </SelectTrigger>
              <SelectContent className='bg-white' >
                {gradeCourses.map((item) => (
                  <SelectItem key={item._id} value={item}>
                    {item.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
      </CardHeader>

      <CardContent>
        <div className="mb-6">
          <p className="text-lg font-medium text-blue-700">
            Analysis based on average of all Subjects for Grade {gradeSelected.grade} - Section {sectionSelected}
          </p>
        </div>

        <div className="mb-6">
          <ViewToggle selected={selected} handleChange={handleChange} />
        </div>

        <div ref={contentRef} className="space-y-6">
          <div className="printonly text-center space-y-2">
            <h2 className="text-3xl font-bold">Montossorian School</h2>
            <h2 className="text-xl text-gray-600">
              Analysis Report - Grade {gradeSelected.grade} • Section {sectionSelected}
            </h2>
          </div>

          {selected === 'table' ? (
            <StatisticsTable stats={stats} />
          ) : (
            <StatisticsChart statistics={stats} />
          )}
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
)
}

export default Analysis


const ViewToggle = ({ selected, handleChange }) => {
  return (
    <div className="flex border border-gray-200 rounded-lg p-1 w-fit">
      <button
        className={`flex items-center gap-2 px-4 py-2 rounded-md ${
          selected === 'chart' ? 'bg-blue-100 text-blue-600' : 'text-gray-600'
        }`}
        onClick={() => handleChange('chart')}
      >
        <BarChart2 className="h-4 w-4" />
        Chart View
      </button>
      <button
        className={`flex items-center gap-2 px-4 py-2 rounded-md ${
          selected === 'table' ? 'bg-blue-100 text-blue-600' : 'text-gray-600'
        }`}
        onClick={() => handleChange('table')}
      >
        <Table className="h-4 w-4" />
        Table View
      </button>
    </div>
  )
}


const StatisticsChart = ({ statistics }) => {
  return (
    <Card className="border-0 shadow-sm">
      <CardContent className="p-6 h-[400px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={statistics}
            margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis 
              dataKey="category" 
              tick={{ fill: '#6b7280' }}
              axisLine={{ stroke: '#d1d5db' }}
            />
            <YAxis 
              tick={{ fill: '#6b7280' }}
              axisLine={{ stroke: '#d1d5db' }}
            />
            <Tooltip 
              contentStyle={{
                backgroundColor: '#ffffff',
                borderColor: '#e5e7eb',
                borderRadius: '0.5rem',
                boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
              }}
            />
            <Legend />
            <Bar 
              dataKey="lessThan49" 
              name="Below 50" 
              fill="#8884d8" 
              radius={[4, 4, 0, 0]}
            />
            <Bar 
              dataKey="between50And74" 
              name="50-74" 
              fill="#82ca9d" 
              radius={[4, 4, 0, 0]}
            />
            <Bar 
              dataKey="between75And100" 
              name="75-100" 
              fill="#ffc658" 
              radius={[4, 4, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}


  const StatisticsTable = ({ stats }) => {
    return (
      <Card className="border-0 shadow-sm">
        <div className="overflow-x-auto">
          <table className="min-w-full">
            <thead className="bg-gradient-to-r from-blue-50 to-blue-100">
              <tr>
                <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">Category</th>
                <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">Below 50</th>
                <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">50-74</th>
                <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">75-100</th>
                <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">Total</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {stats.map((stat, index) => (
                <tr key={index} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    {stat.category}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {stat.lessThan49}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {stat.between50And74}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {stat.between75And100}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {stat.total}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    )
  }