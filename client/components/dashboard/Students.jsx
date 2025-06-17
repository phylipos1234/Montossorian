'use client'
import React, { useState,useEffect, useMemo } from 'react'
import axios from 'axios';
import {
  createColumnHelper,
  flexRender,
  getCoreRowModel,
  useReactTable,
} from '@tanstack/react-table'
import LoadingScreen from '../LoadingScreen';
import { FormControl, InputLabel, MenuItem, Select } from '@mui/material';
import AddStudent from './Modals/AddStudent';
import CustomPagination from './CustomPagination';
import SearchItems from './SearchItem';
import VisibilityOutlinedIcon from '@mui/icons-material/VisibilityOutlined';
import StudentProfile from './StudentProfile';
import swal from 'sweetalert2';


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


function getBackgroundColor(status){
  switch(status){
    
      case 'paid':
          return 'bg-[#088DA5]'
      case 'not paid':
          return 'bg-[#ff4c4c]'
      default:
       return  'bg-[#088DA5]'
  }


}





const filterGradeOptions = (grades,adminGrades)=>{
  const result  = grades.filter(item=>adminGrades.includes(item.grade))
  return result
}


const sections = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J'];

function Students({user,setting}) {
  
    const [loading,setLoading]=useState(true);
    const [showerror,setShowerror]=useState(false);
    const [gradeSelected,setGradeSelected]=useState(null);
    const [sectionSelected,setSectionSelected]=useState('A');
    const [open, setOpen] = React.useState(false);
    const [selectedStudent,setSelectedStudent]=useState(null)
    const [gradeOptions, setGradeOptions] = React.useState([]);
    const [paymentStatusLoading,setPaymentStatusLoading]=useState(false)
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
      try {
      
        const response = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/courses/grades?year=${setting.calendarYear}`,{
          withCredentials:true
        });

        const grades = response.data.data;
       
        const filteredGrades =  user.role === 'admin'?filterGradeOptions(grades,user.adminGrades):grades
      
        setGradeOptions(filteredGrades);
        setGradeSelected(filteredGrades[0].grade)
       
        
      } catch (error) {
        
          setShowerror(true);
      }
    };


    const handleChangeAccess = async (id,status)=>{
      try {
               swal.fire({
                   title: 'Loading...',
                   allowOutsideClick: false,
                   allowEscapeKey: false,
                   showConfirmButton:false,
                   
                   iconHtml: '<i class="fa fa-spinner fa-spin font-Poppins "></i>',
                   
                    
                 
                 
                   });
        const response = await axios.put(`${process.env.NEXT_PUBLIC_API_URL}/students/${id}`,{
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
    }

    useEffect(() => {
      getGradeOptions()
    }, []);

    const getStudents = async ()=>{
        axios.get(`${process.env.NEXT_PUBLIC_API_URL}/students/grade/section?grade=${gradeSelected}&section=${sectionSelected}`,{
            
            withCredentials:true
        })
             
        .then((response) => {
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
             console.error('Error:', error); // Handle errors
             setShowerror(true);
             setLoading(false);
         });

    }

    const handleApproveStudent= async (id)=>{
      try {
        setLoading(true)
        const approvedStudent = await axios.put(`${process.env.NEXT_PUBLIC_API_URL}/students/${id}`,{
          status:'approved'
        },{
          withCredentials:true
        })
        getStudents()
      } catch (error) {
        setLoading(false)
        
      }
    }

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
  columnHelper.accessor("email", {
    header: () => 'Parent Email',
    cell: info => info.getValue(),
    footer: info => info.column.id,
  }),
  columnHelper.accessor('phone', {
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
      <button onClick={()=>{toggleModal1(props.row.original)}}>

      <VisibilityOutlinedIcon className='' />
      </button>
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

],[])

const handleChange =(e)=>{
  setGradeSelected(e.target.value)

}


const handleSectionChange =(e)=>{
  setSectionSelected(e.target.value)

}


    const table = useReactTable({
      data:students,
      columns:studentColumns,
      getCoreRowModel: getCoreRowModel(),
    })
    
    
   
   
  
    

   

if(loading){
  return <LoadingScreen/>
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
       <div>
       <div className="flex flex-col gap-3 md:flex-row items-center justify-end w-full mt-4 py-3">
       <FormControl sx={{ m: 1, minWidth: 120 }}>
        <InputLabel id="demo-simple-select-helper-label">Grade</InputLabel>
        <Select
          labelId="demo-simple-select-helper-label"
          id="demo-simple-select-helper"
          value={gradeSelected}
          label="Grade"
          onChange={handleChange}
          sx={{width:'150px',height:'40px',borderRadius:'5px',border:'1px solid #E0E0E0',paddingLeft:'10px',fontStyle:'Poppins',color:'#595959'}}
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
            sx={{width:'150px',height:'40px',borderRadius:'5px',border:'1px solid #E0E0E0',paddingLeft:'10px',fontStyle:'Poppins',color:'#595959'}}
          >
                  
                  
            
           {
                sections.map((item,index)=>(
                  <MenuItem value={item} key={index}>{item}</MenuItem>
                ))
           }
          </Select>
          </FormControl>
               {/* <SearchItems /> */}
            </div>
    
        {/* dividing line */}
        <div className='w-full h-[1px] bg-black my-1 opacity-30'></div>
       

       <div className='overflow-x-auto' >

       <table className="min-w-full divide-y divide-gray-200 font-Poppins">
  <thead className="bg-gray-50">
    {table.getHeaderGroups().map(headerGroup => (
      <tr key={headerGroup.id}>
        {headerGroup.headers.map(header => (
          <th
            key={header.id}
            className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
          >
            {header.isPlaceholder
              ? null
              : flexRender(
                  header.column.columnDef.header,
                  header.getContext()
                )}
          </th>
        ))}
      </tr>
    ))}
  </thead>
  <tbody className="bg-white divide-y divide-gray-200">
    {table.getRowModel().rows.map(row => (
      <tr key={row.id}>
        {row.getVisibleCells().map(cell => (
          <td
            key={cell.id}
            className="px-6 py-4 whitespace-nowrap text-sm text-gray-500"
          >
            {flexRender(cell.column.columnDef.cell, cell.getContext())}
          </td>
        ))}
      </tr>
    ))}
  </tbody>
 
</table>
       </div>
        </div>  

        
        <div className='w-full flex items-center justify-end mt-10'>
       
        <CustomPagination />
        </div>  
      <AddStudent open={open} toggleModal={toggleModal} />
     {selectedStudent && <StudentProfile open={open1} toggleModal={toggleModal1} student={selectedStudent} />}

      
        </div>
    
  )
}

export default Students
