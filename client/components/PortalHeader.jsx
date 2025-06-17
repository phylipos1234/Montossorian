import axios from 'axios';
import { useRouter } from 'next/navigation';
import React from 'react'

const PortalHeader = ({setSidebarCollapsed, user}) => {
  const router = useRouter()

  const handleLogout = async() => {
    try {
      const res= await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/users/logout`,{
        withCredentials:true
      });
      router.push('/login')
     
      
    } catch (error) {
      console.log("error loging out: ",error)
    }
  
  
  }


  return (
   <header className={` bg-[#f5f5f5] text-white p-4 shadow-md fixed w-full z-10`}>
   <div className="flex justify-between items-center">
     <div className="flex items-center space-x-3">
       <button 
        //  onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
         className="p-1 rounded-[10px] hover:bg-opacity-20 hover:bg-white"
       >
         ☰
       </button>
       <div className="flex items-center">
         {/* {roleConfig.icon} */}
         <h1 className="ml-2 text-xl font-semibold">
           {user?.role === 'student' ? 'Student Portal' : 
            user?.role === 'teacher' ? 'Teacher Portal' : 
            user?.role === 'admin' ? 'Admin Portal' : 
            user?.role === 'superAdmin' ? 'Super Admin Portal' : 
            user?.role === 'registrar' ? 'Registrar Portal' : 'Dashboard'}
         </h1>
       </div>
     </div>
     <div className="flex items-center space-x-4">
       <span className="hidden sm:inline">{user?.name}</span>
       {/* <button 
         onClick={handleLogout}
         className="px-3 py-1 text-black bg-white bg-opacity-20 rounded-[10px] hover:bg-opacity-30 transition"
       >
         Logout
       </button> */}
       <button
              onClick={handleLogout}
              className="inline-flex items-center px-8 py-2 bg-warm-green text-white rounded-full font-semibold hover:bg-sage transition-all duration-300 transform hover:scale-105"
            >
              Logout
            </button>
     </div>
   </div>
 </header>
  )
}

export default PortalHeader