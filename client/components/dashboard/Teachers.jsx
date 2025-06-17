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
import swal from 'sweetalert2';
import CustomPagination from './CustomPagination';
import SearchItems from './SearchItem';
import AddTeacher from './Modals/AddTeacher';
import AssignClasses from './Modals/AssignClasses';
import AssignHomeRoomSection from './Modals/AssignHomeRoomSection';


const columnHelper = createColumnHelper()


const filterGradeOptions = (grades,adminGrades)=>{
  const result  = grades.filter(item=>adminGrades.includes(item.grade))
  return result
}


function Teachers({user,setting}) {
    const [grade,setGrade]=useState(10);
    const [loading,setLoading]=useState(true);
    const [showerror,setShowerror]=useState(false);
    const [sections, setSections] = useState(null);
    const [selectedTeacher,setSelectedTeacher]=useState(null);
    const [open, setOpen] = React.useState(false);
    const [open1, setOpen1] = React.useState(false);
    const [open2, setOpen2] = React.useState(false);
  const toggleModal = () => setOpen(!open);

 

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

    const toggleModal2 = (teacher) => {
      if(teacher){
        setSelectedTeacher(teacher)
      }else{
        setSelectedTeacher(null)
      }
     
      setOpen2(!open2);
      
    }


    const doDelete = async(id) => {
      try {
       
        swal.fire({
            title: 'Loading...',
            allowOutsideClick: false,
            allowEscapeKey: false,
            showConfirmButton:false,
            
            iconHtml: '<i class="fa fa-spinner fa-spin font-Poppins "></i>',
            
             
          
          
            });
            await axios.delete(`${process.env.NEXT_PUBLIC_API_URL}/users/${id}`,{
              withCredentials: true,
            });

            getTeahcers()
            swal.close()
            swal.fire("Success", "Teacher delted successfuly.", "success");
        
    } catch (error) {

        swal.fire("Cancelled","something went wrong", "error");
        
    }
        
    }

    const handleStatusChange = async (id,status) => {
      try {
       
        swal.fire({
            title: 'Loading...',
            allowOutsideClick: false,
            allowEscapeKey: false,
            showConfirmButton:false,
            
            iconHtml: '<i class="fa fa-spinner fa-spin font-Poppins "></i>',
            
             
          
          
            });
            await axios.put(`${process.env.NEXT_PUBLIC_API_URL}/users/${id}/status`,{
              status
            },{
              withCredentials: true,
            });

           getTeahcers()
            swal.close()
            swal.fire("Success", "Status changed successfuly.", "success");
        
    } catch (error) {

        swal.fire("Cancelled","something went wrong", "error");
        
    }
    }

    const handleDeleteTeacher = async (id) => {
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


    

    const getGradeOptions = async () => {
      try {
      
        const response = await axios(`${process.env.NEXT_PUBLIC_API_URL}/courses/grades?year=${setting.calendarYear}`,{
          withCredentials:true
        });

        const grades = response.data.data;
       
        const filteredGrades =  user.role === 'admin'?filterGradeOptions(grades,user.adminGrades):grades
      
        setGradeOptions(filteredGrades);
       
        
      } catch (error) {
        
          setShowerror(true);
      }
    };

 
    const getTeahcers = async ()=>{
        axios.get(`${process.env.NEXT_PUBLIC_API_URL}/users?role=teacher`,{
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
       getGradeOptions()
      
      }, []);

   
      

      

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
    header: () => 'HomeRoom Section',
    cell: info => <HomeRoomCell teacher={info.row.original} toggleModal={toggleModal1} />,
    
  }),
  columnHelper.accessor('classes', {
    header: () => 'Classes',
    cell: info =>  <button onClick={()=>toggleModal2(info.row.original)} className='bg-[#232a32] font-Montserrat px-3 text-white  py-1 rounded-[10px]'>View</button>,
    
  }),
  columnHelper.accessor('status', {
    header: () => 'Status',
    cell: info => <span className={`${info.getValue()==='active'?' text-green-600 ':' text-red-500'}`}>{info.getValue()}</span>,
    
  }),
  
  
columnHelper.display({
    id: 'delete',
    header: () => 'Actions',
     cell: (props) =><div className='flex items-center gap-3' >
       <button onClick={()=>handleStatusChange(props.row.original._id,props.row.original.status=== 'active'?'inactive':'active')}  className={`${props.row.original.status==='inactive'?'bg-[#14863a]':'bg-[#da6d25]'}  text-white flex justify-center items-center py-1 px-2 rounded-[10px]`}>{props.row.original.status==='active'?'Deactivate':'Activate'}</button>
      <button onClick={()=>handleDeleteTeacher(props.row.original._id)}  className={`bg-[#ee2737]  text-white flex justify-center items-center py-1 px-2 rounded-[10px]`}>Delete</button>
     </div>,
}),

],[sections])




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
            <button  onClick={toggleModal} className=' text-white bg-[#1976d2] px-2 py-2 rounded-[10px]' >
                    +Add Teacher
            </button>

        </div>
        
       <div className="flex flex-col gap-3 md:flex-row items-center justify-end w-full mt-4 py-3">
       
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

      <AssignHomeRoomSection open={open1} toggleModal={toggleModal1} gradeOptions={gradeOptions} selectedTeacher={selectedTeacher} getTeahcers={getTeahcers} />


   
      
      {selectedTeacher &&  <AssignClasses open={open2} toggleModal={toggleModal2} gradeOptions={gradeOptions} selectedTeacher={selectedTeacher} getTeahcers={getTeahcers} />}
     
      
     

      
        </div>
    
  )
}

export default Teachers



const HomeRoomCell = ({teacher,toggleModal})=>{
  return <div className='flex items-end gap-3' >
    {teacher.isHomeRoom && teacher.homeroomFor && <span className='text-lg' >{teacher.homeroomFor.grade} {teacher.homeroomFor.section}</span>}
    {teacher.isHomeRoom?<button onClick={()=>toggleModal(teacher,'homeroom')} className='bg-[#eae17c] font-Montserrat px-3 text-white  py-1 rounded-[10px]'>Edit</button>:<button onClick={()=>toggleModal(teacher,'homeroom')} className='bg-[#232a32] font-Montserrat px-3 text-white  py-1 rounded-[10px]'>Assign</button>
    }
  </div>
}