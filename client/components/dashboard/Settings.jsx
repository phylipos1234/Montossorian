import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const GeneralSettings = ({setting}) => {

  const notifySuccess = (message) =>
    toast.success(message, {
      position: "top-right",
      autoClose: 5000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      theme: "light",
    });
  
  const notifyError = (message) =>
    toast.error(message, {
      position: "top-right",
      autoClose: 5000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      theme: "light",
    });
   
  const [settingData, setSettingData] = useState({
    calendarYear: setting.calendarYear,
    semester: setting.semester,
    registrationStatus: setting.registrationStatus,
    registrationStartDate: new Date(setting.registrationStartDate).toISOString().split('T')[0],
    registrationEndDate: new Date(setting.registrationEndDate).toISOString().split('T')[0],
    resultAddStatus: setting.resultAddStatus,
    resultAddStartDate: new Date(setting.resultAddStartDate).toISOString().split('T')[0],
    resultAddEndDate: new Date(setting.resultAddEndDate).toISOString().split('T')[0],
  })

    
    const handleChange = (event) => {
      console.log(event.target.value)
        const { name, value } = event.target;
        setSettingData({
            ...settingData,
            [name]: value
        })
        
        }
  


  const  handleSubimt = async() => {
    try {
      
        const res= await axios.put(`${process.env.NEXT_PUBLIC_API_URL}/settings/${setting._id}`,settingData,{
          withCredentials:true
        })
        notifySuccess("Settings updated successfully");

    } catch (error) {
      console.log("error updating settings: ", error)
      notifyError(error?.response?.data?.message ?? "An error occurred while updating settings");
      
    }
   
    
  }






  return (
    <div className='p-4'>
        
       <ToastContainer />
      <div className=" w-full md:px-6 font-Montserrat " >
            <h1 className="text-3xl font-semibold font-Roboto" > General Settings Management</h1>
            <h1 className="text-lg font-Space flex gap-3 items-center mt-4"><span>Home</span> <span> /</span> <span className="text-light-blue-900" >Settings</span></h1>
        </div>
       <div>
     
    
        {/* dividing line */}
        <div className='w-full h-[1px] bg-black my-1 opacity-30'></div>
       

        </div>  


        
       
        <div className="mx-4 max-w-screen-xl sm:mx-8 xl:mx-auto">
  <h1 className="border-b py-6 text-4xl font-semibold">Settings</h1>
  <div className="w-full space-y-4">

    {/* Calendar */}
    <div className="col-span-8 overflow-hidden rounded-xl sm:bg-gray-50 sm:px-8 sm:shadow">
    
     
      
   
      <p className="py-2 text-xl font-semibold">Semister</p>
      <div className="space-y-1">
        <div className="rounded-[10px] border bg-white">
          
          <div className="flex flex-col space-y-3 px-4 py-6 sm:px-10">
          <label className="block" for="name">
              <p className="text-sm">Calendar Year</p>
              <input 
                className="w-full rounded-[10px] border py-2 px-2 bg-gray-50 outline-none ring-blue-600 focus:ring-1"
                type="number" 
                name="calendarYear" 
                value={settingData.calendarYear}
                onChange={handleChange}
              />
            </label>

          <label className="block" for="team">
              <p className="text-sm">Status</p>
              <select className="w-full rounded-[10px] border py-2 px-2 bg-gray-50 outline-none ring-blue-600 focus:ring-1" name='semester' value={settingData.semester} onChange={handleChange}  >
                <option value="First">First</option>
                <option value="Second">Second</option>
               
              </select>
            </label>

            
            
          
            <button onClick={handleSubimt} className="mt-4 ml-auto rounded-lg bg-blue-600 px-10 py-2 text-white">Save</button>
          </div>
        </div>
       
      </div>

      <hr className="mt-4 mb-8" />
    </div>
   

  {/* Registeration */}
    <div className="col-span-8 overflow-hidden rounded-xl sm:bg-gray-50 sm:px-8 sm:shadow">
    
     
      
   
      <p className="py-2 text-xl font-semibold">Registeration</p>
      <div className="space-y-1">
        <div className="rounded-[10px] border bg-white">
          
          <div className="flex flex-col space-y-3 px-4 py-6 sm:px-10">
          <label className="block" for="team">
              <p className="text-sm">Registeration Status</p>
              <select className="w-full rounded-[10px] border py-2 px-2 bg-gray-50 outline-none ring-blue-600 focus:ring-1" name='registrationStatus' value={settingData.registrationStatus} onChange={handleChange}  >
                <option value="Open">Open</option>
                <option value="Closed">Closed</option>
               
              </select>
            </label>

            <label className="block" for="name">
              <p className="text-sm">Registeration Staring date</p>
              <input 
                className="w-full rounded-[10px] border py-2 px-2 bg-gray-50 outline-none ring-blue-600 focus:ring-1"
                type="date" 
                name="registrationStartDate" 
                value={settingData.registrationStartDate}
                onChange={handleChange}
              />
            </label>
            <label className="block" for="email">
              <p className="text-sm">Registeration End date</p>
              <input 
                className="w-full rounded-[10px] border py-2 px-2 bg-gray-50 outline-none ring-blue-600 focus:ring-1"
                type="date" 
                id="registrationEndDate" 
                value={settingData.registrationEndDate}
                onChange={handleChange}
              />
            </label>
          
            <button onClick={handleSubimt} class="mt-4 ml-auto rounded-lg bg-blue-600 px-10 py-2 text-white">Save</button>
          </div>
        </div>
       
      </div>

      <hr className="mt-4 mb-8" />
    </div>

{/* Add result */}
<div className="col-span-8 overflow-hidden rounded-xl sm:bg-gray-50 sm:px-8 sm:shadow">
    
     
      
   
      <p className="py-2 text-xl font-semibold">Submit Result</p>
      <div className="space-y-1">
        <div className="rounded-[10px] border bg-white">
          
          <div className="flex flex-col space-y-3 px-4 py-6 sm:px-10">
          <label className="block" for="team">
              <p className="text-sm">Adding Grade Result Status</p>
              <select className="w-full rounded-[10px] border py-2 px-2 bg-gray-50 outline-none ring-blue-600 focus:ring-1" name='resultAddStatus' value={settingData.resultAddStatus} onChange={handleChange}  >
                <option value="Open">Open</option>
                <option value="Closed">Closed</option>
               
              </select>
            </label>

            <label className="block" for="name">
              <p className="text-sm">Adding Grade Result Staring date</p>
              <input 
                className="w-full rounded-[10px] border py-2 px-2 bg-gray-50 outline-none ring-blue-600 focus:ring-1"
                type="date" 
                name="resultAddStartDate" 
                value={settingData.resultAddStartDate}
                onChange={handleChange}
              />
            </label>
            <label className="block" for="email">
              <p className="text-sm">Adding Grade Result End date</p>
              <input 
                className="w-full rounded-[10px] border py-2 px-2 bg-gray-50 outline-none ring-blue-600 focus:ring-1"
                type="date" 
                id="resultAddEndDate" 
                value={settingData.resultAddEndDate}
                onChange={handleChange}
              />
            </label>
          
            <button  onClick={handleSubimt} className="mt-4 ml-auto rounded-lg bg-blue-600 px-10 py-2 text-white">Save</button>
          </div>
        </div>
       
      </div>

      <hr className="mt-4 mb-8" />
    </div>


  </div>
</div>

        
       

      
        </div>
  )
}

export default GeneralSettings