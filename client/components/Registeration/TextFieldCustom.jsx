import React from 'react'
import { useFormContext } from 'react-hook-form'

const TextFieldCustom = ({name,label,type}) => {
    const { register, formState: { errors } } = useFormContext()
  return (
    <div className="flex-1  w-full" >
          <h1 className=" text-[14px] sm:text-[18px] font-Poppins mb-3 ">{label}</h1>
          <input
            type={type}
            placeholder={label}
            {...register(name)}
            className=" p-2 w-full  placeholder:text-sm text-[18px] font-Mont border-[2px]  border-opacity-50  focus:outline-none rounded-lg bg-[#f8f8f6]"
          />
          {errors[name] && <p className="text-red-500 text-sm">{errors[name].message}</p>}
          </div>
  )
}

export default TextFieldCustom