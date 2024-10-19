'use client'
import React, { useEffect, useRef, useState } from 'react'
import LoadingScreen from '../LoadingScreen';
import { FormControl, InputLabel, MenuItem, Select } from '@mui/material';
import axios from 'axios';
import { IoPrintOutline } from "react-icons/io5";
import { useReactToPrint } from 'react-to-print';
import './print.css'





function formatDate (date){
  const d = new Date(date);
  return d.toLocaleDateString();

}




const findCourseResult = (course,assessments)=>{
  const result = assessments.find(assessment=>assessment.course===course)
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




const StudentDashboard = ({user,settings}) => {
 
  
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
      const response = await axios(`${process.env.NEXT_PUBLIC_API_URL}/courses/`,{
        
       
        withCredentials:true
    });
      const grades = response.data.data;
      const filteredGrade = grades.filter(grade=>grade.grade===user.grade)
     
      setCourses(filteredGrade)
      console.log("filteredGrade: ",filteredGrade)

     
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
  <div className='p-4' >
  
  <div className='p-4 print-container'  ref={contentRef} >
  <div className=" w-full md:px-6 font-Montserrat "  >
            <h1 className="text-3xl font-semibold font-Roboto" >Grade Report</h1>
            <h1 className="text-lg font-Space flex gap-3 items-center mt-4 no-print "><span>Home</span> <span> /</span> <span className="text-light-blue-900" >Grade Report</span></h1>
        </div>
         
        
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

        


        <div className=' flex-1' >
          

        </div>


       </div>

       
       <div className='  w-full flex-1 flex items-center justify-between font-Montserrat' >
          <h2 className=' text-xl'>Calendar Year: <span  className='text-green-500' > {settings.calendarYear} </span></h2>
          
         {rank && <div className='no-print'>
          <FormControl  sx={{ m: 1, minWidth: 120 }}>
          <InputLabel id="grade-label">Year</InputLabel>
          <Select
            labelId="grade-label"
            id="grade"
            value={year}
          
            onChange={handleYearChange}
            sx={{width:'150px',height:'40px',borderRadius:'5px',border:'1px solid #E0E0E0',paddingLeft:'10px',fontStyle:'Poppins',color:'#595959'}}
          >
                  
                  
            
           {
                rank.enrollmentYears.map((item,index)=>(
                  <MenuItem value={item} key={index}>{item}</MenuItem>
                ))
           }
          </Select>
          </FormControl>
          </div>}
        </div>

       

     
    
       
        <div className='w-full h-[1px] opacity-35 bg-black my-1 '>

          
        </div>

        <div className='flex flex-col md:flex-row gap-5 bg-[#f5f5f7] p-2 '>
        { student && <ResultTable courses={courses} remarks={student.remarks} student={student} rank={rank}/>}
        <div className="page-break"></div>
        {student && <HomeRoomRemarks remarks={student.remarks}/>}
        </div>

      
        </div>
         <div className='flex items-center justify-end w-full' >
         <button onClick={reactToPrintFn} className="flex gap-2 items-center mt-4 px-4 p-2 bg-blue-500 text-white rounded">
            <IoPrintOutline/> Print
          </button>
         </div>
     
      
  
</div>
);
}

export default StudentDashboard



