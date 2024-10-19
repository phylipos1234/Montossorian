import Navbar from '@/componets/Navbar'
import Link from 'next/link'
import React from 'react'

const page = () => {
  return (
   <div>
    <Navbar/>
     <div className=" mx-auto bg-[#E5F1F7] w-full sm:w-1/2 p-8 rounded-lg shadow-lg font-Poppins mt-24">
      
      <h1 className="text-2xl  font-bold text-[#FFA500] mb-4">Account in Pending State</h1>
      
      
      <h2 className="text-lg font-medium text-gray-700 mb-2">
        Thank you for registering with us. Your account is pending, please wait for confirmation.
      </h2>
      <p className="text-gray-600 mb-4">
        Please check your/parent email for the account status.
      </p>
     
  
      <div className="flex justify-between">
      <Link href="/login">
        <button className="bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500">
          Login
        </button>
        </Link>
         <Link href="/">
        <button className="bg-gray-600 text-white py-2 px-4 rounded-lg hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-gray-500">
          Home
        </button>
        </Link>
      </div>
    </div>
   </div>
  )
}

export default page