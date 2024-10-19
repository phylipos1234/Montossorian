"use client";
import React, { useEffect } from "react";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Modal } from "reactstrap";
import { Theme, useTheme } from "@mui/material/styles";
import OutlinedInput from "@mui/material/OutlinedInput";
import InputLabel from "@mui/material/InputLabel";
import MenuItem from "@mui/material/MenuItem";
import FormControl from "@mui/material/FormControl";
import Select, { SelectChangeEvent } from "@mui/material/Select";
import swal from 'sweetalert2';
import CloseIcon from "@mui/icons-material/Close";

import "bootstrap/dist/css/bootstrap.min.css";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";

import * as yup from "yup";
import axios from "axios";
import { toast, ToastContainer } from "react-toastify";

const schema = yup.object().shape({
    name: yup
      .string()
      .trim()
      .min(2, "Name must be at least 2 characters")
      .max(50, "Name must be at most 50 characters")
      .required("Name is required"),
    percentage: yup.number().required("Percentage is required")
    .transform((value) => (isNaN(value) ? undefined : value))
    .nullable()
    .min(1, "Percentage must be at least 1")
    .max(100, "Percentage must be at most 100"),
    
  });

  
  const AddAssessment = ({open,toggleModal,grade,getAssessmentStructure,selectedCategory,totalPercentage}) => {
    
   

    const {
        register,
        handleSubmit,
        setValue,
        reset,
        trigger,
        formState: { errors, isLoading, isValid },
      } = useForm({
        resolver: yupResolver(schema),
        mode: "onChange",
      });

      useEffect(() => {
        if(selectedCategory){
            reset(selectedCategory)
        }
        }, [selectedCategory])


    const handleChangePercentage = (e) => {
        const value = e.target.value;
        const numValue = Number(value);
        const total=selectedCategory?(totalPercentage-selectedCategory.percentage):totalPercentage
        if (((numValue+total)) > 100) {
          toast.error("Total percentage cannot exceed 100");
          setValue("percentage", 100 - totalPercentage);
          
        }else{
          setValue("percentage", value)
        }
        
        trigger("percentage");
      };

      



  const onSubmit = async(data) => {
    const {name, percentage} = data
    try {
        toggleModal()
       
        swal.fire({
            title: 'Loading...',
            allowOutsideClick: false,
            allowEscapeKey: false,
            showConfirmButton:false,
            
            iconHtml: '<i class="fa fa-spinner fa-spin font-Poppins "></i>',
            
             
          
          
            });


            if(selectedCategory){
                await axios.put(`${process.env.NEXT_PUBLIC_API_URL}/assessments/category/${selectedCategory._id}`, {
                    newName:name,
                    newPercentage:percentage,
                    grade
                },{
                    withCredentials: true
                });

            }else{

           await axios.post(`${process.env.NEXT_PUBLIC_API_URL}/assessments/category`, {
                name,
                percentage,
                grade
            },{
                withCredentials: true
            });

        }

            reset()
            getAssessmentStructure()
            swal.close()
            swal.fire("Success", "Changes saved successfuly.", "success");
        
    } catch (error) {
        swal.fire("Cancelled","something went wrong", "error");
        
    }

  };
 

  return (
    <Modal
      centered
      size="lg"
      isOpen={open}
      toggleModal={toggleModal}
      className=" "
    >
      <div className="flex flex-col p-4 h-full text-2xl  font-Poppins ">
      <ToastContainer />
        <div className="flex justify-end items-center ">
          <CloseIcon
            className="w-10 h-10 hover:cursor-pointer"
            onClick={()=>{
                toggleModal()
                reset()
            }
            }
          />
        </div>
        <h1 className=" border-b font-Space">Add Assessment</h1>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          {/* first name */}

          <div className="flex flex-col sm:flex-row justify-between gap-5 pb-4">
            <div className="flex-1  w-full">
              <h1 className=" text-[14px] sm:text-[18px] font-Poppins mb-3 ">
                Assessment Name
              </h1>
              <input
                type="text"
                placeholder="Midterm Exam"
                {...register("name")}
                className=" p-2 w-full  placeholder:text-sm text-[18px] font-Mont border-[2px]  border-opacity-50  focus:outline-none rounded-lg bg-[#f7ffd7]"
              />
              {errors.name && (
                <p className="text-red-500 text-sm">{errors.name.message}</p>
              )}
            </div>
          </div>

          <div className="flex flex-col sm:flex-row justify-between gap-5 pb-4">
            <div className="flex-1  w-full">
              <h1 className=" text-[14px] sm:text-[18px] font-Poppins mb-3 ">
                Percentage Value(%)
              </h1>
              <input
                type="number"
                placeholder="10"
                {...register("percentage")}
                onChange={handleChangePercentage}
                className=" p-2 w-full  placeholder:text-sm text-[18px] font-Mont border-[2px]  border-opacity-50  focus:outline-none rounded-lg bg-[#f7ffd7]"
              />
              {errors.percentage && (
                <p className="text-red-500 text-sm">{errors.percentage.message}</p>
              )}
            </div>
          </div>

          <div className="flex flex-row items-center justify-center gap-2 mt-5">
            <button
              disabled={!isValid}
              type="submit"
              className={
                " bg-blue-700 text-white px-3 min-w-40 rounded-lg py-2 flex items-center  justify-center text-lg  disabled:opacity-30 disabled:cursor-not-allowed"
              }
            >
              Add
            </button>
          </div>
        </form>
      </div>
    </Modal>
  );
  }
  
  export default AddAssessment