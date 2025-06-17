
import Image from 'next/image'
import React,{useState,useEffect} from 'react'

const Profile = ({profiledata}) => {
 

  return (
    <div className='bg-[#fdfcfa] w-full  pxs-8' >
      {/* content */}
      <h1 className=' font-Space text-3xl font-semibold w-full text-center ' >Welcome back : {profiledata.firstName+ " " +profiledata.lastName}</h1>
      <div className='  mt-3'>
        <div className='flex  shadow-sm p-6 bg-slate-100 w-full '>
           
            <Image src='/Images/profile-pic.webp' alt='iuser' width={200} height={200} />
            {/* <p className='mt-3 font-Montserrat'>Degsew  Abebaw</p> */}
            {/* <button>Update Profile</button> */}
            <div className='shadow-sm p-6 bg-slate-100 w-full font-Space  text-xl'>
           
              
                <p><span className=' font-semibold'>Full Name</span>: {profiledata.firstName+ " " +profiledata.lastName}</p>
               {profiledata.role !=="student" && <p><span className=' font-semibold'>Phone</span>: {profiledata.phone}</p>}
                {profiledata.role !=="student" && <p><span className=' font-semibold'>Email</span>:{profiledata.email}</p>}
                {profiledata.role ==="student" && <p><span className=' font-semibold'>Grade</span>: {profiledata.grade}</p>}
                {profiledata.role ==="student" && <p><span className=' font-semibold'>Section</span>:{profiledata.section}</p>}
                <p><span className=' font-semibold'>Role</span>: {profiledata.role}</p>
             
                
          
           
            <button className=' bg-green-500 p-1 font-Poppins text-white rounded-md' >Update Profile</button>
            
       </div>
        </div>
      
            
      </div>
    </div>
  )
}

export default Profile