'use client'

import axios from 'axios';
import React, { useState, useEffect } from 'react'
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useRouter } from 'next/navigation';
import { usePortal } from '@/context/PortalContext';
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Info } from 'lucide-react';

const GeneralSettings = () => {
  const router = useRouter()
  const { settings: setting, setSettings } = usePortal()
  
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

  const [errors, setErrors] = useState({
    registrationEndDate: '',
    resultAddEndDate: ''
  })

  // Set current date as start date when status changes to Open
  useEffect(() => {
    if (settingData.registrationStatus === 'Open') {
      const today = new Date().toISOString().split('T')[0];
      setSettingData(prev => ({
        ...prev,
        registrationStartDate: today
      }));
    }
  }, [settingData.registrationStatus]);

  useEffect(() => {
    if (settingData.resultAddStatus === 'Open') {
      const today = new Date().toISOString().split('T')[0];
      setSettingData(prev => ({
        ...prev,
        resultAddStartDate: today
      }));
    }
  }, [settingData.resultAddStatus]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setSettingData({
      ...settingData,
      [name]: value
    })

    // Clear error when field changes
    if (name in errors) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  }

  const handleSelectChange = (name, value) => {
    setSettingData({
      ...settingData,
      [name]: value
    })
  }

  const validateDates = () => {
    let isValid = true;
    const newErrors = { ...errors };

    // Validate registration dates
    if (settingData.registrationStatus === 'Open') {
      const today = new Date();
      const endDate = new Date(settingData.registrationEndDate);

      if (!settingData.registrationEndDate) {
        newErrors.registrationEndDate = 'End date is required when registration is open';
        isValid = false;
      } else if (endDate <= today) {
        newErrors.registrationEndDate = 'End date must be in the future';
        isValid = false;
      }
    }

    // Validate result submission dates
    if (settingData.resultAddStatus === 'Open') {
      const today = new Date();
      const endDate = new Date(settingData.resultAddEndDate);

      if (!settingData.resultAddEndDate) {
        newErrors.resultAddEndDate = 'End date is required when result submission is open';
        isValid = false;
      } else if (endDate <= today) {
        newErrors.resultAddEndDate = 'End date must be in the future';
        isValid = false;
      }
    }

    setErrors(newErrors);
    return isValid;
  }

  const handleSubmit = async () => {
    if (!validateDates()) {
      toast.error('Please fix the validation errors');
      return;
    }

    try {
      const res = await axios.put(
        `${process.env.NEXT_PUBLIC_API_URL}/settings/${setting._id}`,
        settingData,
        { withCredentials: true }
      )

      const updatedSettings = res.data.data;
      setSettings(updatedSettings);
      toast.success("Settings updated successfully");
    } catch (error) {
      console.log("error updating settings: ", error)
      toast.error(error?.response?.data?.message ?? "An error occurred while updating settings");
    }
  }

  const getStatusInfo = () => {
    const now = new Date();
    const registrationOpen = settingData.registrationStatus === 'Open';
    const resultSubmissionOpen = settingData.resultAddStatus === 'Open';

    const registrationEnd = new Date(settingData.registrationEndDate);
    const resultEnd = new Date(settingData.resultAddEndDate);

    return (
      <div className="space-y-4 mb-6">
        {registrationOpen && (
          <Alert>
            <Info className="h-4 w-4" />
            <AlertDescription>
              Registration is currently open until {registrationEnd.toLocaleDateString()}.
              {registrationEnd < now && ' (This period has ended)'}
            </AlertDescription>
          </Alert>
        )}

        {resultSubmissionOpen && (
          <Alert>
            <Info className="h-4 w-4" />
            <AlertDescription>
              Result submission is currently open until {resultEnd.toLocaleDateString()}.
              {resultEnd < now && ' (This period has ended)'}
            </AlertDescription>
          </Alert>
        )}

        {!registrationOpen && (
          <Alert variant="destructive">
            <Info className="h-4 w-4" />
            <AlertDescription>
              Registration is currently closed.
            </AlertDescription>
          </Alert>
        )}

        {!resultSubmissionOpen && (
          <Alert variant="destructive">
            <Info className="h-4 w-4" />
            <AlertDescription>
              Result submission is currently closed.
            </AlertDescription>
          </Alert>
        )}
      </div>
    );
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

        {getStatusInfo()}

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
              <Button className=' bg-blue-500' onClick={handleSubmit}>Save Changes</Button>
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
                    disabled={settingData.registrationStatus === 'Open'}
                  />
                </div>
                <div className="space-y-2">
                  <Label>End Date</Label>
                  <Input
                    type="date"
                    name="registrationEndDate"
                    value={settingData.registrationEndDate}
                    onChange={handleChange}
                    min={new Date().toISOString().split('T')[0]}
                  />
                  {errors.registrationEndDate && (
                    <p className="text-sm text-red-500">{errors.registrationEndDate}</p>
                  )}
                </div>
              </div>
            </CardContent>
            <CardFooter className="flex justify-end text-white ">
              <Button className=' bg-blue-500' onClick={handleSubmit}>Save Changes</Button>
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
                    disabled={settingData.resultAddStatus === 'Open'}
                  />
                </div>
                <div className="space-y-2">
                  <Label>End Date</Label>
                  <Input
                    type="date"
                    name="resultAddEndDate"
                    value={settingData.resultAddEndDate}
                    onChange={handleChange}
                    min={new Date().toISOString().split('T')[0]}
                  />
                  {errors.resultAddEndDate && (
                    <p className="text-sm text-red-500">{errors.resultAddEndDate}</p>
                  )}
                </div>
              </div>
            </CardContent>
            <CardFooter className="flex justify-end text-white ">
              <Button className=' bg-blue-500' onClick={handleSubmit}>Save Changes</Button>
            </CardFooter>
          </Card>
        </div>
      </div>
    </div>
  )
}

export default GeneralSettings