'use client'
import React, { useState,useEffect, useMemo } from 'react'
import axios from 'axios';
import {
  createColumnHelper,
} from '@tanstack/react-table'
import LoadingScreen from '../LoadingScreen';
import VisibilityOutlinedIcon from '@mui/icons-material/VisibilityOutlined';
import swal from 'sweetalert2';
import AddAdmin from './Modals/AddAdmin';
import AdminDetails from './Modals/AdminDetails';
import AppTable from '../common/AppTable';


const columnHelper = createColumnHelper()

const grades=[
  'kg-1','kg-2','kg-3','1','2','3','4','5','6','7','8','9','10','11','12'
]





function Admins({setting}) {
    const [loading,setLoading]=useState(true);
    const [showerror,setShowerror]=useState(false);
    const [sections, setSections] = useState(null);
    const [selectedAdmin,setSelectedAdmin]=useState(null);
    const [open, setOpen] = React.useState(false);
    const [openDetails, setOpenDetails] = React.useState(false);

 

    const [admins, setAdmins] = React.useState([])
    const [gradeOptions, setGradeOptions] = React.useState([]);


    

    const toggleModal = (admin) => {
      if(admin){
        setSelectedAdmin(admin)
      }else{
        setSelectedAdmin(null)
      }
      setOpen(!open);
    }

    const toggleDetailsModal = (admin) => {
      if(admin){
        setSelectedAdmin(admin)
      }else{
        setSelectedAdmin(null)
      }
      setOpenDetails(!openDetails);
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

            getAdmins()
            swal.close()
            swal.fire("Success", "Admin deleted successfuly.", "success");
        
    } catch (error) {

        swal.fire("Cancelled","something went wrong", "error");
        
    }
        
    }

    

    const handleDeleteAdmin = async (id) => {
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

            getAdmins()
            swal.close()
            swal.fire("Success", "Admin deleted successfuly.", "success");
        
    } catch (error) {

        swal.fire("Cancelled","something went wrong", "error");
        
    }
    }

 
   


    const getAdmins = async ()=>{
        axios.get(`${process.env.NEXT_PUBLIC_API_URL}/users?role=admin`,{
            withCredentials:true
        })
             
        .then((response) => {
            const users = response.data.data.users;
            

             setAdmins(users);
             setLoading(false);
         })
        .catch((error) => {
             console.error('Error:', error); // Handle errors
             setShowerror(true);
             setLoading(false);
         });

    }

    useEffect(() => {
       getAdmins()
        // getGradeOptions()
      }, []);

   

const adminsColumn = useMemo(()=>[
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
  columnHelper.accessor('role', {
    header: () => 'Role',
    cell: info => info.getValue(),
    
  }),
  columnHelper.accessor('status', {
    header: () => 'Status',
    cell: info => <span className={`${info.getValue()==='active'?' text-green-600 ':' text-red-500'}`}>{info.getValue()}</span>,
    
  }),

  
  
  
columnHelper.display({
    id: 'edit',
    header: () => <div className='flex justify-center ' >Actions</div>,
     cell: (props) =><div className='flex items-center gap-3 justify-center' >
       <button onClick={()=>{toggleDetailsModal(props.row.original)}}>

<VisibilityOutlinedIcon className='' />
</button>
      <button  onClick={()=>toggleModal(props.row.original)}  className={`bg-[#44e67d]  text-white flex justify-center items-center py-1 px-2 rounded-[10px]`}>Edit</button>
      <button onClick={()=>handleStatusChange(props.row.original._id,props.row.original.status=== 'active'?'inactive':'active')}  className={`${props.row.original.status==='inactive'?'bg-[#14863a]':'bg-[#da6d25]'}  text-white flex justify-center items-center py-1 px-2 rounded-[10px]`}>{props.row.original.status==='active'?'Deactivate':'Activate'}</button>
      <button onClick={()=>handleDeleteAdmin(props.row.original._id)}  className={`bg-[#ee2737]  text-white flex justify-center items-center py-1 px-2 rounded-[10px]`}>Delete</button>
     </div>,
}),


],[sections])


   

if(loading){
  return <LoadingScreen/>
} 
if(showerror){
  return null
}
  return (
   
    
     
     
      <div className='p-4 w-full'>
        
       
      <div className=" w-full md:px-6 font-Montserrat " >
            <h1 className="text-3xl font-semibold font-Roboto" > Admins Management</h1>
            <h1 className="text-lg font-Space flex gap-3 items-center mt-4"><span>Home</span> <span> /</span> <span className="text-light-blue-900" >Admins Management</span></h1>
        </div>
        <div className='w-full font-Space  flex  items-center justify-end px-4'>
            <button  onClick={()=>toggleModal()} className=' text-white bg-[#1976d2] px-2 py-2 rounded-[10px]' >
                    +Add Admin
            </button>

        </div>
        
     
    
        {/* dividing line */}
        <div className='w-full h-[1px] bg-black my-1 opacity-30'></div>
       

        <AppTable
          data={admins || []}
          columns={ adminsColumn}
          enableGlobalFilter={true}
          showClientPagination={true}
          
           />

        
       
       
        {/* <CustomPagination /> */}
       
     {gradeOptions && <AddAdmin open={open} toggleModal={toggleModal} gradeOptions={grades.map(item=>({value:item,label:item}))} getAdmins={getAdmins} selectedAdmin={selectedAdmin} />}
     
     <AdminDetails open={openDetails} toggleModal={toggleDetailsModal} selectedAdmin={selectedAdmin}  />

      
        </div>
    
  )
}

export default Admins
