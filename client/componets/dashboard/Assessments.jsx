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

import AddAssessment from './Modals/AddAssessment';
import swal from 'sweetalert2';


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
  return Array.from({ length: end - start + 1 }, (_, i) => start + i);
}

function Assessments({user}) {
    const [loading,setLoading]=useState(true);
    const [showerror,setShowerror]=useState(false);
   
    const [open, setOpen] = React.useState(false);
  const [selectedGrade,setSelectedGrade]=useState(user.role=='superAdmin'?1:user.adminGrades.startGrade)
  const [gradeOptions, setGradeOptions] = React.useState([]);
  const [assessmentCategories, setAssessmentCategories] = React.useState([])
  const [selectedCategory,setselectedCategory]=useState(null);
  const [totalPercentage,setTotalPercentage]=useState(0);



  useEffect(() => {
    const totalPercentage = assessmentCategories.reduce((total, category) => total + category.percentage, 0);
    setTotalPercentage(totalPercentage);
  }, [assessmentCategories])

  const toggleModal = (category) => {
    if(category){
      setselectedCategory(category)
     
    }else{
      setselectedCategory(null)
    }
    setOpen(!open);
  }





  useEffect(() => {
    if(user.role=='superAdmin'){
      const grades = createRange(1, 12).map((grade) => ({
        value: grade,
        label: grade,
      }))
      setGradeOptions(grades)
    }else{
      const grades = createRange(user.adminGrades.startGrade, user.adminGrades.endGrade).map((grade) => ({
        value: grade,
        label: grade,
      }))
      setGradeOptions(grades)
    }
  }, [])

  const doDelete = async (id) => {
    try {
      swal.fire({
        title: 'Loading...',
        allowOutsideClick: false,
        allowEscapeKey: false,
        showConfirmButton:false,
        
        iconHtml: '<i class="fa fa-spinner fa-spin font-Poppins "></i>',
        
         
      
      
        });

      await axios.delete(`${process.env.NEXT_PUBLIC_API_URL}/assessments/category/${selectedGrade}/${id}`, {
        withCredentials: true
      })
      swal.close()
      swal.fire("Success", "Changes saved successfuly.", "success");
      getAssessmentStructure();
    } catch (error) {
      swal.fire("Cancelled","something went wrong", "error");
    }
  }



  const handleDelete = async (id) => {
    try {
      swal.fire({
        title: "Are you sure?",
       
        icon: "warning",
        showCancelButton: true,
        confirmButtonText: `Yes, Delete it!`,
        cancelButtonText: "No, keep it",
      }).then(async (result) => {
        if (result.isConfirmed) {
        
          doDelete(id)
      
          
        } else if (result.dismiss === swal.DismissReason.cancel) {

          // swal.fire("Cancelled", "Your group is safe :)", "error");
        }
      });
      
    } catch (error) {
      
    }
  }

    

  const getAssessmentStructure = async ()=>{
    try {
        setLoading(true);
     const response= await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/assessments/structure/${selectedGrade}`,{
            withCredentials:true
        })
       const data = response.data
        setAssessmentCategories(data.categories);
        setLoading(false);

    } catch (error) {
        setLoading(false);
        setShowerror(true);
    }
  }




 

    
useEffect(() => {
    getAssessmentStructure();
}, [selectedGrade])
    

      const formatedDate =(date)=>{
        const d = new Date(date);
     
        return d.toLocaleDateString();
      }



const categoriesColumn = useMemo(()=>[
  columnHelper.accessor('name', {
    id: 'Name',
    header: () => 'Assessment Name',
    cell: info => info.getValue(),
    
  }),
  
  columnHelper.accessor('percentage', {
    header: () => 'Percentage Value(%)',
    cell: info =>info.getValue(),
    
    
  }),

  
  
  
columnHelper.display({
    id: 'action',
    header: () => 'Actions',
     cell: (props) =><div className='flex items-center gap-3' >
      <button  onClick={()=>toggleModal(props.row.original)}   className={`bg-[#44e67d]  text-white flex justify-center items-center py-1 px-2 rounded-md`}>Edit</button>
      {!props.row.original.isFinal && <button onClick={()=>handleDelete(props.row.original._id)}   className={`bg-[#f44336]  text-white flex justify-center items-center py-1 px-2 rounded-md`}>Delete</button>}
     </div>
     
}),


],[])

const handleChange =(e)=>{
  setSelectedGrade(e.target.value)

}


    const table = useReactTable({
      data:assessmentCategories || [],
      columns:categoriesColumn,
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
            <h1 className="text-3xl font-semibold font-Roboto" > Assessment Management</h1>
            <h1 className="text-lg font-Space flex gap-3 items-center mt-4"><span>Home</span> <span> /</span> <span className="text-light-blue-900" >Assessment Management</span></h1>
        </div>
        <div className='w-full font-Space  flex  items-center justify-end px-4'>
            {totalPercentage<100 && <button  onClick={()=>toggleModal()} className=' text-white bg-[#1976d2] px-2 py-2 rounded-md' >
                    +Add Assessment
            </button>}

        </div>
        {/* title */}
        <h2 className='text-xl font-Space font-semibold text-green-600' >Grade {selectedGrade} Assesments </h2>
        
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
                
                
          {
            gradeOptions.map((grade)=>(
              <MenuItem value={grade.value}>{grade.label}</MenuItem>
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
        {/* total percentage */}
        <div className='flex items-center justify-end w-full mt-4'>
         <div>
         <h1 style={{color:totalPercentage<100?'red':''}} className='font-Space text-xl'>Total Percentage: {totalPercentage}%</h1>

{totalPercentage<100 && <h1 className='text-red-500 font-Space text-xl ml-2'>Please make sure the total percentage is 100%</h1>}

         </div>
        </div>
      
        
      

        
       
       
        <AddAssessment open={open} toggleModal={toggleModal} grade={selectedGrade} getAssessmentStructure={getAssessmentStructure} selectedCategory={selectedCategory} totalPercentage={totalPercentage}  />
      

      
        </div>
    
  )
}

export default Assessments
