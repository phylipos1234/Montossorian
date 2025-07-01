'use client'

import Image from 'next/image'
import React, { useEffect, useState } from 'react'
import {  BookOpen, Users, Award, Settings, Edit, Key, Calendar, Shield } from 'lucide-react'
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { useRouter } from 'next/navigation'
import { usePortal } from '@/context/PortalContext'
import axios from 'axios'



const Profile = () => {
  const {
    user
  } = usePortal()
   const router = useRouter()

     const [profiledata, setProfileData] = useState(user)


   const getMe = async () => {
    try {
      const res = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/users/me`, {
        withCredentials: true
      })
    
      setProfileData(res.data.data.user)
    } catch (error) {
      console.log('error getting user me: ', error)
    }
  }

  useEffect(() => {
    getMe()
  }, [])

  // Role-based styling
  const roleConfig = {
    student: {
      color: 'blue',
      icon: <BookOpen className="h-5 w-5" />,
      label: 'Student'
    },
    teacher: {
      color: 'green',
      icon: <Users className="h-5 w-5" />,
      label: 'Teacher'
    },
    admin: {
      color: 'purple',
      icon: <Settings className="h-5 w-5" />,
      label: 'Administrator'
    },
    registrar: {
      color: 'amber',
      icon: <Award className="h-5 w-5" />,
      label: 'Registrar'
    },
    superAdmin: {
      color: 'yellow',
      icon: <Settings className="h-5 w-5" />,
      label: 'Super Admin'
    }

  }

  const role = roleConfig[profiledata?.role] || roleConfig.student

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-gray-50 to-gray-100 p-4">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">
              My <span className={`text-${role.color}-600`}>Profile</span>
            </h1>
            <p className="text-gray-500 mt-1">Manage your account information and settings</p>
          </div>
          
          <div className="flex items-center gap-3">
            <Badge variant={role.color} className="px-3 py-1.5">
              <div className="flex items-center gap-2">
                {role.icon}
                <span>{role.label}</span>
              </div>
            </Badge>
            <span className="text-sm text-gray-500">Member since {new Date(profiledata?.createdAt).toLocaleDateString()}</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Profile Card (Left Column) */}
          <div className="lg:col-span-1 space-y-6">
            <Card className="border-0 shadow-sm">
              <CardContent className="p-6 flex flex-col items-center">
                <div className="relative w-32 h-32 rounded-full border-4 border-white shadow-sm mb-4">
                  <Image 
                    src='/Images/profile-pic.webp' 
                    alt={`${profiledata?.firstName}'s profile`} 
                    layout="fill"
                    objectFit="cover"
                    className="rounded-full hover:scale-105 transition-transform duration-300"
                  />
                </div>
                
                <h2 className="text-xl font-semibold text-center">
                  {profiledata?.firstName} {profiledata?.lastName}
                </h2>
                
                <p className="text-gray-500 text-center mb-4">
                  {profiledata?.role === 'student' 
                    ? `${profiledata?.grade} • ${profiledata?.section}` 
                    : profiledata?.department || 'Staff'}
                </p>
                
                <div className="flex gap-2 w-full">
                  <Button onClick={()=>{

                    router.push("/portal/edit-profile")
                    // router.push("/portal/admin/students")

                  }} variant="outline" className="flex-1 gap-2">
                    <Edit className="h-4 w-4" />
                    Edit
                  </Button>
                  <Button onClick={()=>{
                    router.push("/portal/update-password")
                  }} variant="outline" className="flex-1 gap-2">
                    <Key className="h-4 w-4" />
                    Password
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Quick Stats */}
            <Card className="border-0 shadow-sm">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">Quick Stats</CardTitle>
              </CardHeader>
              <CardContent className="p-6 pt-0">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-500 flex items-center gap-2">
                      <Calendar className="h-4 w-4" />
                      Joined
                    </span>
                    <span className="font-medium">
                      {new Date(profiledata?.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-500 flex items-center gap-2">
                      <Shield className="h-4 w-4" />
                      Status
                    </span>
                    <Badge variant="green">Active</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Details Card (Right Column) */}
          <div className="lg:col-span-2">
            <Card className="border-0 shadow-sm">
              <CardHeader>
                <CardTitle>Personal Information</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-6">
                  {/* Basic Information */}
                  <div className="space-y-6">
                    <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wider">
                      Basic Information
                    </h3>
                    <div className="space-y-4">
                      <div>
                        <p className="text-sm text-gray-500 mb-1">Full Name</p>
                        <p className="font-medium">
                          {profiledata?.firstName} {profiledata?.middleName}
                        </p>
                      </div>
                      {profiledata?.role !== "student" && (
                        <>
                          <div>
                            <p className="text-sm text-gray-500 mb-1">Email</p>
                            <p className="font-medium">{profiledata?.email}</p>
                          </div>
                          <div>
                            <p className="text-sm text-gray-500 mb-1">Phone</p>
                            <p className="font-medium">
                              {profiledata?.phone || 'Not provided'}
                            </p>
                          </div>
                        </>
                      )}
                    </div>
                  </div>

                  {/* Academic Information */}
                  <div className="space-y-6">
                    <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wider">
                      {profiledata?.role === "student" ? "Academic Information" : "Professional Information"}
                    </h3>
                    <div className="space-y-4">
                      {profiledata?.role === "student" ? (
                        <>
                          <div>
                            <p className="text-sm text-gray-500 mb-1">Grade</p>
                            <p className="font-medium">{profiledata?.grade}</p>
                          </div>
                          <div>
                            <p className="text-sm text-gray-500 mb-1">Section</p>
                            <p className="font-medium">{profiledata?.section}</p>
                          </div>
                        </>
                      ) : (
                        <div>
                          <p className="text-sm text-gray-500 mb-1">Department</p>
                          <p className="font-medium">
                            {profiledata?.department || 'Not specified'}
                          </p>
                        </div>
                      )}
                      {profiledata?.role === "admin" &&(
                        <>
                          <div>
                            <p className="text-sm text-gray-500 mb-1">Administrative Grades</p>
                            {profiledata?.adminGrades.map((grade)=>{
                              return  <span className="font-medium">{grade+', '}</span>
                            })}
                           
                          </div>
                          {/* <div>
                            <p className="text-sm text-gray-500 mb-1">Section</p>
                            <p className="font-medium">{profiledata?.section}</p>
                          </div> */}
                        </>
                      )}
                      <div>
                        <p className="text-sm text-gray-500 mb-1">Status</p>
                        <Badge variant="green">Active</Badge>
                      </div>
                    </div>
                  </div>
                </div>

               
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Profile