
'use client'
import  "@/app/globals.css"
import axios from 'axios'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from "react"
import SideBarMenu from '@/components/SideBarMenu'
import PortalHeader from '@/components/PortalHeader'
import { useMediaQuery } from 'react-responsive';
import {  ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'





export default function AuthLayout({
  children,
}: {
  children: React.ReactNode
}) {

   const [user, setUser] = useState(null)
    const [settings, setSettings] = useState(null)
      const [isLoading, setIsLoading] = useState(true)
      const [isError, setIsError] = useState(false)
      const [selectedTab, setSelectedTab] = useState('home')
       const [sidebarCollapsed, setSidebarCollapsed] = useState(false)

   const router = useRouter()

  const getMe = async () => {
    try {
      const res = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/users/me`, {
        withCredentials: true
      })
      if (res.data.data.user.status == 'inactive') {
        router.push('/portal/pending')
        return
      }else if (res.data.data.user.hasChangedPassword===false) {
        router.push('/portal/change-password')
        return
      }
      setUser(res.data.data.user)
      localStorage.setItem('user', JSON.stringify(res.data.data.user))
      setIsLoading(false)
    } catch (error) {
      console.log('error getting user me: ', error)
      router.push('/portal/login')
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

  const isMobile = useMediaQuery({ maxWidth: 640 });

  useEffect(() =>{
  if (isMobile) {
      setSidebarCollapsed(true);
    } else {
      setSidebarCollapsed(false);
    }
  },[isMobile,selectedTab])

  useEffect(() => {
    getMe()
    getSettings()
  }, [])



  return (
    <html lang="en">
      {/* <UnAuthHeader /> */}
      <body>
         <ToastContainer />
     {user && <SideBarMenu 
          user={user} 
          setSidebarCollapsed={setSidebarCollapsed}
          sidebarCollapsed={sidebarCollapsed}
          selectedTab={selectedTab} 
          setSelectedTab={setSelectedTab} 
        />}
      <PortalHeader
            setSidebarCollapsed={setSidebarCollapsed}
            sidebarCollapsed={sidebarCollapsed}
            user={user}
         />
        
        {children}
        </body>
    </html>
  )
}
