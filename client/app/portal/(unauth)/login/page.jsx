"use client"

// import Navbar from '@/components/Navbar'
import React, { useState } from 'react'
import { User } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { useRouter } from 'next/navigation'
import axios from 'axios';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { useForm } from "react-hook-form";
import Link from 'next/link'


const schema = yup.object().shape({
  username: yup
    .string()
    .required("Username is required"),
    

  password: yup
    .string()
    .min(6, "Password must be at least 6 characters long")
    .max(20, "Password must not exceed 20 characters")
    .required("Password is required"),
    
});


function page() {

   

    const router =useRouter()
      const [username,setUsername]=useState("");
      const [password,setPassword]=useState("");

      const handleUsernameChange = (e) => {
        setUsername(e.target.value);
        
      };
      const handlePasswordchange = (e) =>{
        setPassword(e.target.value)
        
      };

      const {
        register,
        handleSubmit,
        trigger,
        formState: { errors,isValid,isSubmitting },
      } = useForm({
        resolver: yupResolver(schema),
        mode:'onChange'
      });


    const  onSubmit= (data)=>{
        
        const payoad = {
            userName: data.username,
            password: data.password,
          };
          const url=`${process.env.NEXT_PUBLIC_API_URL}/users/signin`;
          axios.post(url,payoad,{
            withCredentials:true
          })
            .then((response) => {
              if(!response.data.data.user.hasChangedPassword){
                router.push('/portal/change-password');
              }else
             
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
    <div className="min-h-screen pt-16 flex items-center justify-center gradient-bg">
      <div className="max-w-md w-full mx-4">
        <Card className="shadow-2xl">
          <CardHeader className="text-center pb-6">
            <div className="mx-auto w-16 h-16 bg-warm-green rounded-full flex items-center justify-center mb-4">
              <User className="h-8 w-8 text-white" />
            </div>
            <CardTitle className="text-2xl font-bold text-gray-800">Portal Login</CardTitle>
            <p className="text-gray-600">Enter username and password</p>
          </CardHeader>
          <CardContent>
            <form  onSubmit={handleSubmit(onSubmit)}  className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Username</label>
                <input
                  type="texts"
                 {...register("username")}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-warm-green focus:border-transparent transition-all duration-300"
                  placeholder="username"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
                <input
                  type="text"
                  {...register("password")}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-warm-green focus:border-transparent transition-all duration-300"
                  placeholder="••••••••"
                />
              </div>
              <Button
                type="submit"
                disabled={!isValid || isSubmitting}
                className="w-full bg-warm-green hover:bg-sage text-white font-semibold py-3 rounded-lg transition-all duration-300"
              >
                {isSubmitting?"Loading..." :"Sign In"}
              </Button>
            </form>
            <div className="mt-6 text-center">
              {/* <a href="#" className="text-warm-green hover:text-sage transition-colors duration-300">
                Forgot your password?
              </a> */}
              <Link
                  href="/portal/forgot-password"
                  className="text-warm-green hover:text-sage transition-colors duration-300"
                >
                   Forgot your password?
                </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

export default page