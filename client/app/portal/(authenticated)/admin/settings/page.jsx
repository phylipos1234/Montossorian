'use client'

import axios from 'axios';
import React, {  useState } from 'react'
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useRouter } from 'next/navigation';
import { usePortal } from '@/context/PortalContext';

const GeneralSettings = () => {
  const router = useRouter()

  const {
      settings:setting,
      setSettings
    } = usePortal()
  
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
    const { name, value } = event.target;
    setSettingData({
      ...settingData,
      [name]: value
    })
  }

  const handleSelectChange = (name, value) => {
    setSettingData({
      ...settingData,
      [name]: value
    })
  }

  const handleSubmit = async () => {
    try {
      const res = await axios.put(
        `${process.env.NEXT_PUBLIC_API_URL}/settings/${setting._id}`,
        settingData,
        { withCredentials: true }
      )

      const updatedSettings = res.data.data;
      console.log("Updated settings: ", updatedSettings)
      setSettings(updatedSettings);
      notifySuccess("Settings updated successfully");
    } catch (error) {
      console.log("error updating settings: ", error)
      notifyError(error?.response?.data?.message ?? "An error occurred while updating settings");
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-4 md:p-8">
      <ToastContainer />
      
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center gap-4 mb-6">
          
          <div>
            <h1 className="text-3xl font-bold tracking-tight">System Settings</h1>
            <p className="text-gray-500 mt-1">Manage academic calendar and system configurations</p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6">
          {/* Academic Calendar Card */}
          <Card className="border-0 shadow-sm">
            <CardHeader>
              <CardTitle>Academic Calendar</CardTitle>
              <CardDescription>Set the current academic year and semester</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label>Calendar Year</Label>
                  <Input
                    type="number"
                    name="calendarYear"
                    value={settingData.calendarYear}
                    onChange={handleChange}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Semester</Label>
                  <Select 
                    value={settingData.semester}
                    onValueChange={(value) => handleSelectChange('semester', value)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select semester" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="First">First Semester</SelectItem>
                      <SelectItem value="Second">Second Semester</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
            <CardFooter className="flex justify-end text-white ">
              <Button className='rounded-2xl' onClick={handleSubmit}>Save Changes</Button>
            </CardFooter>
          </Card>

          {/* Registration Period Card */}
          <Card className="border-0 shadow-sm">
            <CardHeader>
              <CardTitle>Registration Period</CardTitle>
              <CardDescription>Configure student registration settings</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="space-y-2">
                  <Label>Registration Status</Label>
                  <Select
                    value={settingData.registrationStatus}
                    onValueChange={(value) => handleSelectChange('registrationStatus', value)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Open">Open</SelectItem>
                      <SelectItem value="Closed">Closed</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Start Date</Label>
                  <Input
                    type="date"
                    name="registrationStartDate"
                    value={settingData.registrationStartDate}
                    onChange={handleChange}
                  />
                </div>
                <div className="space-y-2">
                  <Label>End Date</Label>
                  <Input
                    type="date"
                    name="registrationEndDate"
                    value={settingData.registrationEndDate}
                    onChange={handleChange}
                  />
                </div>
              </div>
            </CardContent>
            <CardFooter className="flex justify-end text-white ">
              <Button className='rounded-2xl' onClick={handleSubmit}>Save Changes</Button>
            </CardFooter>
          </Card>

          {/* Result Submission Card */}
          <Card className="border-0 shadow-sm">
            <CardHeader>
              <CardTitle>Result Submission</CardTitle>
              <CardDescription>Set deadlines for grade submission</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="space-y-2">
                  <Label>Submission Status</Label>
                  <Select
                    value={settingData.resultAddStatus}
                    onValueChange={(value) => handleSelectChange('resultAddStatus', value)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Open">Open</SelectItem>
                      <SelectItem value="Closed">Closed</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Start Date</Label>
                  <Input
                    type="date"
                    name="resultAddStartDate"
                    value={settingData.resultAddStartDate}
                    onChange={handleChange}
                  />
                </div>
                <div className="space-y-2">
                  <Label>End Date</Label>
                  <Input
                    type="date"
                    name="resultAddEndDate"
                    value={settingData.resultAddEndDate}
                    onChange={handleChange}
                  />
                </div>
              </div>
            </CardContent>
            <CardFooter className="flex justify-end text-white ">
              <Button className='rounded-2xl' onClick={handleSubmit}>Save Changes</Button>
            </CardFooter>
          </Card>
        </div>
      </div>
    </div>
  )
}

export default GeneralSettings