'use client'
import React from 'react'



const formatDate = (date) => {
  const birthDate = new Date(date);
const options = {
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',

 
  timeZone: 'UTC',
};

const formattedDate = new Intl.DateTimeFormat('en-GB', options).format(birthDate);
return formattedDate;

}









const ReviewAndSubmit = ({user}) => {
console.log(user)
  return (
    <div className='p-3 border mt-3 '>
      <h1 className='text-2xl font-Poppins text-[#0a2a3d] text-center' >Review and Submit</h1>
     
      <div className='flex flex-1 flex-col sm:flex-row justify-between items-start gap-5 '>
        <TextFieldShow  label='First Name' value={user.firstName} />
        <TextFieldShow  label='Middle Name' value={user.middleName} />
        <TextFieldShow  label='Last Name' value={user.lastName} />
        <TextFieldShow  label='Birth Date' value={formatDate(user.birthDate)} />
        <TextFieldShow  label='Gender' value={user.gender} />
        </div>
      
    </div>
  )
}

export default ReviewAndSubmit





const TextFieldShow = ({value,label}) => {
 
return (
  <div className="flex-1  w-full" >
        <h1 className=" text-[14px] sm:text-[18px] font-Poppins mb-3 ">{label}</h1>
        <input
          disabled
         
          value={value}
          className=" p-2 w-full  placeholder:text-sm text-[18px] font-Mont border-[2px]  border-opacity-50  focus:outline-none rounded-lg bg-[#f8f8f6]"
        />
      
        </div>
)
}

