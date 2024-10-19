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
import AddGrade from './Modals/AddGrade';
import CustomPagination from './CustomPagination';
import SearchItems from './SearchItem';
import AddTeacher from './Modals/AddTeacher';
import AssignTeacher2 from './Modals/AssignTeacher2';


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

function findSection(sections,id){
  const foundSection=sections.find(section=>section._id==id)
  if(foundSection){
    return foundSection.gradeName+foundSection.name
  }
  return 'Not Assigned'

}

function Teachers() {
    const [grade,setGrade]=useState(10);
    const [loading,setLoading]=useState(true);
    const [showerror,setShowerror]=useState(false);
    const [sections, setSections] = useState(null);
    const [subject, setSubject] = useState("");
    const [gradeSelected,setGradeSelected]=useState(10);
    const [selectedTeacher,setSelectedTeacher]=useState(null);
    const [open, setOpen] = React.useState(false);
  const toggleModal = () => setOpen(!open);

  const [open1, setOpen1] = React.useState(false);
 

    const [teachers, setTeachers] = React.useState([])
    const [gradeOptions, setGradeOptions] = React.useState([]);


    

    const toggleModal1 = (teacher) => {
      if(teacher){
        setSelectedTeacher(teacher)
      }else{
        setSelectedTeacher(null)
      }
      setOpen1(!open1);
    }



    const getGradeOptions = async () => {
      try {
          setLoading(true);
        const response = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/courses/grades`,{
          withCredentials:true
        });
        const grades = response.data.data;

        const allSections = grades.flatMap(grade => 
          grade.sections.map(section => ({
            ...section,
            gradeName: grade.grade,
            gradeId: grade._id
          }))
        );
        setSections(allSections);
        setGradeOptions(grades);
        setLoading(false);
      } catch (error) {
          setLoading(false);
          setShowerror(true);
      }
    };

    const getTeahcers = async ()=>{
        axios.get(`${process.env.NEXT_PUBLIC_API_URL}/users`,{
            withCredentials:true
        })
             
        .then((response) => {
            const users = response.data.data.users;
            const teachersD= users.filter(user=>user.role=='teacher')

             setTeachers(teachersD);
             setLoading(false);
         })
        .catch((error) => {
             console.error('Error:', error); // Handle errors
             setShowerror(true);
             setLoading(false);
         });

    }

    useEffect(() => {
       getTeahcers()
       getGradeOptions();
      }, []);

   
      

      const formatedDate =(date)=>{
        const d = new Date(date);
     
        return d.toLocaleDateString();
      }



const teachersColumn = useMemo(()=>[
  columnHelper.accessor(row=>`${row.firstName} ${row.middleName} ${row.lastName}`, {
    id: 'fullName',
    header: () => 'Full Name',
    cell: info => info.getValue(),
    
  }),
  
  columnHelper.accessor('age', {
    header: () => 'Age',
    cell: info => info.getValue(),
    
    
  }),
  columnHelper.accessor('email', {
    header: () => 'Email',
    cell: info => info.getValue(),
    
  }),
  columnHelper.accessor('phone', {
    header: () => 'Phone',
    cell: info => info.getValue(),
    
  }),
  columnHelper.accessor('gender', {
    header: () => 'Gender',
    cell: info => info.getValue(),
    
  }),
  columnHelper.accessor('homeroomFor', {
    header: () => 'HomeRoom SEction',
    cell: info => sections?findSection(sections,info.getValue()):'Not Assigned',
    
  }),
  columnHelper.accessor('classes', {
    header: () => 'Classes',
    cell: info =>  !info.getValue()? 'No class': <div className='flex items-center gap-1'>{info.getValue().map((item,index)=><span key={index} className='bg-[#1976d2] text-white px-2 py-1 rounded-md'>{item.grade}{item.section},{item.subject.name.substring(0, 3)} </span>)}</div>,
    
  }),
  
  
columnHelper.display({
    id: 'action',
    header: () => 'Actions',
     cell: (props) =><button  onClick={()=>toggleModal1(props.row.original)}  className={`bg-[#44e67d]  text-white flex justify-center items-center py-1 px-2 rounded-md`}>Assign Classes</button>,
}),

],[sections])

const handleChange =(e)=>{
  setGrade(e.target.value)

}


    const table = useReactTable({
      data:teachers,
      columns:teachersColumn,
      getCoreRowModel: getCoreRowModel(),
    })
    
    
   
   
  
    

   

if(loading){
  return <LoadingScreen/>
} 
if(showerror){
  return null
}
  return (
   
    
     
     
      <div className='p-4 w-full'>
        
       
      <div className=" w-full md:px-6 font-Montserrat " >
            <h1 className="text-3xl font-semibold font-Roboto" > Teachers Management</h1>
            <h1 className="text-lg font-Space flex gap-3 items-center mt-4"><span>Home</span> <span> /</span> <span className="text-light-blue-900" >Teachers Management</span></h1>
        </div>
        <div className='w-full font-Space  flex  items-center justify-end px-4'>
            <button  onClick={toggleModal} className=' text-white bg-[#1976d2] px-2 py-2 rounded-md' >
                    +Add Teacher
            </button>

        </div>
        
       <div className="flex flex-col gap-3 md:flex-row items-center justify-end w-full mt-4 py-3">
       <FormControl sx={{ m: 1, minWidth: 120 }}>
        <InputLabel id="demo-simple-select-helper-label">Grade</InputLabel>
        <Select
          labelId="demo-simple-select-helper-label"
          id="demo-simple-select-helper"
          value={grade}
          label="Grade"
          onChange={handleChange}
          sx={{width:'150px',height:'40px',borderRadius:'5px',border:'1px solid #E0E0E0',paddingLeft:'10px',fontStyle:'Poppins',color:'#595959'}}
        >
                
                
          <MenuItem value={1}>
           All
          </MenuItem>
          <MenuItem value={10}>10</MenuItem>
          <MenuItem value={20}>11</MenuItem>
          <MenuItem value={30}>12</MenuItem>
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
        

        
       
       
        <CustomPagination />
       
      <AddTeacher open={open} toggleModal={toggleModal} gradeOptions={gradeOptions} getTeahcers={getTeahcers} />
      <AssignTeacher2 open={open1} toggleModal={toggleModal1} gradeOptions={gradeOptions} selectedTeacher={selectedTeacher} getTeahcers={getTeahcers} />
     

      
        </div>
    
  )
}

export default Teachers
