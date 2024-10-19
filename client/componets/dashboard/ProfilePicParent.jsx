'use client'
import React, { useEffect, useState } from 'react'
// import { TbPhotoEdit } from "react-icons/tb";
import ModeEditOutlineIcon from '@mui/icons-material/ModeEditOutline';
import { useFormContext } from 'react-hook-form';


const ProfilePicParent = ({setProfilePic}) => {
  const [image, setImage] = useState('/Images/profile-2.jpg');

  const  { parentRegister:register, parentSetValue:setValue, parentErros:errors, parentTrigger:trigger,parentHandleSubmit:handleSubmit,parentGetValues:getValues }= useFormContext();
  const handleImageChange = (e) => {
    
   
    if (e.target.files && e.target.files[0]) {
      let img = URL.createObjectURL(e.target.files[0]);
      setImage(img);
      setProfilePic(img);
      setValue("parentProfilePicture", e.target.files[0]);
        trigger('parentProfilePicture');
    }
  };
  useEffect(() =>{
    const storedFile = getValues('parentProfilePicture');
    if(storedFile){
      const img= URL.createObjectURL(storedFile)
      setImage(img)
    }
   
  },[])

  return (
    <div className='rounded-full w-36 h-36  relative   '>
      <input type="file" accept="image/*" onChange={handleImageChange} className="hidden" id="fileInput-two" />
      <label htmlFor="fileInput-two">
        <img src={image} alt="avatar" className=" w-36 h-36  rounded-full hover:cursor-pointer" />
      </label>
      <ModeEditOutlineIcon className='absolute bottom-0 right-0 text-pink-400 w-10 h-10 ' />

    </div>
  )
}

export default ProfilePicParent