const ResultTable = ({courses,remarks,student,rank})=>{

  return   <div className="overflow-x-auto shadow-md font-Poppins">
  <table className=" bg-white border border-gray-200  rounded-lg overflow-hidden">
    <thead className="bg-gray-50 text-gray-700 uppercase tracking-wide">
      <tr>
        <th className="py-3 border px-6 text-left">Subject</th>
        <th className="py-3 border px-6 text-left">First Semester</th>
        <th className="py-3 border px-6 text-left">Second Semester</th>
        <th className="py-3 border px-6 text-left">Average</th>
        
        
      </tr>
    </thead>
    <tbody className="divide-y border divide-gray-200  ">
     
        {
          courses.map((course,index)=>(
            <tr >
            <td className="py-3 border px-6 text-left whitespace-nowrap">{course.name}</td>
           {student && <td className="py-3 border px-6 text-left whitespace-nowrap">{findCourseResult(course._id,student.assessments.firstAssessments)} </td>}
           {student && <td className="py-3 border px-6 text-left whitespace-nowrap">{findCourseResult(course._id,student.assessments.secondAssessments)}</td>}
           {student && <td className="py-3 border px-6 text-left whitespace-nowrap">{findCourseResult(course._id,student.assessments.averageAssessments)}</td>}
           {/* {student && <td className="py-3 border px-6 text-left whitespace-nowrap">{findCourseResult(course,3)}</td>} */}
           
          </tr>

          
          
           ))
        }

{student  && <tr >
            <td className="py-3 border px-6 text-left whitespace-nowrap">Conduct</td>
           {student && <td className="py-3 border px-6 text-left whitespace-nowrap">{findSemesterResult('First',remarks,'conduct')?rank.firstSemesterRank:'-'}</td>}
           {student && <td className="py-3 border px-6 text-left whitespace-nowrap">{findSemesterResult('First',remarks,'conduct')?rank.secondSemesterRank:'-'}</td>}
           
          </tr>}

          {student  && <tr >
            <td className="py-3 border px-6 text-left whitespace-nowrap">Absent</td>
           {student && <td className="py-3 border px-6 text-left whitespace-nowrap">{findSemesterResult('First',remarks,'absentDays')?rank.firstSemesterRank:'-'}</td>}
           {student && <td className="py-3 border px-6 text-left whitespace-nowrap">{findSemesterResult('First',remarks,'absentDays')?rank.secondSemesterRank:'-'}</td>}
           
          </tr>}


              
           
              <tr >
            <td className="py-3 border px-6 text-left whitespace-nowrap">Total</td>
           {student && <td className="py-3 border px-6 text-left whitespace-nowrap">{findSemesterResult('First',student.remarks,'totalScore')}</td>}
           {student && <td className="py-3 border px-6 text-left whitespace-nowrap">{findSemesterResult('Second',student.remarks,'totalScore')}</td>}
           {student && <td className="py-3 border px-6 text-left whitespace-nowrap">{findSemesterResult('Average',student.remarks,'totalScore')}</td>}
           
          </tr>

          <tr >
            <td className="py-3 border px-6 text-left whitespace-nowrap">Average</td>
           {student && <td className="py-3 border px-6 text-left whitespace-nowrap">{findSemesterResult('First',student.remarks,'averageScore')}</td>}
           {student && <td className="py-3 border px-6 text-left whitespace-nowrap">{findSemesterResult('Second',student.remarks,'averageScore')}</td>}
           {student && <td className="py-3 border px-6 text-left whitespace-nowrap">{findSemesterResult('Average',student.remarks,'averageScore')}</td>}
           
          </tr>

          {student && rank && <tr >
            <td className="py-3 border px-6 text-left whitespace-nowrap">Rank</td>
           {student && <td className="py-3 border px-6 text-left whitespace-nowrap">{findSemesterResult('First',student.remarks,'averageScore')?rank.firstSemesterRank:'-'}</td>}
           {student && <td className="py-3 border px-6 text-left whitespace-nowrap">{findSemesterResult('Second',student.remarks,'averageScore')?rank.secondSemesterRank:'-'}</td>}
           {student && <td className="py-3 border px-6 text-left whitespace-nowrap">{findSemesterResult('Average',student.remarks,'averageScore')?rank.averageRank:'-'}</td>}
           
          </tr>}

          
         
        
    </tbody>
  </table>
</div>
}


const HomeRoomRemarks = ({remarks})=>{
  return <div className='flex-1 font-Space'>
    <div>
      <h1 className='text-2xl text-center font-bold'>Remarks from the home room teacher</h1>
      <h1 className='text-xl'>First Semester</h1>
      <textarea className='w-full h-24 border p-2' value={findSemesterResult('First',remarks,'remark')} readOnly></textarea>
    </div>
    <div>
      <h1 className='text-xl'>Second Semester</h1>
      <textarea className='w-full h-24 border p-2' value={findSemesterResult('Second',remarks,'remark')} readOnly></textarea>
    </div>

    <div>
      
      <div className=' flex gap-3 mt-6 border px-2'>
        <h1 className='text-xl' >Status:</h1>
        {/* <h1>{findSemesterResult('Average',remarks,'status')}</h1> */}
        <h1 className='text-xl font-Oswald'>Undeterminded</h1>

      </div>
    </div>
  
  </div>
}