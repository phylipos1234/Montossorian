'use client'
import React, { useState,useEffect, useMemo, useCallback } from 'react'
import axios from 'axios';
import {
  createColumnHelper,
} from '@tanstack/react-table'
import LoadingScreen from '@/components/LoadingScreen';
import AddStudent from '@/components/dashboard/Modals/AddStudent';
import VisibilityOutlinedIcon from '@mui/icons-material/VisibilityOutlined';
import StudentProfile from '@/components/dashboard/StudentProfile';
import swal from 'sweetalert2';
import AppTable from '@/components/common/AppTable';
import { Edit } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useMediaQuery } from 'react-responsive'
import { FormControl, InputLabel, MenuItem, Select, Button, Chip, Alert } from '@mui/material';

import { usePortal } from '@/context/PortalContext'

const columnHelper = createColumnHelper()

function getColor(status){
  switch(status){
    case 'paid':
          return 'text-[#088DA5]'
      case 'not paid':
          return 'text-[#ff4c4c]'
      default:
       return  ''
  }
}








const filterGradeOptions = (grades,adminGrades)=>{
  const result  = grades.filter(item=>adminGrades.includes(item.grade))
  return result
}


const sections = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J'];

function StudentsPage() {

  const {
    user,
    settings:setting,
    sidebarCollapsed,
    selectedTab,
  } = usePortal()

  const isMobile = useMediaQuery({ maxWidth: 640 })
  
    const [loading,setLoading]=useState(true);
    const [showerror,setShowerror]=useState(false);
    const [gradeSelected,setGradeSelected]=useState(null);
    const [sectionSelected,setSectionSelected]=useState('A');
    const [open, setOpen] = React.useState(false);
    const [selectedStudent,setSelectedStudent]=useState(null)
    const [gradeOptions, setGradeOptions] = React.useState([]);
    const [paymentStatusLoading,setPaymentStatusLoading]=useState(false)
    
    const router=useRouter();
    
    const toggleModal = () => setOpen(!open);
  const [open1, setOpen1] = React.useState(false);

  const toggleModal1 = (student) => {
    if(student){
      setSelectedStudent(student)
    }else{
      setSelectedStudent(null)
    }
    setOpen1(!open1);
  } 



    const [students, setStudents] = React.useState([])

    const getGradeOptions = async () => {
      const orderedGrades=[
        'kg-1','kg-2','kg-3','1','2','3','4','5','6','7','8','9','10','11','12'
      ]

      try {
      
        const response = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/courses/grades?year=${setting.calendarYear}`,{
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
        setGradeSelected(filteredGrades[0].grade)
       
        
      } catch (error) {
        
          setShowerror(true);
      }
    };


    

    const handleChangeAccess = useCallback( async (id,status)=>{
      try {
               swal.fire({
                   title: 'Loading...',
                   allowOutsideClick: false,
                   allowEscapeKey: false,
                   showConfirmButton:false,
                   
                   iconHtml: '<i class="fa fa-spinner fa-spin font-Poppins "></i>',
                   
                    
                 
                 
                   });
        const response = await axios.put(`${process.env.NEXT_PUBLIC_API_URL}/students/${id}/payment-status`,{
          payment:status
        },{
          withCredentials:true
        });
        swal.close()
        swal.fire("Success", "Payment status changed successfuly.", "success");
        
       
        getStudents()
      } catch (error) {
       
        swal.fire("Error","something went wrong", "error");
      }
    },[gradeSelected,sectionSelected]);

    useEffect(() => {
      getGradeOptions()
    }, []);

    const getStudents = useCallback( async ()=>{
        axios.get(`${process.env.NEXT_PUBLIC_API_URL}/students/grade/section?grade=${gradeSelected}&section=${sectionSelected}`,{
            
            withCredentials:true
        })
             
        .then((response) => {
          console.log("response before before",response.data);
            const enrollments = response.data.data || []
           const students = enrollments.map(enrollment=>{
            return {
              ...enrollment.student,
              enrollStatus:enrollment.status,
              grade:enrollment.grade,
              section:enrollment.section,
              phone:enrollment.student.parentInfo.parentPhone,
              email:enrollment.student.parentInfo.parentEmail

            }
           })

             setStudents(students);
             setLoading(false);
         })
        .catch((error) => {
             console.error('Error:', error);
             setShowerror(true);
             setLoading(false);
         });

    },[gradeSelected,sectionSelected]);

   

    useEffect(() => {
      if(gradeSelected){
       getStudents()
      }
      }, [gradeSelected]);

     

      const formatedDate =(date)=>{
        const d = new Date(date);
     
        return d.toLocaleDateString();
      }





const studentColumns = useMemo(()=>[
  columnHelper.accessor(row=>`${row.firstName} ${row.middleName} ${row.lastName}`, {
    id: 'fullName',
    header: () => 'Full Name',
    cell: info => info.getValue(),
    footer: info => info.column.id,
  }),
  
  columnHelper.accessor('age', {
    header: () => 'Age',
    cell: info => info.getValue(),
    
    footer: info => info.column.id,
  }),
  columnHelper.accessor(row=>row.parentInfo.parentEmail, {
    id:'parentEmail',
    header: () => 'Parent Email',
    cell: info => info.getValue(),
    footer: info => info.column.id,
  }),
  columnHelper.accessor(row=>row.parentInfo.parentPhone, {
    id:'paretPhone',
    header: () => 'Parent Phone',
    cell: info => info.getValue(),
    footer: info => info.column.id,
  }),
  columnHelper.accessor('gender', {
    header: () => 'Gender',
    cell: info => info.getValue(),
    footer: info => info.column.id,
  }),
  columnHelper.accessor('grade', {
    header: () => 'Grade',
    cell: info => info.getValue(),
    footer: info => info.column.id,
  }),
  columnHelper.accessor('section', {
    id: 'section',
    header: () => 'Section',
    cell: info => info.getValue(),
    
}),
columnHelper.accessor('payment', {
  id: 'payment',
  header: () => 'Report Card',
  cell: info => <span className={` text-center ${getColor(info.getValue())} `}>
    {info.getValue()==='paid'?'Allowed':'Not Allowed'}
  </span>,
  
}),
columnHelper.display({
    id: 'action',
    header: () => 'Actions',
     cell: (props) => <div className='flex items-center gap-2'>
      <button onClick={()=>{router.push(`/portal/admin/students/${props.row.original._id}`)}} >

      <VisibilityOutlinedIcon className='' />
      </button>

      { user.role=='registrar' && <button onClick={()=>{router.push(`/portal/admin/register?edit=${props.row.original._id}`)}} className='flex items-center justify-center bg-[#E0E0E0] text-black px-3 py-1 rounded-[12px] '>

<Edit className='h-5 w-5' />
</button>}
   {user.role==='superAdmin' &&
     <>
     {props.row.original.payment==='not paid'? <button className='flex items-center justify-center bg-[#088DA5] text-white px-3 py-1 rounded-[12px] ' onClick={()=>{handleChangeAccess(props.row.original._id,'paid')}}>
 Allow Access
 </button>:<button  className='flex items-center justify-center bg-[#ff4c4c] text-white px-3 py-1 rounded-[12px]' onClick={()=>{handleChangeAccess(props.row.original._id,'not paid')}}>
 Denay Access
 </button>}
     </>
   }
     
      </div>
     
}),

],[gradeSelected])

const handleChange =(e)=>{
  setGradeSelected(e.target.value)

}


const handleSectionChange =(e)=>{
  setSectionSelected(e.target.value)

}


  
    
    
   
   
  
    const Filters =()=>{
      return <div className="flex flex-col gap-3 md:flex-row items-center justify-end w-full mt-4 py-3">
      <FormControl sx={{ m: 1, minWidth: 120 }}>
       <InputLabel id="demo-simple-select-helper-label">Grade</InputLabel>
       <Select
         labelId="demo-simple-select-helper-label"
         id="demo-simple-select-helper"
         value={gradeSelected}
         label="Grade"
         onChange={handleChange}
         sx={{width:isMobile?'340px':'150px',height:'40px',borderRadius:'5px',border:'1px solid #E0E0E0',paddingLeft:'10px',fontStyle:'Poppins',color:'#595959'}}
       >
               
               
         
         {
           gradeOptions.map((grade)=>(
             <MenuItem key={grade.grade} value={grade.grade}>{grade.grade}</MenuItem>
             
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
           sx={{width:isMobile?'340px':'150px',height:'40px',borderRadius:'5px',border:'1px solid #E0E0E0',paddingLeft:'10px',fontStyle:'Poppins',color:'#595959'}}
         >
                 
                 
           
          {
               sections.map((item,index)=>(
                 <MenuItem value={item} key={index}>{item}</MenuItem>
               ))
          }
         </Select>
         </FormControl>
           </div>
    }

   

if(loading){
  return <div className='h-screen flex items-center justify-center w-full'>
    <span>Studets loading....</span>
  </div>
} 
if(showerror){
  return null
}
  return (
   
    
     
     
      <div className='p-4'>
        
       
      <div className=" w-full md:px-6 font-Montserrat " >
            <h1 className="text-3xl font-semibold font-Roboto" > Students Management</h1>
            <h1 className="text-lg font-Space flex gap-3 items-center mt-4"><span>Home</span> <span> /</span> <span className="text-light-blue-900" >Students Management</span></h1>
        </div>
     

       <div className='flex items-center justify-end' >

       { user.role=='registrar' && <div className="flex items-center gap-4">
            {(setting?.registrationStatus=='Open') && (
              <Chip 
                label="Student registeration Open" 
                color="success" 
                size="small"
                variant="outlined"
              />
            )}
            {(setting?.registrationStatus=='Closed') && (
              <Chip 
                label="Student registeration Closed" 
                color="error" 
                size="small"
                variant="outlined"
              />
            )}
            
            <Button
              variant="contained"
              onClick={()=>{router.push('/portal/admin/register')}}
              disabled={(setting?.registrationStatus=='Closed')}
            >
              New Student
            </Button>
          </div>}
         


     
       </div>
       {user.role=='registrar' &&
        <div>
        {(setting?.registrationStatus=='Closed') && (
        <div className='my-3' >
           <Alert severity="info" className="mb-6">
           Registeration is currently closed.
             {setting?.registrationStartDate && setting?.registrationEndDate && (
               <span className="ml-2">
                 Next Registeration period: {new Date(setting.registrationStartDate).toLocaleDateString()} - {new Date(setting.registrationEndDate).toLocaleDateString()}
               </span>
             )}
           </Alert>
        </div>
         )}
 
 {(setting?.registrationStatus=='Open') && (
        <div className='my-3' >
           <Alert severity="info" className="mb-6">
            Registeration is open from:
             {setting?.registrationStartDate && setting?.registrationEndDate && (
               <><span className="ml-2">
                 {new Date(setting.registrationStartDate).toLocaleDateString()}  
               </span>
               to
               <span className="ml-2">
                    {new Date(setting.registrationEndDate).toLocaleDateString()}
                 </span>
                 </>
               
             )}
           </Alert>
        </div>
         )}
        </div>
       }
    
       
       <AppTable 
        data={students || []}
        columns={studentColumns}
        enableGlobalFilter={true}
        showClientPagination={true}
        filters={<Filters />}
        />

      <AddStudent open={open} toggleModal={toggleModal} />
     {selectedStudent && <StudentProfile open={open1} toggleModal={toggleModal1} student={selectedStudent} />}

      
        </div>
    
  )
}

export default StudentsPage
