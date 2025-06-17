'use client';

import Link from 'next/link';
import React from 'react'

const Error = () => {
  return (
    <div className=' w-screen h-screen flex flex-col items-center justify-center'>
        
           
            <div className="">
                <h1 className=' text-3xl text-red-400 font-Poppins'>Oops.. Something went wrong!</h1>
                <p className='text-2xl font-Poppins '>We are working on it </p>
              {/* <img src='/images/error.svg' alt='error' className='w-96 h-96'/> */}
              <Link href='/'>
              <button className='bg-red-500 text-white px-2 py-[2px] rounded-[10px] mt-4'>Go Home</button>
              </Link>
            </div>
        
    </div>
  )
}

export default Error