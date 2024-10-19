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


const schema = yup.object().shape({
  teacher: yup
    .string()
    .required("Please select teacher to proceed"),
 
});



export default function AssignHomeroom({ open, toggleModal,teachers ,selectedSection,getSections}) {
  const [selectedGrade, setSelectedGrade] = React.useState(null);
  
  console.log("the selected section is ",selectedSection)
  const handleGradeChange = (event) => {
    const {
      target: { value },
    } = event;
    setSelectedGrade(value);
  };

  const router = useRouter();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isLoading, isValid },
  } = useForm({
    resolver: yupResolver(schema),
    mode: "onChange",
  });


  const onSubmit = async(data) => {

    try {
        toggleModal()
        reset()
        swal.fire({
            title: 'Loading...',
            allowOutsideClick: false,
            allowEscapeKey: false,
            showConfirmButton:false,
            
            iconHtml: '<i class="fa fa-spinner fa-spin font-Poppins "></i>',
            
             
          
          
            });

         
            const response = await axios.post(`${process.env.NEXT_PUBLIC_API_URL}/courses/assign-homeroom`, {...data,section:selectedSection.id,gradeId:selectedSection.gradeId});
            getSections()
            swal.close()
            swal.fire("Success", "Course added successfuly.", "success");
        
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
        <div className="flex justify-end items-center ">
          <CloseIcon
            className="w-10 h-10 hover:cursor-pointer"
            onClick={()=>toggleModal()}
          />
        </div>
        <h1 className=" border-b font-Space">Assing Homeroom teacher</h1>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      

          {/* second */}
          <div className=" ">
            <h1 className=" text-[14px] sm:text-[18px] font-Poppins mb-3 ">
              Classes
            </h1>
            <div className="flex-1  flex  flex-col sm:flex-row justify-between items-center gap-4 mt-3 w-full">
              <FormControl sx={{ m: 1, width: "100%" }}>
                <InputLabel id="demo-multiple-name-label">Teachers</InputLabel>
                <Select
                  labelId="demo-multiple-name-label"
                  id="demo-multiple-name"
                  {...register("teacher")}
                  input={<OutlinedInput label="Grade" />}
                >
                  {teachers.map((teacher) => (
                    <MenuItem key={teacher._id} value={teacher._id}>
                      {`${teacher.firstName} ${teacher.middleName} ${teacher.lastName}`}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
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
              Create{" "}
            </button>
          </div>
        </form>
      </div>
    </Modal>
  );
}
