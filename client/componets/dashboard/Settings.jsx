import axios from 'axios';
import React, { useEffect, useState } from 'react'

const GeneralSettings = ({setting}) => {
   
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
    } catch (error) {
      
    }
   
    
  }






  return (
    <div className='p-4'>
        
       
      <div className=" w-full md:px-6 font-Montserrat " >
            <h1 className="text-3xl font-semibold font-Roboto" > General Settings Management</h1>
            <h1 className="text-lg font-Space flex gap-3 items-center mt-4"><span>Home</span> <span> /</span> <span className="text-light-blue-900" >Settings</span></h1>
        </div>
       <div>
     
    
        {/* dividing line */}
        <div className='w-full h-[1px] bg-black my-1 opacity-30'></div>
       

        </div>  


        
       
        <div class="mx-4 max-w-screen-xl sm:mx-8 xl:mx-auto">
  <h1 class="border-b py-6 text-4xl font-semibold">Settings</h1>
  <div class="w-full space-y-4">

    {/* Calendar */}
    <div class="col-span-8 overflow-hidden rounded-xl sm:bg-gray-50 sm:px-8 sm:shadow">
    
     
      
   
      <p class="py-2 text-xl font-semibold">Semister</p>
      <div class="space-y-1">
        <div class="rounded-md border bg-white">
          
          <div class="flex flex-col space-y-3 px-4 py-6 sm:px-10">
          <label class="block" for="name">
              <p class="text-sm">Calendar Year</p>
              <input 
                class="w-full rounded-md border py-2 px-2 bg-gray-50 outline-none ring-blue-600 focus:ring-1"
                type="number" 
                name="calendarYear" 
                value={settingData.calendarYear}
                onChange={handleChange}
              />
            </label>

          <label class="block" for="team">
              <p class="text-sm">Status</p>
              <select class="w-full rounded-md border py-2 px-2 bg-gray-50 outline-none ring-blue-600 focus:ring-1" name='semester' value={settingData.semester} onChange={handleChange}  >
                <option value="First">First</option>
                <option value="Second">Second</option>
               
              </select>
            </label>

            
            
          
            <button onClick={handleSubimt} class="mt-4 ml-auto rounded-lg bg-blue-600 px-10 py-2 text-white">Save</button>
          </div>
        </div>
       
      </div>

      <hr class="mt-4 mb-8" />
    </div>
   

  {/* Registeration */}
    <div class="col-span-8 overflow-hidden rounded-xl sm:bg-gray-50 sm:px-8 sm:shadow">
    
     
      
   
      <p class="py-2 text-xl font-semibold">Registeration</p>
      <div class="space-y-1">
        <div class="rounded-md border bg-white">
          
          <div class="flex flex-col space-y-3 px-4 py-6 sm:px-10">
          <label class="block" for="team">
              <p class="text-sm">Registeration Status</p>
              <select class="w-full rounded-md border py-2 px-2 bg-gray-50 outline-none ring-blue-600 focus:ring-1" name='registrationStatus' value={settingData.registrationStatus} onChange={handleChange}  >
                <option value="Open">Open</option>
                <option value="Closed">Closed</option>
               
              </select>
            </label>

            <label class="block" for="name">
              <p class="text-sm">Registeration Staring date</p>
              <input 
                class="w-full rounded-md border py-2 px-2 bg-gray-50 outline-none ring-blue-600 focus:ring-1"
                type="date" 
                name="registrationStartDate" 
                value={settingData.registrationStartDate}
                onChange={handleChange}
              />
            </label>
            <label class="block" for="email">
              <p class="text-sm">Registeration End date</p>
              <input 
                class="w-full rounded-md border py-2 px-2 bg-gray-50 outline-none ring-blue-600 focus:ring-1"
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

      <hr class="mt-4 mb-8" />
    </div>

{/* Add result */}
<div class="col-span-8 overflow-hidden rounded-xl sm:bg-gray-50 sm:px-8 sm:shadow">
    
     
      
   
      <p class="py-2 text-xl font-semibold">Submit Result</p>
      <div class="space-y-1">
        <div class="rounded-md border bg-white">
          
          <div class="flex flex-col space-y-3 px-4 py-6 sm:px-10">
          <label class="block" for="team">
              <p class="text-sm">Adding Grade Result Status</p>
              <select class="w-full rounded-md border py-2 px-2 bg-gray-50 outline-none ring-blue-600 focus:ring-1" name='resultAddStatus' value={settingData.resultAddStatus} onChange={handleChange}  >
                <option value="Open">Open</option>
                <option value="Closed">Closed</option>
               
              </select>
            </label>

            <label class="block" for="name">
              <p class="text-sm">Adding Grade Result Staring date</p>
              <input 
                class="w-full rounded-md border py-2 px-2 bg-gray-50 outline-none ring-blue-600 focus:ring-1"
                type="date" 
                name="resultAddStartDate" 
                value={settingData.resultAddStartDate}
                onChange={handleChange}
              />
            </label>
            <label class="block" for="email">
              <p class="text-sm">Adding Grade Result End date</p>
              <input 
                class="w-full rounded-md border py-2 px-2 bg-gray-50 outline-none ring-blue-600 focus:ring-1"
                type="date" 
                id="resultAddEndDate" 
                value={settingData.resultAddEndDate}
                onChange={handleChange}
              />
            </label>
          
            <button  onClick={handleSubimt} class="mt-4 ml-auto rounded-lg bg-blue-600 px-10 py-2 text-white">Save</button>
          </div>
        </div>
       
      </div>

      <hr class="mt-4 mb-8" />
    </div>


  </div>
</div>

        
       

      
        </div>
  )
}

export default GeneralSettings