import React from 'react'
import { useFormContext } from 'react-hook-form'

const SelectCustom = ({name,label,options}) => {
    const {register,formState:{errors}}= useFormContext()
  return (
    <div className="flex-1  w-full" >
    <h1 className=" text-[14px] sm:text-[18px] font-Poppins mb-3 ">{label}</h1>
    <select {...register(name)} 
      className=" p-[12px] w-full  placeholder:text-sm text-[18px] font-Mont border-[2px]  border-opacity-50  focus:outline-none rounded-lg bg-[#f8f8f6]">
      {
        options.map((item,index)=>{
          return <option value={item} key={index}>{item}</option>
        }
        )
      }
  
      </select>
      {errors[name] && <p className="text-red-500 text-sm">{errors[name].message}</p>}
    </div>
  )
}

export default SelectCustom