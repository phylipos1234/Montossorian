import Image from 'next/image'
import React from 'react'
import { User, Mail, Phone, BookOpen, Users, Award, Settings } from 'lucide-react'

const Profile = ({ profiledata }) => {
  // Role-based styling
  const roleStyles = {
    student: {
      bg: 'bg-blue-50',
      border: 'border-blue-200',
      text: 'text-blue-800',
      icon: <BookOpen className="text-blue-500" />,
      badge: 'bg-blue-100 text-blue-800'
    },
    teacher: {
      bg: 'bg-green-50',
      border: 'border-green-200',
      text: 'text-green-800',
      icon: <Users className="text-green-500" />,
      badge: 'bg-green-100 text-green-800'
    },
    admin: {
      bg: 'bg-purple-50',
      border: 'border-purple-200',
      text: 'text-purple-800',
      icon: <Settings className="text-purple-500" />,
      badge: 'bg-purple-100 text-purple-800'
    },
    registrar: {
      bg: 'bg-amber-50',
      border: 'border-amber-200',
      text: 'text-amber-800',
      icon: <Award className="text-amber-500" />,
      badge: 'bg-amber-100 text-amber-800'
    }
  }

  const style = roleStyles[profiledata.role] || roleStyles.student

  return (
    <div className={`${style.bg}  p-6 font-poppins `}>
      <div className="max-w-6xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold mb-2">
            Welcome back, <span className={style.text}>{profiledata.firstName}</span>
          </h1>
          <div className={`inline-flex items-center px-4 py-1 rounded-full ${style.badge}`}>
            {style.icon}
            <span className="ml-2 font-medium capitalize">{profiledata.role}</span>
          </div>
        </div>

        {/* Profile Card */}
        <div className={`rounded-xl shadow-md overflow-hidden ${style.border} border`}>
          <div className="md:flex">
            {/* Profile Image */}
            <div className="md:w-1/3 p-6 flex flex-col items-center justify-center bg-white">
              <div className="relative w-40 h-40 rounded-full overflow-hidden border-4 border-white shadow-lg">
                <Image 
                  src='/Images/profile-pic.webp' 
                  alt={`${profiledata.firstName}'s profile`} 
                  layout="fill"
                  objectFit="cover"
                  className="hover:scale-105 transition-transform duration-300"
                />
              </div>
              {/* <button className="mt-6 px-6 py-2 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-full font-medium hover:shadow-md transition-all">
                Update Profile Picture
              </button> */}
            </div>

            {/* Profile Details */}
            <div className="md:w-2/3 p-8 bg-white">
              <h2 className="text-2xl font-semibold mb-6">Personal Information</h2>
              
              <div className="grid md:grid-cols-2 gap-6">
                {/* Basic Info */}
                <div className="space-y-4">
                  <div className="flex items-center">
                    <User className="text-gray-500 mr-3" size={20} />
                    <div>
                      <p className="text-sm text-gray-500">Full Name</p>
                      <p className="font-medium">{profiledata.firstName} {profiledata.lastName}</p>
                    </div>
                  </div>

                  {profiledata.role !== "student" && (
                    <>
                      <div className="flex items-center">
                        <Mail className="text-gray-500 mr-3" size={20} />
                        <div>
                          <p className="text-sm text-gray-500">Email</p>
                          <p className="font-medium">{profiledata.email}</p>
                        </div>
                      </div>

                      <div className="flex items-center">
                        <Phone className="text-gray-500 mr-3" size={20} />
                        <div>
                          <p className="text-sm text-gray-500">Phone</p>
                          <p className="font-medium">{profiledata.phone || 'Not provided'}</p>
                        </div>
                      </div>
                    </>
                  )}
                </div>

                {/* Role-Specific Info */}
                <div className="space-y-4">
                  {profiledata.role === "student" && (
                    <>
                      <div className="flex items-center">
                        <BookOpen className="text-gray-500 mr-3" size={20} />
                        <div>
                          <p className="text-sm text-gray-500">Grade</p>
                          <p className="font-medium">{profiledata.grade}</p>
                        </div>
                      </div>

                      <div className="flex items-center">
                        <Users className="text-gray-500 mr-3" size={20} />
                        <div>
                          <p className="text-sm text-gray-500">Section</p>
                          <p className="font-medium">{profiledata.section}</p>
                        </div>
                      </div>
                    </>
                  )}

                  <div className="flex items-center">
                    <Award className="text-gray-500 mr-3" size={20} />
                    <div>
                      <p className="text-sm text-gray-500">Status</p>
                      <p className="font-medium capitalize">Active</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-8 flex flex-wrap gap-4">
                <button className="px-6 py-2 bg-gray-100 text-gray-700 rounded-lg font-medium hover:bg-gray-200 transition">
                  Change Password
                </button>
                <button className="px-6 py-2 bg-blue-100 text-blue-700 rounded-lg font-medium hover:bg-blue-200 transition">
                  Edit Profile
                </button>
                {/* {profiledata.role === "student" && (
                  <button className="px-6 py-2 bg-green-100 text-green-700 rounded-lg font-medium hover:bg-green-200 transition">
                    View Academic Report
                  </button>
                )} */}
              </div>
            </div>
          </div>
        </div>

       
      </div>
    </div>
  )
}

export default Profile