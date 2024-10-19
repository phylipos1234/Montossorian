'use client'
import React, { useState,useEffect, useMemo, use } from 'react'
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
import { get, set } from 'react-hook-form';
import AddStudent from './Modals/AddStudent';
import AddGrade from './Modals/AddGrade';
import CustomPagination from './CustomPagination';
import SearchItems from './SearchItem';
import AddTeacher from './Modals/AddTeacher';
import AddCourse from './Modals/AddCourse';
import AssignTeacher from './Modals/AssignTeacher';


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

function Courses() {
    const [loading,setLoading]=useState(true);
    const [showerror,setShowerror]=useState(false);
   
    const [open, setOpen] = React.useState(false);
    const [open1, setOpen1] = React.useState(false);
  const [selectedGrade,setSelectedGrade]=useState(1)
  const [selectedCourse,setSelectedCourse]=useState(null)
  const [gradeOptions, setGradeOptions] = React.useState([]);
  const [courses, setCourses] = React.useState([])

  const toggleModal = (id) => {
    if(id){
      setSelectedCourse(id)
    }else{
      setSelectedCourse(null)
    }
    setOpen(!open);
  }

  const toggleModal1 = (id) => {
    if(id){
      setSelectedCourse(id)
    }else{
      setSelectedCourse(null)
    }
    setOpen1(!open1);
  } 



  const getCourses = async ()=>{
    try {
        setLoading(true);
     const response= await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/courses`,{
            withCredentials:true
        })
        const courses = response.data.data;
        const filteredCourses = courses.filter(course=>course.grade===selectedGrade)
        setCourses(filteredCourses);
        setLoading(false);

    } catch (error) {
        setLoading(false);
        setShowerror(true);
    }
  }




  const getGradeOptions = async () => {
    try {
        setLoading(true);
      const response = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/courses/grades`,{
          withCredentials:true
      });
      const data = response.data.data;
      setGradeOptions(data);
      setLoading(false);
    } catch (error) {
        setLoading(false);
        setShowerror(true);
    }
  };

  useEffect(() => {
    // alert("the grades are: ")
   
    getGradeOptions();
   
  }, []);

    
useEffect(() => {
    getCourses();
}, [selectedGrade])
    

      const formatedDate =(date)=>{
        const d = new Date(date);
     
        return d.toLocaleDateString();
      }



const courseColumn = useMemo(()=>[
  columnHelper.accessor('name', {
    id: 'Name',
    header: () => 'Subject Name',
    cell: info => info.getValue(),
    
  }),
  
  columnHelper.accessor('grade', {
    header: () => 'Grade',
    cell: info =>info.getValue(),
    
    
  }),

  
  
  
columnHelper.display({
    id: 'action',
    header: () => 'Actions',
     cell: (props) =><button  onClick={()=>toggleModal1(props.row.original._id)}   className={`bg-[#44e67d]  text-white flex justify-center items-center py-1 px-2 rounded-md`}>Edit</button>,
}),

],[])

const handleChange =(e)=>{
  setSelectedGrade(e.target.value)

}


    const table = useReactTable({
      data:courses,
      columns:courseColumn,
      getCoreRowModel: getCoreRowModel(),
    })
    
    
   
   
  
    

   

if(loading){
  return <LoadingScreen/>
} 
if(showerror){
  return null
}
  return (
   
    
     
     
      <div className='p-4 w-full font-Space'>
        
       
      <div className=" w-full md:px-6 font-Montserrat " >
            <h1 className="text-3xl font-semibold font-Roboto" > Course Management</h1>
            <h1 className="text-lg font-Space flex gap-3 items-center mt-4"><span>Home</span> <span> /</span> <span className="text-light-blue-900" >Course Management</span></h1>
        </div>
        <div className='w-full font-Space  flex  items-center justify-end px-4'>
            <button  onClick={toggleModal} className=' text-white bg-[#1976d2] px-2 py-2 rounded-md' >
                    +Add Course
            </button>

        </div>
        
       <div className="flex flex-col gap-3 md:flex-row items-center justify-end w-full mt-4 py-3">
       <FormControl sx={{ m: 1, minWidth: 120 }}>
        <InputLabel id="demo-simple-select-helper-label">Grade</InputLabel>
        <Select
          labelId="demo-simple-select-helper-label"
          id="demo-simple-select-helper"
          value={selectedGrade}
          label="Grade"
          onChange={handleChange}
          sx={{width:'150px',height:'40px',borderRadius:'5px',border:'1px solid #E0E0E0',paddingLeft:'10px',fontStyle:'Poppins',color:'#595959'}}
        >
                
                
          
          <MenuItem value={1}>1</MenuItem>
          <MenuItem value={2}>2</MenuItem>
          <MenuItem value={3}>3</MenuItem>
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
        

        
       
       
        {/* <CustomPagination /> */}
       
      <AddCourse open={open} toggleModal={toggleModal}  gradeOptions={gradeOptions} getCourses={getCourses} />

      
        </div>
    
  )
}

export default Courses
