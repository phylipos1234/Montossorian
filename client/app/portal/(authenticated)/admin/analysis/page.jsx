'use client'
import React, { useState,useEffect, useMemo, useRef } from 'react'
import axios from 'axios';
import {
  createColumnHelper,
 
} from '@tanstack/react-table'
import LoadingScreen from '@/components/LoadingScreen';
import { FormControl, InputLabel, MenuItem, Select } from '@mui/material';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

import { IoPrintOutline } from "react-icons/io5";
import RadioButtons from '@/components/RadioButtons';
import { useReactToPrint } from 'react-to-print';
import '@/components/dashboard/print.css'
import { usePortal } from '@/context/PortalContext'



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
    const handleChange = (event) => {
        setSelected(event.target
        .value);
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
  setGradeSelected(e.target.value)

}

const handleSectionChange =(e)=>{
  setSectionSelected(e.target.value)

}

const handleCourseChange =(e)=>{
  setCourseSelected(e.target.value)

}



if(loading){
  return <LoadingScreen/>
} 
if(showerror){
  return <div>Error</div>
}
  return (
   
    
     
     
    <div className='p-4'>
    <div className=" w-full md:px-6 font-Montserrat " >
              <h1 className="text-3xl font-semibold font-Roboto" >Analysis</h1>
              <h1 className="text-lg font-Space flex gap-3 items-center mt-4"><span>Home</span> <span> /</span> <span className="text-light-blue-900" >Analysis</span></h1>
          </div>
          <div className="flex flex-col gap-3 md:flex-row items-center justify-end w-full mt-4 py-3">
         
         <FormControl sx={{ m: 1, minWidth: 120 }}>
          <InputLabel id="grade-label">Grade</InputLabel>
          <Select
            labelId="grade-label"
            id="grade"
            value={gradeSelected}
          
            onChange={handleGradeChange}
            sx={{width:'150px',height:'40px',borderRadius:'5px',border:'1px solid #E0E0E0',paddingLeft:'10px',fontStyle:'Poppins',color:'#595959'}}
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
            sx={{width:'150px',height:'40px',borderRadius:'5px',border:'1px solid #E0E0E0',paddingLeft:'10px',fontStyle:'Poppins',color:'#595959'}}
          >
                  
                  
            
           {
                sections.map((item,index)=>(
                  <MenuItem value={item} key={index}>{item}</MenuItem>
                ))
           }
          </Select>
          </FormControl>
  
         
          <FormControl sx={{ m: 1, minWidth: 120 }}>
          <InputLabel id="section-label">Subject</InputLabel>
          <Select
            labelId="section-label"
            id="section"
            value={courseSelected}
           
            onChange={handleCourseChange}
            sx={{width:'150px',height:'40px',borderRadius:'5px',border:'1px solid #E0E0E0',paddingLeft:'10px',fontStyle:'Poppins',color:'#595959'}}
          >
                  
                  
            
           {
                gradeCourses.map((item,index)=>(
                  <MenuItem value={item} key={index}>{item.name}</MenuItem>
                ))
           }
          </Select>
          </FormControl>
  
                 
              </div>
      
         
              <div  className='flex  gap-4'>
           <h2  className=' font-Poppins text-xl text-[#66a1c9]'> Analysis based on averae of all Subjects for the selected Grade and Section</h2>
            </div>
       
              <RadioButtons selected={selected} handleChange={handleChange} />
      
          <div className='w-full h-[1px] bg-black my-1 opacity-30'></div>
         
  
  
       <div ref={contentRef} className='p-5' >
       <div className='flex flex-col items-center justify-center'>
       <h2  className=' printonly font-Poppins text-4xl  p-3'>Montossorian School</h2>
       <h2  className=' printonly font-Poppins text-2xl  p-3'>Analysis Report (grade {gradeSelected.grade})</h2>
       </div>
       {selected==='table'? <StatisticsTable stats={stats} />:<StatisticsChart statistics={stats} />}
       </div>

 <div   className='flex items-center justify-end w-full' >
           <button onClick={reactToPrintFn} className="flex gap-2 items-center mt-4 px-4 p-2 bg-blue-500 text-white rounded">
              <IoPrintOutline/> Print
            </button>
           </div>
  </div>
    
  )
}

export default Analysis



const StatisticsChart = ({ statistics }) => {
    return (
      <ResponsiveContainer width="100%" height={400}>
        <BarChart
          data={statistics}
          margin={{
            top: 20, right: 30, left: 20, bottom: 5,
          }}
        >
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="category" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Bar dataKey="lessThan49" fill="#8884d8" />
          <Bar dataKey="between50And74" fill="#82ca9d" />
          <Bar dataKey="between75And100" fill="#ffc658" />
          <Bar dataKey="total" fill="#ff8042" />
        </BarChart>
      </ResponsiveContainer>
    );
  };

  const StatisticsTable = ({ stats }) => {
    return (
        <table className="min-w-full bg-white border border-gray-200">
  <thead>
    <tr>
      <th className="py-2 px-4 border-b border-gray-200 bg-gray-100 text-left text-sm font-semibold text-gray-700">Category</th>
      <th className="py-2 px-4 border-b border-gray-200 bg-gray-100 text-left text-sm font-semibold text-gray-700">Less Than 49</th>
      <th className="py-2 px-4 border-b border-gray-200 bg-gray-100 text-left text-sm font-semibold text-gray-700">Between 50 and 74</th>
      <th className="py-2 px-4 border-b border-gray-200 bg-gray-100 text-left text-sm font-semibold text-gray-700">Between 75 and 100</th>
      <th className="py-2 px-4 border-b border-gray-200 bg-gray-100 text-left text-sm font-semibold text-gray-700">Total</th>
    </tr>
  </thead>
  <tbody>
    {stats.map((stat, index) => (
      <tr key={index} className="hover:bg-gray-50">
        <td className="py-2 px-4 border-b border-gray-200 text-sm text-gray-700">{stat.category}</td>
        <td className="py-2 px-4 border-b border-gray-200 text-sm text-gray-700">{stat.lessThan49}</td>
        <td className="py-2 px-4 border-b border-gray-200 text-sm text-gray-700">{stat.between50And74}</td>
        <td className="py-2 px-4 border-b border-gray-200 text-sm text-gray-700">{stat.between75And100}</td>
        <td className="py-2 px-4 border-b border-gray-200 text-sm text-gray-700">{stat.total}</td>
      </tr>
    ))}
  </tbody>
</table>
    )
}