'use client'
import React, { useState,useEffect, useMemo } from 'react'
import axios from 'axios';
import {
  createColumnHelper,
 
} from '@tanstack/react-table'
import LoadingScreen from '../LoadingScreen';
import { FormControl, InputLabel, MenuItem, Select } from '@mui/material';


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








const findCourseResult = (course,assessments)=>{
  const result = assessments.find(assessment=>assessment.course===course)
    if(result){
      return result.totalScore
    }
  return null
  
}




const filterGradeOptions = (grades,adminGrades)=>{
  const result  = grades.filter(item=>adminGrades.includes(item.grade))
  return result
}


function SectionStudents({user,setting}) {
    
    const [loading,setLoading]=useState(true);
    const [showerror,setShowerror]=useState(false);
    const [gradeSelected,setGradeSelected]=useState(null);
    const [sectionSelected,setSectionSelected]=useState(user.homeroomFor.section);
    const [gradeOptions,setGradeOptions]=useState([])
    const [sectionOptions,setSectionOptions]=useState([user.homeroomFor.section])
    const [open, setOpen] = React.useState(false);
    const [selectedStudent, setSelectedStudent] = useState(null);
    const [remark,setRemark]=useState(null)

 

  




  const toggleModal = (student,semester) => {
    if(student){
      setSelectedStudent(student)
      console.log("the student in toggle is ",student)
      const conduct=student[semester].conduct
      const remark=student[semester].remark
      const absentDays=student[semester].absentDays

      setRemark({
        conduct,
        absentDays,
        remark
      })
      
    }else{
      setSelectedStudent(null)
      setRemark(null)
      
    }
    setOpen(!open);
  }

    const [students, setStudents] = React.useState([])


  
    const getGradeOptions = async () => {
      try {
          setLoading(true);
        const response = await axios(`${process.env.NEXT_PUBLIC_API_URL}/courses/grades?year=2017`,{
          withCredentials:true
        });
        const grades = response.data.data;
        const foundGrade = grades.find(item=>item.grade===user.homeroomFor.grade)
     
        setGradeOptions([foundGrade]);
        setGradeSelected(foundGrade);
        setLoading(false);
      } catch (error) {
          setLoading(false);
          setShowerror(true);
      }
    };

    const getStudents = async ()=>{
        
      axios.get(`${process.env.NEXT_PUBLIC_API_URL}/students/sections/result`,
          {
          params:{
            grade:gradeSelected.grade,
            section:sectionSelected
          },
         
          withCredentials:true
      })
           
      .then((response) => {
          const students = response.data.data;
         

           setStudents(students);
           setLoading(false);
       })
      .catch((error) => {
           console.error('Error:', error);
           setShowerror(true);
           setLoading(false);
       });

  }

    const postStudentRemark = async (studentId,conduct,remark,absentDays) => {
      try {
          setLoading(true);
        const response = await axios.post(`${process.env.NEXT_PUBLIC_API_URL}/assessments/remark`,{
          studentId:studentId,
          conduct:conduct,
          remark:remark,
          absentDays:absentDays
          

        },{
          withCredentials:true
        });
      //  getStudents()
       setLoading(false);
      } catch (error) {
          setLoading(false);
          setShowerror(true);
      }
    };

    


  


   
    useEffect(() => {
      getGradeOptions()
   
    }, []);
    
    useEffect(() => {
       if(gradeSelected && sectionSelected){
      getStudents()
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
              <h1 className="text-3xl font-semibold font-Roboto" >Roster Management</h1>
              <h1 className="text-lg font-Space flex gap-3 items-center mt-4"><span>Home</span> <span> /</span> <span className="text-light-blue-900" >Students Management</span></h1>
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
      
          {/* dividing line */}
          <div className='w-full h-[1px] bg-black my-1 opacity-30'></div>
  
  
    <div className="overflow-x-auto">
    <table className="min-w-full bg-white border border-gray-200 shadow-md rounded-lg overflow-hidden">
      <thead className="bg-gray-50 text-gray-700 uppercase tracking-wide">
        <tr>
          <th className="py-3 px-2 text-left">Name</th>
          <th className="py-3 px-2 text-left">Age</th>
          <th className="py-3 px-2 text-left">Sex</th>
          <th className="py-3 px-2 text-left">Semester</th>
          {gradeSelected && gradeSelected.courses.map((course) => (
            <th key={course.id} className="py-3 px-2 text-left">{course.name.slice(0,3)}</th>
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

          <tr className='border '>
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
                <button onClick={()=>toggleModal(student,'firstSemester')} className='  bg-cyan-500 w-32 font-Montserrat py-1 px-2 text-white rounded-[10px] shadow-sm' > Remark <span className=' text-[#66FF66]' >(1st)</span> </button>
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
                <button onClick={()=>toggleModal(student,'secondSemester')} className='  bg-cyan-500 w-32 font-Montserrat py-1 px-2 text-white rounded-[10px] shadow-sm' > Remark <span className=' text-[#FF6666]' >(2nd)</span> </button>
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
  <PostRemark open={open} toggleModal={toggleModal} user={user} selectedStudent={selectedStudent} remark={remark} postStudentRemark={postStudentRemark} />
  </div>
    
  )
}

export default SectionStudents

