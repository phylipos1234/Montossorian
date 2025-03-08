

'use client'
import React, { use, useEffect } from 'react'
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import {  Modal} from 'reactstrap';
import swal from 'sweetalert2';
import CloseIcon from '@mui/icons-material/Close';

import 'bootstrap/dist/css/bootstrap.min.css';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import Select from "react-select";
import * as yup from 'yup';
import axios from 'axios';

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


     
const schema = yup.object().shape({
  firstName: yup
    .string()
    .trim()
    .min(2, 'First name must be at least 2 characters')
    .max(50, 'First name must be at most 50 characters')
    .required('First name is required'),
  middleName: yup
    .string()
    .trim()
    .min(2, 'Middle name must be at least 2 characters')
    .max(50, 'Middle name must be at most 50 characters')
    .required('Middle name is required'),
  lastName: yup
    .string()
    .trim()
    .min(2, 'Last name must be at least 2 characters')
    .max(50, 'Last name must be at most 50 characters')
    .required('Last name is required'),
  email: yup
    .string()
    .email('Invalid email format')
    .required('Email is required'),
    age: yup
    .number()
    .min(18, 'You must be at least 18 years old')
    .max(100, 'You must be at most 100 years old')
    .required('Age is required'),
    
    
  phone: yup
    .string()
    // .matches(/^[0-9]{10,15}$/, 'Phone number must be between 10 to 15 digits')
    .required('Phone number is required'),

  gender: yup
    .string()
    .oneOf(['Male', 'Female'], 'Invalid gender')
    .required('Gender is required'),
    
    
    
});





const sections = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L', 'M', 'N', 'O', 'P', 'Q', 'R', 'S', 'T'];
// const allSections = grades.map(grade => sections.map(section => `${grade}-${section}`)).flat();

