'use client'
import React, { useState,useEffect, useMemo } from 'react'
import axios from 'axios';
import {
  createColumnHelper,
 
} from '@tanstack/react-table'
import LoadingScreen from '../LoadingScreen';
import { FormControl, InputLabel, MenuItem, Select } from '@mui/material';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';


import PostRemark from './Modals/PostRemark';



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





const filterGradeOptions = (grades,start,end)=>{
    const result  = grades.slice(start,end)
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
  
 
  const calculateStatistics = (enrollments, selectedCourses = []) => {
    const statistics = [
      { category: 'male', lessThan49: 0, between50And74: 0, between75And100: 0, total: 0 },
      { category: 'female', lessThan49: 0, between50And74: 0, between75And100: 0, total: 0 },
      { category: 'total', lessThan49: 0, between50And74: 0, between75And100: 0, total: 0 },
    ];
  
    enrollments.forEach(enrollment => {
      const { student } = enrollment;
      const { gender, assessments } = student;
  
      let totalScore = enrollment.average.totalScore;
  
      // If specific courses are selected, filter assessments
      if (selectedCourses.length > 0) {
        const filteredAssessments = assessments.filter(assessment =>
          selectedCourses.includes(assessment.course)
        );
        totalScore = filteredAssessments.reduce((sum, assessment) => sum + assessment.totalScore, 0);
      }
  
      // Determine the score range
      let scoreRange;
      if (totalScore < 49) {
        scoreRange = 'lessThan49';
      } else if (totalScore >= 50 && totalScore <= 74) {
        scoreRange = 'between50And74';
      } else if (totalScore >= 75 && totalScore <= 100) {
        scoreRange = 'between75And100';
      }
  
      // Update the statistics based on gender and score range
      const genderCategory = statistics.find(stat => stat.category === gender.toLowerCase());
      if (genderCategory) {
        genderCategory[scoreRange]++;
        genderCategory.total++;
      }
      const totalCategory = statistics.find(stat => stat.category === 'total');
      totalCategory[scoreRange]++;
      totalCategory.total++;
    });
  
    return statistics;
  };
  
 
  
  
  
  
 




function Analysis({user}) {
    
    const [loading,setLoading]=useState(true);
    const [showerror,setShowerror]=useState(false);
   
    
    const [gradeSelected,setGradeSelected]=useState(null);
    const [sectionSelected,setSectionSelected]=useState('A');
    const [yearSelected,setYearSelected]=useState('2016');
    const [gradeOptions,setGradeOptions]=useState([])
    const [sectionOptions,setSectionOptions]=useState([])
    const [enrollments,setEnrollments]=useState([])
    const [stats,setStats]=useState([])
   

 

  const getAnalysis = async ()=>{
    try {
        setLoading(true);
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
        try {
            setLoading(true);
          const response = await axios(`${process.env.NEXT_PUBLIC_API_URL}/courses/grades`,{
            withCredentials:true
          });
          const grades = response.data.data;
          const filteredGrades =  user.role === 'admin'?filterGradeOptions(grades,user.adminGrades.startGrade-1,user.adminGrades.endGrade):grades
          setGradeOptions(filteredGrades);
          setGradeSelected(filteredGrades[0]);
          setLoading(false);
        } catch (error) {
            setLoading(false);
            setShowerror(true);
        }
      };
  

    const getStudentRemarks = async () => {
      try {
        
          setLoading(true);
        const response = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/assessments/remarks`,{
          withCredentials:true
        });
       setLoading(false);
      } catch (error) {
          setLoading(false);
          setShowerror(true);
      }
    };

   

    
    useEffect(() => {
        
        if(enrollments.length>0){
            const statsD = calculateStatistics(enrollments);
            setStats(statsD)
          
        }
    },[enrollments])



    useEffect(() =>{
        if(gradeOptions){
      
       
        const grade=gradeOptions.find(item=>item.grade===gradeSelected.grade)
        if(grade){
          const secs = grade.sections.map((section) => section.name);
          setSectionOptions(secs)
        setSectionSelected(secs[0])
        }
      
        
        
      }
      
      },[gradeSelected])

    useEffect(() => {
      getGradeOptions()
      getStudentRemarks()
    }, []);

    
    useEffect(() => {
       if(gradeSelected && sectionSelected){
        getAnalysis()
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
                sectionOptions.map((item,index)=>(
                  <MenuItem value={item} key={index}>{item}</MenuItem>
                ))
           }
          </Select>
          </FormControl>
  
         
  
                 
              </div>
      
         
          <div className='w-full h-[1px] bg-black my-1 opacity-30'></div>
  
  
       <StatisticsChart statistics={stats} />
       <StatisticsTable stats={stats} />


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