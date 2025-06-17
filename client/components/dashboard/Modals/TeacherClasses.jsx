
import React, {  useMemo } from 'react'
import swal from 'sweetalert2';
import {
    createColumnHelper,
    flexRender,
    getCoreRowModel,
    useReactTable,
  } from '@tanstack/react-table'
import axios from 'axios';










const columnHelper = createColumnHelper()

export default function TeacherClasses({classes,selectedTeacher,getTeahcers,toggleModal}) {


 const handleDelete = async(id) => {
  
  
    const teacherData = {classId:id,teacherId:selectedTeacher._id}
    console.log("the id is: ",teacherData)
    try {
        toggleModal()
       
        swal.fire({
            title: 'Loading...',
            allowOutsideClick: false,
            allowEscapeKey: false,
            showConfirmButton:false,
            
            iconHtml: '<i class="fa fa-spinner fa-spin font-Poppins "></i>',
            
             
          
          
            });

            
            await axios.put(`${process.env.NEXT_PUBLIC_API_URL}/users/deassign-teacher`, teacherData,{
              withCredentials: true,
            });

            getTeahcers()
            swal.close()
            swal.fire("Success", "Teacher added successfuly.", "success");
        
    } catch (error) {
        swal.fire("Cancelled","something went wrong", "error");
        
    }
  }


  const classesColumn = useMemo(()=>[
    columnHelper.accessor('grade', {
      id: 'grade',
      header: () => 'Grade',
      cell: info => info.getValue(),
      
    }),
    
    columnHelper.accessor('section', {
      header: () => 'Section',
      cell: info => info.getValue(),
      
      
    }),
    columnHelper.accessor('subject', {
      header: () => 'Subject',
      cell: info => info.getValue().name,
      
    }),
   
    
    
  columnHelper.display({
      id: 'action',
      header: () => 'Actions',
       cell: (props) =><button onClick={()=>handleDelete(props.row.original._id)}  className={`bg-[#ee2737]  text-white flex justify-center items-center py-1 px-2 rounded-[10px]`}>Delete</button>,
  }),
  
  ],[])

  const table = useReactTable({
    data:classes || [],
    columns:classesColumn,
    getCoreRowModel: getCoreRowModel(),
  })
  
  



  return (
   
     

<div className="flex flex-col p-4 h-full text-2xl  font-Poppins ">
        
 
        


        {/* fourth */}
        <div className='flex justify-between '>
          <h1 className=" text-[14px] sm:text-[18px] font-Poppins mb-3 ">Teacher Classes</h1>
        
         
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
            className="px-6 py-2 whitespace-nowrap text-sm text-gray-500"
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

    
  );
}
