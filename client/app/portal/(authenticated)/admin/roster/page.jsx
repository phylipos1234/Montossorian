'use client'
import React, { useState,useEffect, useRef } from 'react'
import axios from 'axios';
import {
  createColumnHelper,
} from '@tanstack/react-table'
import LoadingScreen from '@/components/LoadingScreen';
import { FormControl, InputLabel, MenuItem, Select } from '@mui/material';
import PostRemark from '@/components/dashboard/Modals/PostRemark';
import { IoPrintOutline } from "react-icons/io5";
import { useReactToPrint } from 'react-to-print';
import '@/components/dashboard/print.css'
import { usePortal } from '@/context/PortalContext'
import {  CardTitle } from "@/components/ui/card"
import { Printer, Users,  } from "lucide-react"
import RosterTable from '@/components/roster/RosterTable';
import PromotionModal from '@/components/dashboard/Modals/PromotionModal';

const columnHelper = createColumnHelper()

const sections = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J'];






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


function Roster() {

    const {
            user,
          
          } = usePortal()
    
    const [loading,setLoading]=useState(true);
    const [showerror,setShowerror]=useState(false);
    const [gradeSelected,setGradeSelected]=useState(null);
    const [sectionSelected,setSectionSelected]=useState('A');
    const [gradeOptions,setGradeOptions]=useState([])
    const [sectionOptions,setSectionOptions]=useState([])
    const [open, setOpen] = React.useState(false);
     const [openPromotion, setOpenPromotion] = React.useState(false)
    const [selectedStudent, setSelectedStudent] = useState(null);
    const [remark,setRemark]=useState(null)

 

  
 const contentRef = useRef();
  const reactToPrintFn = useReactToPrint({ contentRef })



  const toggleModal = (student,semester) => {
    if(student){
      setSelectedStudent(student)
      const conduct=student[semester].conduct
      const remark=student[semester].remark
      setRemark({
        conduct,
        remark
      })
      
    }else{
      setSelectedStudent(null)
      setRemark(null)
      
    }
    setOpen(!open);
  }


  const togglePromotionModal = (student) => {
    if(student){
      setSelectedStudent(student)
    }else{
      setSelectedStudent(null)
    }
    setOpenPromotion(!openPromotion);
  }

    const [students, setStudents] = React.useState([])


    const getGradeOptions = async () => {
        const orderedGrades=[
        'kg-1','kg-2','kg-3','1','2','3','4','5','6','7','8','9','10','11','12'
      ]
      try {
          setLoading(true);
        const response = await axios(`${process.env.NEXT_PUBLIC_API_URL}/courses/grades?year=2017`,{
          withCredentials:true
        });
        const data = response.data.data;
        const grades = data.sort((a, b) => {
          const indexA = orderedGrades.indexOf(a.grade);
          const indexB = orderedGrades.indexOf(b.grade);
          return indexA - indexB;
        });
        const filteredGrades =  user.role === 'admin'?filterGradeOptions(grades,user.adminGrades):grades
     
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
        const response = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/assessments/remarks?year=2017&grade=${gradeSelected.grade}&section=${sectionSelected}`,{
          withCredentials:true
        });
       setLoading(false);
      } catch (error) {
          setLoading(false);
          setShowerror(true);
      }
    };

    const postStudentRemark = async (studentId,conduct,remark) => {
      try {
          setLoading(true);
        const response = await axios.post(`${process.env.NEXT_PUBLIC_API_URL}/assessments/remark`,{
          studentId:studentId,
          conduct:conduct,
          remark:remark,
          

        },{
          withCredentials:true
        });
       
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


   

    useEffect(() => {
      getGradeOptions()
   
    }, []);
    useEffect(() => {
       if(gradeSelected && sectionSelected){
        getStudentRemarks()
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
   <div className="flex flex-col space-y-2">
          <div className="flex items-center gap-2">
            <Users className="h-6 w-6 text-blue-600" />
            <CardTitle className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-blue-800">
              Roster Management
            </CardTitle>
          </div>
          <p className="text-sm text-gray-500">
            Manage and view student academic performance
          </p>
        </div>


          <div className="flex flex-col gap-3 md:flex-row items-center justify-end w-full mt-4 ">
         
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
  
         
  
                 
              </div>
      
        
  
  
    {/* <div ref={contentRef} className=" overflow-x-auto"> */}
     
      <RosterTable
  students={students}
  gradeSelected={gradeSelected}
  toggleModal={toggleModal}
  togglePromotionModal={togglePromotionModal}
  findCourseResult={findCourseResult}
/>

  {/* </div> */}

   <div   className='flex items-center justify-end w-full' >
           <button onClick={reactToPrintFn} className="flex gap-2 items-center mt-4 px-4 p-2 bg-blue-500 text-white rounded">
              <IoPrintOutline/> Print
            </button>
           </div>
  <PostRemark open={open} toggleModal={toggleModal} user={user} selectedStudent={selectedStudent} remark={remark} postStudentRemark={postStudentRemark} />
  <PromotionModal open={openPromotion} toggleModal={togglePromotionModal} user={user} selectedStudent={selectedStudent}  />
  </div>
    
  )
}

export default Roster
