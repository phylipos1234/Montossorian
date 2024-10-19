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
import MyModal from './Modals/MyModal';
import { get } from 'react-hook-form';
import AddStudent from './Modals/AddStudent';
import CustomPagination from './CustomPagination';
import SearchItems from './SearchItem';
import VisibilityOutlinedIcon from '@mui/icons-material/VisibilityOutlined';
import StudentProfile from './StudentProfile';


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


function createRange(start, end) {
  const startGrade = parseInt(start);
  const endGrade = parseInt(end);

  
  const range = [];
  for (let i = startGrade; i <= endGrade; i++) {
    range.push(i);
  }
  return range;
}


function Students({user}) {
  
    const [loading,setLoading]=useState(true);
    const [showerror,setShowerror]=useState(false);
    const [gradeSelected,setGradeSelected]=useState(user.adminGrades.startGrade);
    const [open, setOpen] = React.useState(false);
    const [selectedStudent,setSelectedStudent]=useState(null)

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

    const getStudents = async ()=>{
        axios.get(`${process.env.NEXT_PUBLIC_API_URL}/students/grade/${gradeSelected}`,{
            
            withCredentials:true
        })
             
        .then((response) => {
            const students = response.data.data;
           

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
       getStudents()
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
  
  columnHelper.accessor('birthDate', {
    header: () => 'Birth Date',
    cell: info => <i>{formatedDate(info.getValue())}</i>,
    
    footer: info => info.column.id,
  }),
  columnHelper.accessor('email', {
    header: () => 'Email',
    cell: info => info.getValue(),
    footer: info => info.column.id,
  }),
  columnHelper.accessor('phone', {
    header: () => 'Phone',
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
  columnHelper.accessor('status', {
    id: 'status',
    header: () => 'Status',
    cell: info => <div  className={` ${getBackgroundColor(info.getValue())}  text-white flex justify-center items-center py-1 px-2 rounded-md`}>{info.getValue()}</div>,
    
}),
columnHelper.display({
    id: 'action',
    header: () => 'Actions',
     cell: (props) => <div className='flex items-center gap-2'>
      <button onClick={()=>{toggleModal1(props.row.original)}}>

      <VisibilityOutlinedIcon className='' />
      </button>
      <button onClick={()=>{handleApproveStudent(props.row.original._id)}}  className={`bg-[#44e67d]  text-white flex justify-center items-center py-1 px-2 rounded-md`}>Approve</button>
      </div>
     
}),

],[])

const handleChange =(e)=>{
  setGradeSelected(e.target.value)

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
            createRange(user.adminGrades.startGrade,user.adminGrades.endGrade).map((grade)=>(
              <MenuItem key={grade} value={grade}>{grade}</MenuItem>
              
            ))
          }
         
        </Select>
        </FormControl>
               <SearchItems />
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