// const allSections = grades.map(grade => sections.slice(0, grade.sections).map(section => `${grade.grade}-${section}`)).flat();
const grades=[
  'kg-1','kg-2','1','2','3','4','5','6','7','8','9','10','11','12'
]
const getSelectedGrades =(options) =>{
  const opts= grades.filter(grade => options.includes(grade));
  return opts
}
export default function AddAdmin({open,toggleModal,gradeOptions,getAdmins,selectedAdmin}) {

  
  const [selectedClasses, setSelectedClasses] = React.useState([]);
  const [selectedSection, setSelectedSection] = React.useState(null);
  const [selectedSubject, setSelectedSubject] = React.useState(null);
  const [selectedGrade, setSelectedGrade] = React.useState(null);
  const [subjectOptions, setSubjectOptions] = React.useState([]);
  const [sectionOptions, setSectionOptions] = React.useState([]);
  const [homeroomFor, setHomeroomFor] = React.useState({grade: null, section: null});
 
  const [selectedOptions, setSelectedOptions] = React.useState([]);

  const { register, handleSubmit,reset,setValue,trigger,watch, formState: { errors,isLoading,isValid, } } = useForm({
    resolver: yupResolver(schema),
   mode: 'onChange',
    
  });



  useEffect(()=>{
    if(selectedAdmin){
      setValue("firstName",selectedAdmin.firstName)
      setValue("middleName",selectedAdmin.middleName)
      setValue("lastName",selectedAdmin.lastName)
      setValue("email", selectedAdmin.email)
      setValue("phone",selectedAdmin.phone)
      setValue("age",selectedAdmin.age)
      setSelectedOptions(selectedAdmin.adminGrades.map(grade => ({label:grade, value:grade})))
    }

  },[selectedAdmin])

  



  const handleClassesAdd = () => {
    setSelectedClasses([...selectedClasses,{grade:selectedGrade,section:selectedSection,subject:selectedSubject}]);

    setSelectedGrade(null);
    setSelectedSection(null);
    setSelectedSubject(null);
  }
  

  const handleClassesRemove = (index) => {
    setSelectedClasses(selectedClasses.filter((_, i) => i !== index));
  }


  

  useEffect(() =>{
    if(selectedGrade){
      const subjects = gradeOptions.find(grade => grade.grade === selectedGrade)?.courses;
      const subjectNames = subjects ? subjects.map(subject => subject.name) : [];
      const sectionsSize = gradeOptions.find(grade => grade.grade === selectedGrade)?.sections.length;
      const gradeSections = sectionsSize ? sections.slice(0, sectionsSize) : [];
      setSectionOptions(gradeSections);
      setSubjectOptions(subjectNames);
    }
  
  },[selectedGrade]);


  useEffect(() =>{
    if(homeroomFor.grade){
     
      const sectionsSize = gradeOptions.find(grade => grade.grade === homeroomFor.grade)?.sections.length;
      const gradeSections = sectionsSize ? sections.slice(0, sectionsSize) : [];
      setSectionOptions(gradeSections);
     
    }
  
  },[homeroomFor.grade]);

  
    const router= useRouter()
   

    const handleSelectChange = (selected) => {
     
        setSelectedOptions(selected);
     
      //
    };


    


     
     
      const onSubmit = async(data) => {

       const adminData = {...data,role:'admin',adminGrades:getSelectedGrades(selectedOptions.map(option => option.value))};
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
            console.log(" adminData ",adminData)
            if(selectedAdmin){
              await axios.put(`${process.env.NEXT_PUBLIC_API_URL}/users/update-user/${selectedAdmin._id}`, adminData,{
                withCredentials: true,
              });
            }else{
            await axios.post(`${process.env.NEXT_PUBLIC_API_URL}/users/add-user`, adminData,{
              withCredentials: true,
            });
          }
          reset()
          setSelectedOptions([])
            getAdmins()
            swal.close()
            swal.fire("Success", "Admin added successfuly.", "success");
        
    } catch (error) {

        swal.fire("Cancelled","something went wrong", "error");
        
    }
        
       
        
            
        };
      



  return (
   
     
    <Modal centered size='lg' isOpen={open} toggleModal={toggleModal} className=" "  >

<div className="flex flex-col p-4 h-full text-2xl  font-Poppins ">
        <div className='flex justify-end items-center '>
            <CloseIcon className="w-10 h-10 hover:cursor-pointer" onClick={()=>{
              reset()
              setSelectedOptions([])
              toggleModal()
              }} />
        </div>
        <h1 className=' border-b font-Space'>{selectedAdmin?'Edit':'Add New'} Admin</h1>
 
        
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div className='flex flex-col sm:flex-row justify-between items-start gap-5 pb-4'>
        <div className="flex-1  w-full" >
          <h1 className=" text-[14px] sm:text-[18px] font-Poppins mb-3 ">First Name</h1>
          <input
            type="text"
            placeholder="Matiwos"
            {...register('firstName')}
            className=" p-2 w-full  placeholder:text-sm text-[18px] font-Mont border-[2px]  border-opacity-50  focus:outline-none rounded-lg bg-[#f7ffd7]"
          />
          {errors.firstName && <p className="text-red-500 text-sm">{errors.firstName.message}</p>}
          </div>
          <div className="flex-1  w-full" >
          <h1 className=" text-[14px] sm:text-[18px] font-Poppins mb-3 ">Middle Name</h1>
          <input
            type="text"
            placeholder="Kassahun"
            {...register('middleName')}
            className=" p-2 w-full  placeholder:text-sm text-[18px] font-Mont border-[2px]  border-opacity-50  focus:outline-none rounded-lg bg-[#f7ffd7]"
          />
          {errors.middleName && <p className="text-red-500 text-sm">{errors.middleName.message}</p>}
          </div>
          <div className="flex-1  w-full" >
          <h1 className=" text-[14px] sm:text-[18px] font-Poppins mb-3 "> Last Name</h1>
          <input
            type="text"
            placeholder="Yohannes"
            {...register('lastName')}
            className=" p-2 w-full  placeholder:text-sm text-[18px] font-Mont border-[2px]  border-opacity-50  focus:outline-none rounded-lg bg-[#f7ffd7]"
          />
          {errors.lastName && <p className="text-red-500 text-sm">{errors.lastName.message}</p>}
          </div>
          
        </div>


{/* Second row */}
        <div className='flex flex-col sm:flex-row justify-between items-start gap-4 '>
        <div className="flex-1  w-full" >
          <h1 className=" text-[14px] sm:text-[18px] font-Poppins mb-3 ">Email</h1>
          <input
            type="email"
            placeholder="matios@gmail.com"
            {...register('email')}
            className=" p-2 w-full  placeholder:text-sm text-[18px] font-Mont border-[2px]  border-opacity-50  focus:outline-none rounded-lg bg-[#f7ffd7]"
          />
          {errors.email && <p className="text-red-500 text-sm">{errors.email.message}</p>}
          </div>
          <div className="flex-1  w-full" >
          <h1 className=" text-[14px] sm:text-[18px] font-Poppins mb-3 ">Phone</h1>
          <input
            type="phone"
            placeholder="093400045"
           {...register('phone')}
            className=" p-2 w-full  placeholder:text-sm text-[18px] font-Mont border-[2px]  border-opacity-50  focus:outline-none rounded-lg bg-[#f7ffd7]"
          />
          {errors.phone && <p className="text-red-500 text-sm">{errors.phone.message}</p>}
          </div>
        </div>

        {/* Third row */}
        <div className='flex  flex-col sm:flex-row justify-between items-start gap-4 mt-3 '>
        <div className="flex-1  w-full" >
          <h1 className=" text-[14px] sm:text-[18px] font-Poppins mb-3 ">Age</h1>
          <input
            type="number"
            placeholder="27"
            {...register('age')}
            className=" p-2 w-full  placeholder:text-sm text-[18px] font-Mont border-[2px]  border-opacity-50  focus:outline-none rounded-lg bg-[#f7ffd7]"
          />
          {errors.age && <p className="text-red-500 text-sm">{errors.age.message}</p>}
          </div>
          <div className="flex-1  w-full" >
          <h1 className=" text-[14px] sm:text-[18px] font-Poppins mb-3 ">Gender</h1>
          <select {...register('gender')}
            className=" p-[12px] w-full  placeholder:text-sm text-[18px] font-Mont border-[2px]  border-opacity-50  focus:outline-none rounded-lg bg-[#f7ffd7]">
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            
            </select>
            {errors.gender && <p className="text-red-500 text-sm">{errors.gender.message}</p>}
          </div>

         

          
          
        </div>

         {/* Fourth row */}
         <h1 className=' border-b font-Space text-lg'>Adminstering Grades </h1>
         {/* <div className='flex  flex-col sm:flex-row justify-between  gap-4 mt-3 '>
        <div className="flex-1  w-full" >
          <h1 className=" text-[14px] sm:text-[18px] font-Poppins mb-3 ">From</h1>
          <select name='startGrade' value={adminGrades.startGrade} onChange={handleChangeGrade}
            className=" p-[12px] w-full  placeholder:text-sm text-[18px] font-Mont border-[2px]  border-opacity-50  focus:outline-none rounded-lg bg-[#f7ffd7]">
           {
              gradeOptions.slice(0,gradeOptions.length-1).map(grade => <option value={grade.grade}>{grade.grade}</option>)
           }
            
            </select>
         
          {errors.from && <p className="text-red-500 text-sm">{errors.from.message}</p>}
          </div>
          <div className="flex-1  w-full" >
          <h1 className=" text-[14px] sm:text-[18px] font-Poppins mb-3 ">To</h1>
          <select name='endGrade' value={adminGrades.endGrade} onChange={handleChangeGrade}
            className=" p-[12px] w-full  placeholder:text-sm text-[18px] font-Mont border-[2px]  border-opacity-50  focus:outline-none rounded-lg bg-[#f7ffd7]">
            {
                gradeOptions.slice(1,gradeOptions.length).map(grade => <option value={grade.grade}>{grade.grade}</option>)
            }
            
            </select>
            {errors.to && <p className="text-red-500 text-sm">{errors.to.message}</p>}
          </div>

         

          
          
        </div> */}

      
       

        <Select
								closeMenuOnSelect={false}
							
								value={selectedOptions}
								isMulti
								options={gradeOptions}
								onChange={handleSelectChange}
							/>
       
        <div className="flex flex-row items-center justify-center gap-2 mt-5">
         
         <button disabled={!isValid || selectedOptions.length===0}  type='submit' className={' bg-blue-700 text-white px-3 min-w-40 rounded-lg py-2 flex items-center  justify-center text-lg  disabled:opacity-30 disabled:cursor-not-allowed'} >
               {selectedAdmin?'Update':'Create'}
              
             </button>
          
         </div>
         </form>
       </div>

    </Modal>
    
  );
}
