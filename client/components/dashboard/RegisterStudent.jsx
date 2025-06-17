'use client'
import React from 'react'
import Image from 'next/image';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

const RegisterStudent = () => {
    const router= useRouter()
    const [formData, setFormData] = useState({
        firstName: '',
        lastName:'',
        email: '',
        password: '',
        confirmPassword: '',
        phone:'',
        grade:'',
        birthDate:'',
        gender:'',
        userName:''
      });

      const handleChange = (e) => {
        const { id, value } = e.target;
        setFormData({ ...formData, [id]: value });
        console.log(`The id of the current input: ${id}`);
      };
      const handleSubmit = (e) => {
        e.preventDefault();
        // Handle form submission
        
            fetch(`${process.env.NEXT_PUBLIC_API_URL}/users/signup`, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json', // Specify content type
              // Add any other headers you need here
            },
            body: JSON.stringify(formData), // Convert data object to JSON string
          })
            .then((response) => {
              if (!response.ok) {
                throw new Error('Network response was not ok');
              }
              // navigate to login
              console.log("succsefully registerd")
              router.push("/login")
               
            })
            .catch((error) => {
              console.error('Error:', error); // Handle errors
            });
        };
  return (
    <div className="grid grid-cols-2 mt-20 w-full h-full  overflow-hidden">
    <div className="flex flex-col p-4 h-full mt-20 text-2xl font-bold ">
        
     <h1 className='pb-10'>create your account</h1>
     <div className='flex justify-between gap-5 pb-10'>
        <div className='flex flex-col'>
        <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="username">
            firstname*
          </label>
          <input
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            id="firstName"
            type="text"
            value={formData.firstName}
          onChange={handleChange}
            placeholder="Username"
          />
        </div>
        <div className='flex flex-col'>
        <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="username">
            lastname*
          </label>
          <input
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            id="lastName"
            type="text"
            value={formData.lastName}
            onChange={handleChange}
            placeholder="lasttime"
          />
        </div>
     </div>
     <div className='flex justify-between gap-4 '>
        <div className='flex flex-col'>
        <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="username">
            Email*
          </label>
          <input
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            id="email"
            type="text"
            value={formData.email}
            onChange={handleChange}
            placeholder="Email"
          />
        </div>
        <div className='flex flex-col'>
        <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="username">
            phone number*
          </label>
          <input
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            id="phone"
            type="text"
            value={formData.phone}
            onChange={handleChange}
            placeholder="phone number"
          />
        </div>
     </div>
     <div className='flex justify-between gap-4 pt-10'>
        <div className='flex flex-col'>
        <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="username">
            password*
          </label>
          <input
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            id="password"
            type="text"
            value={formData.password}
            onChange={handleChange}
            placeholder="Email"
          />
        </div>
        <div className='flex flex-col'>
        <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="username">
            password confirmation*
          </label>
          <input
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            id="confirmPassword"
            type="text"
            value={formData.confirmPassword}
            onChange={handleChange}
            placeholder="phone number"
          />
        </div>
     </div>
     <div className='flex justify-between gap-4 pt-10'>
        <div className='flex flex-col'>
        <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="username">
            grade*
          </label>
          <input
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            id="grade"
            type="text"
            value={formData.grade}
            onChange={handleChange}
            placeholder="Grade"
          />
        </div>
        <div className='flex flex-col '>
        <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="username">
            year of birth*
          </label>
          <input
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            id="birthDate"
            type="text"
            value={formData.birthDate}
            onChange={handleChange}
            placeholder="Year of birth"
          />
        </div>
        <div className='flex flex-col'>
        <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="username">
            gender*
          </label>
          <input
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            id="gender"
            type="text"
            value={formData.gender}
            onChange={handleChange}
            placeholder="gender"
          />
        </div>
        <div className='flex flex-col'>
        <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="username">
            userName*
          </label>
          <input
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            id="userName"
            type="text"
            value={formData.userName}
            onChange={handleChange}
            placeholder="userName"
          />
        </div>
     </div>
     <div className="flex flex-row items-center justify-center gap-2 mt-5">
      <div className="btn-grad flex items-center justify-center my-4 text-center nomd:w-[30vw] nomd:h-[10vw] w-[20vw] h-[4vw]   rounded-lg border border-[#146ee3] bg-dark-blue">
          <button onClick={handleSubmit} className="  flex items-center justify-center text-[1.3vw] nomd:text-[3vw]">
            SUBMIT{" "}
            {/* <span className="pl-4 flex-shrink-0">
              <FaArrowRight width={100} />
            </span> */}
          </button>
        </div>
      </div>
    </div>
    {/* <div className="relative p-4 h-screen w-full ">
      <Image
        src="/Images/two-students.jpg" // Ensure the path starts with a slash (/) if the image is in the public directory
        alt="Background"
        layout="fill"
        objectFit="cover"
        className="opacity-50"
      />
    </div> */}
  </div>
  )
}

export default RegisterStudent