"use client";
import React, { useEffect } from "react";

import { Modal } from "reactstrap";
import InputLabel from "@mui/material/InputLabel";
import MenuItem from "@mui/material/MenuItem";
import FormControl from "@mui/material/FormControl";
import Select from "@mui/material/Select";

import swal from 'sweetalert2';
import CloseIcon from "@mui/icons-material/Close";

import "bootstrap/dist/css/bootstrap.min.css";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";

import * as yup from "yup";
import {  ToastContainer } from "react-toastify";

const schema = yup.object().shape({
    conduct: yup
      .string()
      .trim()
      
      .required("Conduct is required"),
    absentDays: yup
      .number()
      .integer()
      .positive()
      .required("Absent days is required"),
      remark: yup
      .string()
      .trim()
      .min(2, "Remark must be at least 2 characters")
      .max(50, "Remark must be at most 50 characters")
      .required("Remark is required"),
    
  });

  
  const PostRemark = ({open,toggleModal,user,selectedStudent,postStudentRemark,remark}) => {
    const [hasChanged, setHasChanged] = React.useState(false);
    const [newRemark, setNewRemark] = React.useState(false);
   

    const {
        register,
        handleSubmit,
        setValue,
        reset,
        trigger,
        watch,
        formState: { errors, isLoading, isValid },
      } = useForm({
        resolver: yupResolver(schema),
        mode: "onChange",
      });

      
      let watchConduct = watch("conduct", "");
      let watchRemark = watch("remark", "");
      let watchAbsentDays = watch("absentDays", "");


      useEffect(() => {
       
        if(remark){
            
            const hasConductChanged = watchConduct !== remark.conduct;
            const hasRemarkChanged = watchRemark !== remark.remark;
            const hasAbsentDaysChanged = watchAbsentDays !== remark.absentDays;
            setHasChanged(hasConductChanged || hasRemarkChanged || hasAbsentDaysChanged );
        }else{
          setHasChanged(true)
        }
      }, [watchConduct, watchRemark,watchAbsentDays]);

      useEffect(() => {
        if(!remark){
          setNewRemark(true)
      }
        setValue("conduct", remark?remark.conduct:"");
        setValue("remark", remark?remark.remark:"");
        setValue("absentDays", remark?remark.absentDays:"");
      }, [remark]);

      


   

      


  const onSubmit = async(data) => {
    const {conduct, remark,absentDays} = data
    try {
        toggleModal()
       
        swal.fire({
            title: 'Loading...',
            allowOutsideClick: false,
            allowEscapeKey: false,
            showConfirmButton:false,
            
            iconHtml: '<i class="fa fa-spinner fa-spin font-Poppins "></i>',
            
             
          
          
            });

            postStudentRemark(selectedStudent._id,conduct,remark,absentDays)
           

            reset()
           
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
        <h1 className=" border-b font-Space">Add Conduct and Remark</h1>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          

          <div className="flex flex-col sm:flex-row justify-between gap-5 pb-4">
            <div className="flex-1  w-full">
             
              <FormControl sx={{ m: 1, width: "100%" }}>
                <InputLabel id="conduct">Conduct</InputLabel>
                <Select
                  disabled={user.role !== "teacher"}
                  labelId="conduct"
                  value={watchConduct}
                  {...register("conduct")}
                  
                >
                  {['A','B','C','D','F'].map((item) => (
                    <MenuItem key={item} value={item}>
                      {item}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
              {errors.conduct && (
                <p className="text-red-500 text-sm">{errors.conduct.message}</p>
              )}
            </div>
          </div>

          <div>
          <div className="flex-1  w-full" >
          <h1 className=" text-[14px] sm:text-[18px] font-Poppins mb-3 ">Absent days</h1>
          <input
            type="text"
            disabled={user.role !== "teacher"}
            placeholder="10"
            {...register("absentDays")}
            
            className=" p-2 w-full  placeholder:text-sm text-[18px] font-Mont border-[2px]  border-opacity-50  focus:outline-none rounded-lg bg-[#f4f5f0]"
          />
          {errors.absentDays && (
                <p className="text-red-500 text-sm">{errors.absentDays.message}</p>
              ) }
          </div>
          </div>

        

          <div className="flex flex-col sm:flex-row justify-between gap-5 pb-4">
            <div className="flex-1  w-full">
              <h1 className=" text-[14px] sm:text-[18px] font-Poppins mb-3 ">
                Remark
              </h1>
             

              <textarea disabled={user.role !== "teacher"} value={watchRemark} {...register("remark")}
                className=" p-2 w-full  h-56 placeholder:text-sm text-[18px] font-Mont border-[2px]  border-opacity-50  focus:outline-none rounded-lg bg-[#f4f5f0]"

               >

              </textarea>
              {errors.remark && (
                <p className="text-red-500 text-sm">{errors.remark.message}</p>
              )}
            </div>
          </div>

          <div className="flex flex-row items-center justify-center gap-2 mt-5">
            <button
              hidden={user.role !== "teacher"}
              disabled={!isValid || !hasChanged}
              type="submit"
              className={
                " bg-blue-700 text-white px-3 min-w-40 rounded-lg py-2 flex items-center  justify-center text-lg  disabled:opacity-30 disabled:cursor-not-allowed"
              }
            >
              {remark?'Update':'Add'}
            </button>
          </div>
        </form>
      </div>
    </Modal>
  );
  }
  
  export default PostRemark