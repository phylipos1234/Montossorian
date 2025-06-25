'use client'
import "@/app/globals.css"
import axios from 'axios'
import { usePathname, useRouter } from 'next/navigation'
import { useEffect } from "react"
import SideBarMenu from '@/components/SideBarMenu'
import PortalHeader from '@/components/PortalHeader'
import { useMediaQuery } from 'react-responsive'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import { PortalProvider, usePortal } from '@/context/PortalContext'
import PulseLoading from "@/components/PulseLoading"

// Define your role types
// type Role = 'admin' | 'teacher' | 'student' | 'registrar'

// Define protected routes and their required roles
const protectedRoutes = {
  '/portal/admin/students': ['admin','superAdmin','registrar'],
  '/portal/admin/register': ['admin','superAdmin','registrar'],
  '/portal/admin/analysis': ['admin','superAdmin','teacher'],
  '/portal/admin/admins': ['superAdmin'],
  '/portal/admin': ['admin','superAdmin'],
  '/portal/register': ['admin','superAdmin','registrar'],
  '/portal/teacher': ['teacher', 'admin'],
  '/portal/student': ['student'],
  '/portal/settings': ['admin', 'registrar'],
  // Add all your protected routes here
}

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
  const pathname = usePathname()
  // const cp = window.location.pathname
  // console.log("the cpppppppppppppp : ", pathname)


  const checkRouteAccess = (userRole, pathname) => {
    // Find the matching route pattern
    const routeKey = Object.keys(protectedRoutes).find(route => 
      pathname.startsWith(route)
    )
    
    if (routeKey) {
      const allowedRoles = protectedRoutes[routeKey]
      return allowedRoles.includes(userRole)
    }
    
    // Allow access to non-protected routes
    return true
  }


  useEffect(() =>{
    if(user) {
     if( !checkRouteAccess(user.role, pathname)) {
        router.push('/portal/unauthorized')
      }
    }

  },[pathname, user])

  const getMe = async () => {
    try {
      const res = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/users/me`, {
        withCredentials: true
      })
      
      const currentUser = res.data.data.user
      
      // Check inactive status
      if (currentUser.status == 'inactive') {
        router.push('/portal/pending')
        return
      }
      
      // Check password change requirement
      if (currentUser.hasChangedPassword === false) {
        router.push('/portal/change-password')
        return
      }
      
      // Check role-based access
      const currentPath = window.location.pathname
      if (!checkRouteAccess(currentUser.role, currentPath)) {
        router.push('/portal/unauthorized')
        return
      }
      
      setUser(currentUser)
      localStorage.setItem('user', JSON.stringify(currentUser))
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
    
    // Add route change listener for client-side navigation
    const handleRouteChange = (url) => {
      if (user && !checkRouteAccess(user.role, url)) {
        router.push('/portal/unauthorized')
      }
    }
    
    // Listen to route changes
    window.addEventListener('popstate', () => {
      handleRouteChange(window.location.pathname)
    })
    
    return () => {
      window.removeEventListener('popstate', () => {
        handleRouteChange(window.location.pathname)
      })
    }
  }, [])


  

  if (isLoading) {
    return (
      <PulseLoading />
    )
  }

  return (
    <>
      <ToastContainer />
      {user && <SideBarMenu />}
      <PortalHeader />
      <main 
        className={`py-6 mt-16 transition-all duration-300 w-full ${
          sidebarCollapsed ? 'md:pl-2' : 'md:pl-64'
        }`}
      >
        {children}
      </main>
    </>
  )
}