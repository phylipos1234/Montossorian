'use client'
import React, { useState } from 'react';

import Image from 'next/image';
import axios from 'axios';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function Login() {
const router =useRouter()
      const [userName,setUsername]=useState("");
      const [password,setPassword]=useState("");

      const handleUsernameChange = (e) => {
        setUsername(e.target.value);
        
      };
      const handlePasswordchange = (e) =>{
        setPassword(e.target.value)
        
      };


    const  handleSubmit= (e)=>{
        e.preventDefault();
        const data = {
            userName: userName,
            password: password,
          };
          const url=`${process.env.NEXT_PUBLIC_API_URL}/users/signin`;
          axios.post(url,data,{
            withCredentials:true
          })
            .then((response) => {
              // if(!response.data.data.user.hasChangedPassword){
              //   router.push('/portal/change-password');
              // }else
             
               if(response.data.data.user.status=='inactive'){
                router.push('/portal/pending');
              }
              else{
                router.push('/portal');
              }
    })
            .catch((error) => {
              console.log("error is ",error)
              notify(error?.response?.data?.message?? "An error occured")
     

          })
          
    }

    const notify = (message) => toast.error(message, {
      position: "top-right",
      autoClose: 5000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      theme: "light",
      
      });








  return (
    <div>
       {/* nav bar */}
     <div className='w-full bg-[#fff]  flex justify-between px-4 items-center shadow-md h-20 font-Space '>
     <ToastContainer />
       
      </div>
       <div className=" flex justify-center   w-full   overflow-hidden p-4">
          <div className="relative p-4 h-[84vh] w-[40%] hidden sm:block">
         <Image
           src="/Images/two-students.jpg" 
           alt="Background"
           layout="fill"
           objectFit="cover"
           className="opacity-50 rounded-[10px]"
         />
       </div>
       <div className="flex flex-col justify-center sm:w-[40%] p-4 hw-[30%]  text-2xl font-bold shadow-md ">
       <h1 className='pb-10'>Log in to your account</h1>
        <div className='flex flex-col justify-between gap-3 pb-10'>
        <div className="flex-1  w-full" >
          <h1 className=" text-[14px] sm:text-[18px] font-Poppins mb-3 ">Username</h1>
          <input
            type="text"
            placeholder="username"
            value={userName}
            onChange={handleUsernameChange}
            className=" p-2 w-full  placeholder:text-sm text-[18px] font-Mont border-[2px]  border-opacity-50  focus:outline-none rounded-lg bg-[#f7ffd7]"
          />
          </div>
          <div className="flex-1  w-full" >
          <h1 className=" text-[14px] sm:text-[18px] font-Poppins mb-3 ">Password</h1>
          <input
            type="text"
            placeholder="Password"
            value={password}
            onChange={handlePasswordchange}
            className=" p-2 w-full  placeholder:text-sm text-[18px] font-Mont border-[2px]  border-opacity-50  focus:outline-none rounded-lg bg-[#f7ffd7]"
          />
          </div>
        </div>
        <div className="flex flex-row items-center justify-center gap-2 mt-5">
         <div className="btn-grad flex items-center justify-center my-4 text-center nomd:w-[30vw] nomd:h-[10vw] w-[20vw] h-[4vw]   rounded-lg border border-[#146ee3] bg-dark-blue">
             <button onClick={handleSubmit} className="  flex items-center justify-center text-[1.3vw] nomd:text-[3vw]">
               SUBMIT{" "}
              
             </button>
           </div>
         </div>
       </div>
      
       </div>
    </div>
  )
}

export default Login