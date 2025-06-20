'use client'
import Profile from '@/components/dashboard/Profile'
import StudentDashboard from '@/components/dashboard/StudentDashboard'
import React, { useState, useEffect } from 'react'
import axios from 'axios'
import Students from '@/components/dashboard/Students'
import { useRouter } from 'next/navigation'
import LoadingScreen from '@/components/LoadingScreen'
import Teachers from '@/components/dashboard/Teachers'
import Courses from '@/components/dashboard/Courses'
import SectionStudents from '@/components/dashboard/SectionStudents'
import GeneralSettings from '@/components/dashboard/Settings'
import Roster from '@/components/dashboard/Roster'
import Admins from '@/components/dashboard/Admins'
import Assessments from '@/components/dashboard/Assessments'
import MarkSheet from '@/components/dashboard/MarkSheet'
import SemesterReport from '@/components/dashboard/SemeterReport'
import Analysis from '@/components/dashboard/Analysis'
import Registration from '@/components/Registeration/Registration'
import Registrar from '@/components/dashboard/Registrar'
import SideBarMenu from '@/components/SideBarMenu'
import PortalHeader from '@/components/PortalHeader'
import { useMediaQuery } from 'react-responsive';

const Page = () => {
  const [profiledata, setProfiledata] = useState(null)
  const [user, setUser] = useState(null)
  const [settings, setSettings] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const [isError, setIsError] = useState(false)
  const [selectedTab, setSelectedTab] = useState('home')
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const router = useRouter()

  const isMobile = useMediaQuery({ maxWidth: 640 });

  const handleLogout = async () => {
    try {
      const res = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/users/logout`, {
        withCredentials: true
      })
      router.push('/login')
    } catch (error) {
      console.log('error logging out: ', error)
    }
  }

  const getMe = async () => {
    try {
      const res = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/users/me`, {
        withCredentials: true
      })
      if (res.data.data.user.status == 'inactive') {
        router.push('/portal/pending')
        return
      }
      setUser(res.data.data.user)
      localStorage.setItem('user', JSON.stringify(res.data.data.user))
      setIsLoading(false)
    } catch (error) {
      console.log('error getting user me: ', error)
      router.push('/login')
    }
  }

  const getSettings = async () => {
    try {
      setIsLoading(true)
      const res = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/settings`, {
        withCredentials: true
      })
      setSettings(res.data.data[0])
      setIsLoading(false)
      localStorage.setItem('settings', JSON.stringify(res.data.data[0]))
    } catch (error) {
      setIsError(true)
      setIsLoading(false)
      console.log('error getting settings: ', error)
    }
  }

  useEffect(() => {
    getMe()
    getSettings()
  }, [])

  if (isLoading) {
    return <LoadingScreen />
  }

  if (isError) {
    return null
  }

 


  return (
    <div className={`min-h-screen flex font-poppins `}>
      {/* Side bar */}
      {user && (
        <SideBarMenu 
          user={user} 
          setSidebarCollapsed={setSidebarCollapsed}
          sidebarCollapsed={sidebarCollapsed}
          selectedTab={selectedTab} 
          setSelectedTab={setSelectedTab} 
          collapsed={sidebarCollapsed}
          setCollapsed={setSidebarCollapsed}
        />
      )}

      {/* Main content area */}
      <div className="flex-1 flex flex-col">
        <PortalHeader
            setSidebarCollapsed={setSidebarCollapsed}
            sidebarCollapsed={sidebarCollapsed}
            user={user}
            handleLogout={handleLogout}
         />

        {/* Main content */}
        <main 
          className={`mt-20 p-6 transition-all duration-300 bg-white ${
            sidebarCollapsed ? 'ml-0' : ' sm:ml-64'
          }`}
        >
          {user && selectedTab == 'home' && <Profile profiledata={user} />}
          
          {user && (user.role == 'admin' || user.role == 'superAdmin') && (
            <>
              {selectedTab == 'students' && <Students user={user} setting={settings} />}
              {user.role == 'superAdmin' && selectedTab == 'admins' && <Admins setting={settings} />}
              {selectedTab == 'teachers' && <Teachers user={user} setting={settings} />}
              {selectedTab == 'registrars' && <Registrar user={user} setting={settings} />}
              {selectedTab == 'courses' && <Courses user={user} setting={settings} />}
              {selectedTab == 'assessments' && <Assessments user={user} />}
              {selectedTab == 'roster' && <Roster user={user} setting={settings} />}
              {selectedTab == 'settings' && <GeneralSettings setting={settings} />}
            </>
          )}

          {user && user.role == 'teacher' && (
            <>
              {(selectedTab == 'students' && user.isHomeRoom) && <SectionStudents user={user} />}
              {selectedTab == 'marks' && <MarkSheet classes={user.classes} settings={settings} />}
            </>
          )}
          
          {user && user.role == 'registrar' && (
            <>
              {selectedTab == 'students' && <Students user={user} setting={settings} />}
              {selectedTab == 'Register' && <Registration teacher={user} />}
            </>
          )}
                    
          {user && user.role == 'student' && (
            <>
              {selectedTab == 'Grade Report' && <StudentDashboard user={user} settings={settings} />}
              {selectedTab == 'Semester Assessment' && <SemesterReport user={user} settings={settings} />}
            </>
          )}

          {user && user.role !== 'student' && (
            <>
              {selectedTab == 'Analysis' && <Analysis user={user} settings={settings} />}
            </>
          )}
        </main>
      </div>
    </div>
  )
}

export default Page