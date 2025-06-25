import { usePortal } from '@/context/PortalContext';
import axios from 'axios';
import { MenuIcon } from 'lucide-react';
import { useRouter } from 'next/navigation';
import React from 'react'

const PortalHeader = () => {
  const router = useRouter()

   const {
      sidebarCollapsed,
      setSidebarCollapsed,
    } = usePortal()

  const handleLogout = async() => {
    try {
      const res= await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/users/logout`,{
        withCredentials:true
      });
      router.push('/portal/login')
     
      
    } catch (error) {
      console.log("error loging out: ",error)
    }
  
  
  }


  return (
   <header className={` bg-[#f5f5f5] text-white p-4 shadow-md fixed top-0 w-full z-10`}>
   <div className="flex justify-between items-center">
   <button
            onClick={() => {
              setSidebarCollapsed(!sidebarCollapsed);
              // setExpanded((curr) => !curr)
            }}
            className="p-1.5 rounded-lg text-black"
          >
             <MenuIcon className='text-black' /> 
          </button>
    
      
       <button
              onClick={handleLogout}
              className="inline-flex items-center px-8 py-2 bg-warm-green text-white rounded-full font-semibold hover:bg-sage transition-all duration-300 transform hover:scale-105"
            >
              Logout
            </button>
 
   </div>
 </header>
  )
}

export default PortalHeader