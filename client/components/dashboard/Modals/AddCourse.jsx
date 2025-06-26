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

const ITEM_HEIGHT = 48;
const ITEM_PADDING_TOP = 8;
const MenuProps = {
  PaperProps: {
    style: {
      maxHeight: ITEM_HEIGHT * 4.5 + ITEM_PADDING_TOP,
      width: 250,
    },
  },
};

const style = {
  transform: "translate(-50%, -50%)",
  width: 800,
  height: 500,
  bgcolor: "background.paper",
  border: "1px solid #000",

  borderRadius: 6,
  boxShadow: 24,

  p: 4,
};

const schema = yup.object().shape({
  name: yup
    .string()
    .trim()
    .min(2, "Subject name must be at least 2 characters")
    .max(50, "Subject name must be at most 50 characters")
    .required("Subject name is required"),
  grade: yup.string().required("Grade is required"),
});



export default function AddCourse({ open,setting, toggleModal,gradeOptions,getCourses }) {
  const [selectedGrade, setSelectedGrade] = React.useState(null);
  
 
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

  const [profilePic, setProfilePic] = useState(null);

  const onSubmit = async(data) => {
    console.log("data", data);
    // return;
    try {
        toggleModal()
        swal.fire({
            title: 'Loading...',
            allowOutsideClick: false,
            allowEscapeKey: false,
            showConfirmButton:false,
            
            iconHtml: '<i class="fa fa-spinner fa-spin font-Poppins "></i>',
            
             
          
          
            });


            const response = await axios.post(`${process.env.NEXT_PUBLIC_API_URL}/courses/add-course`, data,{
                withCredentials: true,
                
            });
            getCourses()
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
            onClick={toggleModal}
          />
        </div>
        <h1 className=" border-b font-Space">Add New Course</h1>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          {/* first name */}

          <div className="flex flex-col sm:flex-row justify-between gap-5 pb-4">
            <div className="flex-1  w-full">
              <h1 className=" text-[14px] sm:text-[18px] font-Poppins mb-3 ">
                Subject Name
              </h1>
              <input
                type="text"
                placeholder="Biology for grade 7"
                {...register("name")}
                className=" p-2 w-full  placeholder:text-sm text-[18px] font-Mont border-[2px]  border-opacity-50  focus:outline-none rounded-lg bg-[#f7ffd7]"
              />
              {errors.name && (
                <p className="text-red-500 text-sm">{errors.name.message}</p>
              )}
            </div>
          </div>

          {/* second */}
          <div className=" ">
            <h1 className=" text-[14px] sm:text-[18px] font-Poppins mb-3 ">
              Grade
            </h1>
            <div className="flex-1  flex  flex-col sm:flex-row justify-between items-center gap-4 mt-3 w-full">
              <FormControl sx={{ m: 1, width: "100%" }}>
                <InputLabel id="demo-multiple-name-label">Grade</InputLabel>
                <Select
                  labelId="demo-multiple-name-label"
                  id="demo-multiple-name"
                  {...register("grade")}
                  input={<OutlinedInput label="Grade" />}
                >
                  {gradeOptions.map((grade) => (
                    <MenuItem key={grade} value={grade}>
                      {grade}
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
