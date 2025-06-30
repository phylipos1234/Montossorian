import React, { useState } from 'react'

const StudentProfileInfo = ({student}) => {

     const [image, setImage] = useState('/Images/profile-2.jpg');


  return (
    <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-md overflow-hidden">
    {/* Profile Header */}
    <div className="bg-gradient-to-r from-blue-600 to-blue-800 p-6">
      <div className="flex items-center">
        <div className="relative">
          <img 
            className="h-24 w-24 rounded-full border-4 border-white shadow-md" 
            src={image} 
            alt={`${student.firstName} ${student.lastName}`} 
          />
          <span className="absolute bottom-0 right-0 bg-green-500 rounded-full w-6 h-6 border-2 border-white"></span>
        </div>
        <div className="ml-6">
          <h1 className="text-2xl font-bold text-white">
            {student.firstName} {student.middleName} {student.lastName}
          </h1>
          <p className="text-blue-100 mt-1">
            {student.grade} • Section {student.section}
          </p>
        </div>
      </div>
    </div>
  
    {/* Main Content */}
    <div className="p-6">
      {/* Personal Information Section */}
      <div className="mb-8">
        <h2 className="text-xl font-semibold text-gray-800 mb-4 pb-2 border-b border-gray-200 flex items-center">
          <svg className="w-5 h-5 text-blue-600 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path>
          </svg>
          Personal Information
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <InfoCard 
            title="Full Name" 
            info={`${student.firstName} ${student.middleName} ${student.lastName}`} 
            icon="user"
          />
          <InfoCard 
            title="Age" 
            info={`${student.age}`} 
            icon="calendar"
          />
          <InfoCard 
            title="Gender" 
            info={`${student.gender}`} 
            icon="gender"
          />
          <InfoCard 
            title="Email" 
            info={`${student.email}`} 
            icon="mail"
          />
          <InfoCard 
            title="Phone" 
            info={`${student.phone}`} 
            icon="phone"
          />
        </div>
      </div>
  
      {/* Address Section */}
      <div className="mb-8">
        <h2 className="text-xl font-semibold text-gray-800 mb-4 pb-2 border-b border-gray-200 flex items-center">
          <svg className="w-5 h-5 text-blue-600 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
          </svg>
          Address Information
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <InfoCard 
            title="Country" 
            info={`${student.address.country}`} 
            icon="map-pin"
          />
          <InfoCard 
            title="City" 
            info={`${student.address.city}`} 
            icon="city"
          />
          <InfoCard 
            title="Subcity" 
            info={`${student.address.subCity}`} 
            icon="location"
          />
          <InfoCard 
            title="Woreda" 
            info={`${student.address.woreda}`} 
            icon="pin"
          />
        </div>
      </div>
  
      {/* Guardian Information Section */}
      <div className="mb-8">
        <h2 className="text-xl font-semibold text-gray-800 mb-4 pb-2 border-b border-gray-200 flex items-center">
          <svg className="w-5 h-5 text-blue-600 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"></path>
          </svg>
          Guardian Information
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <InfoCard 
            title="Full Name" 
            info={`${student.parentInfo.parentFirstName} ${student.parentInfo.parentMiddleName} ${student.parentInfo.parentLastName}`} 
            icon="users"
          />
          <InfoCard 
            title="Email" 
            info={`${student.parentInfo.parentEmail}`} 
            icon="mail"
          />
          <InfoCard 
            title="Phone" 
            info={`${student.parentInfo.parentPhone}`} 
            icon="phone"
          />
          <InfoCard 
            title="City" 
            info={`${student.parentInfo.parentCity}`} 
            icon="city"
          />
          <InfoCard 
            title="Subcity" 
            info={`${student.parentInfo.parentSubCity}`} 
            icon="location"
          />
          <InfoCard 
            title="Woreda" 
            info={`${student.parentInfo.parentWoreda}`} 
            icon="pin"
          />
          <InfoCard 
            title="Marital Status" 
            info={`${student.parentInfo.maritalStatus}`} 
            icon="heart"
          />
        </div>
      </div>
    </div>
  </div>
  )
}

export default StudentProfileInfo


const InfoCard = ({ title, info, icon }) => {
    const icons = {
      user: (
        <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path>
        </svg>
      ),
      calendar: (
        <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
        </svg>
      ),
      mail: (
        <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
        </svg>
      ),
      // Add more icons as needed
    };
  
    return (
      <div className="bg-gray-50 p-4 rounded-lg hover:bg-gray-100 transition-colors">
        <div className="flex items-start">
          <div className="flex-shrink-0 mr-3">
            {icons[icon] || icons.user}
          </div>
          <div>
            <h3 className="text-sm font-medium text-gray-500">{title}</h3>
            <p className="mt-1 text-sm text-gray-900">{info || 'Not provided'}</p>
          </div>
        </div>
      </div>
    );
  };