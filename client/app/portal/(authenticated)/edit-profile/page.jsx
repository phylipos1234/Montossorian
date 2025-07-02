"use client"

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import axios from 'axios'
import { toast } from 'react-toastify'
import { User, Mail, Phone, BookOpen, Users, Award, Settings, Camera, Loader2, ArrowLeft } from 'lucide-react'
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import Image from 'next/image'
import { usePortal } from '@/context/PortalContext'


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
  }
}

export default function EditProfile() {
  const {user} = usePortal()
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [uploading, setUploading] = useState(false)
  const [profileData, setProfileData] = useState({
    firstName: '',
    middleName: '',
    lastName: '',
    userName: '',  // Changed from username to userName
    email: '',
    phone: '',
    role: 'student',
    grade: '',
    section: '',
    department: '',
    profileImage: '/default-profile.jpg'
  })

  const getMe = async () => {
    try {
      const res = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/users/me`, {
        withCredentials: true
      })
    
      setProfileData(res.data.data.user)
      localStorage.setItem('user', JSON.stringify(res.data.data.user))
    } catch (error) {
      console.log('error getting user me: ', error)
    }
  }

  useEffect(() => {
    getMe()
  }, [])

  const handleChange = (e) => {
    const { name, value } = e.target
    setProfileData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleImageUpload = async (e) => {
    const file = e.target.files?.[0]
    if (!file) return

    try {
      setUploading(true)
      const formData = new FormData()
      formData.append('file', file)

      const response = await axios.post('/api/upload-profile', formData, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      })

      setProfileData(prev => ({
        ...prev,
        profileImage: response.data.url
      }))
      toast.success("Profile image updated successfully")
    } catch (err) {
      toast.error("Failed to upload image")
    } finally {
      setUploading(false)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    const url = `${process.env.NEXT_PUBLIC_API_URL}/users/update-user/${profileData._id}`
    try {
      await axios.put(url, profileData,{
        withCredentials: true
      })
      
      toast.success("Profile updated successfully")
      await getMe()
      router.push('/portal')
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to update profile")
    } finally {
      setLoading(false)
    }
  }

  const role = roleConfig[profileData.role] || roleConfig.student

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-28 px-4 md:px-8 ">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-4xl font-semibold tracking-tight text-gray-800">
              Edit <span className={`text-${role.color}-600`}>Profile</span>
            </h1>
            <p className="text-gray-500 mt-1 text-base">Update your personal information</p>
          </div>
        </div>
        <Card className="shadow-sm rounded-xl border border-gray-200">
          <CardContent className="p-1">
            <div className="flex items-center gap-4 mb-2">
              <button 
                onClick={() => router.back()} 
                className=""
                aria-label="Go back"
              >
                <ArrowLeft className="h-8 w-8" />
              </button>
            </div>
          </CardContent>
        </Card>
        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Column - Profile Basics */}
            <div className="lg:col-span-1 space-y-6">
              <Card className="shadow-sm rounded-2xl border border-gray-200">
                <CardContent className="p-6">
                  <div className="space-y-6">
                    <div>
                      <Label htmlFor="firstName" className="text-sm text-gray-700">First Name</Label>
                      <Input
                        id="firstName"
                        name="firstName"
                        disabled={user.role === 'student'}
                        value={profileData.firstName}
                        onChange={handleChange}
                        className="mt-1"
                      />
                    </div>
                    <div>
                      <Label htmlFor="middleName" className="text-sm text-gray-700">Middle Name</Label>
                      <Input
                        id="middleName"
                        name="middleName"
                        disabled={user.role === 'student'}
                        value={profileData.middleName}
                        onChange={handleChange}
                        className="mt-1"
                      />
                    </div>
                    <div>
                      <Label htmlFor="lastName" className="text-sm text-gray-700">Last Name</Label>
                      <Input
                        id="lastName"
                        name="lastName"
                        disabled={user.role === 'student'}
                        value={profileData.lastName}
                        onChange={handleChange}
                        className="mt-1"
                      />
                    </div>
                    <div>
                      <Label htmlFor="userName" className="text-sm text-gray-700">Username</Label>
                      <Input
                        id="userName"
                        name="userName"
                        value={profileData.userName}
                        onChange={handleChange}
                        className="mt-1"
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
    
            {/* Right Column - Details */}
            <div className="lg:col-span-2 space-y-6">
              <Card className="shadow-sm rounded-2xl border border-gray-200">
                <CardHeader>
                  <CardTitle className="text-xl font-medium text-gray-800">Personal Information</CardTitle>
                  <CardDescription className="text-sm text-gray-500">Update your contact details and preferences</CardDescription>
                </CardHeader>
    
                <CardContent className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    {/* Contact Info */}
                    <div className="space-y-4">
                      <div>
                        <Label htmlFor="email">Email</Label>
                        <Input
                          id="email"
                          name="email"
                          type="email"
                          disabled={user.role === 'studet'}
                          value={profileData.email}
                          onChange={handleChange}
                          className="mt-1"
                        />
                      </div>
                      <div>
                        <Label htmlFor="phone">Phone Number</Label>
                        <Input
                          id="phone"
                          name="phone"
                          disabled={user.role === 'student'}
                          type="tel"
                          value={profileData.phone}
                          onChange={handleChange}
                          className="mt-1"
                        />
                      </div>
                    </div>
                  </div>
                </CardContent>
    
                <CardFooter className="flex justify-end gap-3 border-t p-4">
                  <Button 
                    type="button" 
                    variant="outline"
                    className="w-full py-3 rounded-lg bg-gradient-to-r from-orange-600 to-orange-700 text-white font-semibold hover:from-orange-500/90 hover:to-sage/90 transition-all duration-300 shadow-md hover:shadow-lg"
                    onClick={() => router.back()}
                  >
                    Cancel
                  </Button>
                  <Button
                    type="submit"
                    className="w-full py-3 rounded-lg bg-gradient-to-r from-warm-green to-sage text-white font-semibold hover:from-warm-green/90 hover:to-sage/90 transition-all duration-300 shadow-md hover:shadow-lg"
                    disabled={loading}
                  >
                    {loading ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Updating...
                      </>
                    ) : (
                      "Update"
                    )}
                  </Button>
                </CardFooter>
              </Card>
            </div>
          </div>
        </form>
      </div>
    </div>
  )
}