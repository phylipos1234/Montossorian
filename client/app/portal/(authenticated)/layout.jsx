'use client'
import "@/app/globals.css"
import axios from 'axios'
import { useRouter } from 'next/navigation'
import { useEffect } from "react"
import SideBarMenu from '@/components/SideBarMenu'
import PortalHeader from '@/components/PortalHeader'
import { useMediaQuery } from 'react-responsive'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import { PortalProvider, usePortal } from '@/context/PortalContext'

export default function AuthLayout({
  children,
}) {
  return (
    <html lang="en">
      <body>
        <PortalProvider>
          <AuthLayoutContent>{children}</AuthLayoutContent>
        </PortalProvider>
      </body>
    </html>
  )
}

function AuthLayoutContent({ children }) {
  const {
    user,
    settings,
    isLoading,
    isError,
    selectedTab,
    sidebarCollapsed,
    setUser,
    setSettings,
    setSelectedTab,
    setSidebarCollapsed,
    setIsLoading,
    setIsError
  } = usePortal()
  
  const router = useRouter()
  const isMobile = useMediaQuery({ maxWidth: 640 })

  const getMe = async () => {
    try {
      const res = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/users/me`, {
        withCredentials: true
      })
      if (res.data.data.user.status == 'inactive') {
        router.push('/portal/pending')
        return
      } else if (res.data.data.user.hasChangedPassword === false) {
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

  useEffect(() => {
    if (isMobile) {
      setSidebarCollapsed(true)
    } else {
      setSidebarCollapsed(false)
    }
  }, [isMobile, selectedTab])

  useEffect(() => {
    getMe()
    getSettings()
  }, [])

  return (
    <>
      <ToastContainer />
      {user && <SideBarMenu />}
      <PortalHeader />
      {children}
    </>
  )
}