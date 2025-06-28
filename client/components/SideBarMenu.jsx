'use client'
import Sidebar, { SidebarItem } from '@/components/dashboard/SideBar'
import React from 'react'
import HomeOutlinedIcon from '@mui/icons-material/HomeOutlined'
import LibraryBooksIcon from '@mui/icons-material/LibraryBooks'
import CastForEducationIcon from '@mui/icons-material/CastForEducation'
import PeopleIcon from '@mui/icons-material/People'
import SettingsOutlinedIcon from '@mui/icons-material/SettingsOutlined'
import PersonAddAltIcon from '@mui/icons-material/PersonAddAlt'
import WcIcon from '@mui/icons-material/Wc'
import ImportContactsIcon from '@mui/icons-material/ImportContacts'
import AssessmentIcon from '@mui/icons-material/Assessment'
import { 
  AdminPanelSettingsOutlined, 
  AnalyticsOutlined, 
  AppRegistrationRounded 
} from '@mui/icons-material'
import { usePortal } from '@/context/PortalContext'
import { usePathname, useRouter } from 'next/navigation'
import { House } from 'lucide-react'

// Define menu items with their required roles
const menuItems = [
  // Common items for all roles
  {
    path: '/portal',
    text: 'Profile',
    icon: <HomeOutlinedIcon width={20} height={20} />,
    roles: ['superAdmin', 'admin', 'teacher', 'registrar', 'student'],
    tab: 'home'
  },
  
  // Super Admin specific items
  {
    path: '/portal/admin/settings',
    text: 'Settings',
    icon: <SettingsOutlinedIcon width={20} height={20} />,
    roles: ['superAdmin'],
    tab: 'settings'
  },
  {
    path: '/portal/admin/admins',
    text: 'Admins',
    icon: <AdminPanelSettingsOutlined width={20} height={20} />,
    roles: ['superAdmin'],
    tab: 'admins'
  },
  
  // Admin & SuperAdmin items
  {
    path: '/portal/admin/teachers',
    text: 'Teachers',
    icon: <WcIcon width={20} height={20} />,
    roles: ['superAdmin', 'admin'],
    tab: 'teachers'
  },
  {
    path: '/portal/admin/registrars',
    text: 'Registrars',
    icon: <AppRegistrationRounded width={20} height={20} />,
    roles: ['superAdmin', 'admin'],
    tab: 'registrars'
  },
  {
    path: '/portal/admin/grades',
    text: 'Grades',
    icon: <House width={20} height={20} />,
    roles: ['superAdmin', 'admin'],
    tab: 'courses'
  },
  // {
  //   path: '/portal/admin/courses',
  //   text: 'Courses',
  //   icon: <ImportContactsIcon width={20} height={20} />,
  //   roles: ['superAdmin', 'admin'],
  //   tab: 'courses'
  // },
  // {
  //   path: '/portal/admin/assessments',
  //   text: 'Assessments',
  //   icon: <AssessmentIcon width={20} height={20} />,
  //   roles: ['superAdmin', 'admin'],
  //   tab: 'assessments'
  // },
  {
    path: '/portal/admin/roster',
    text: 'Roster',
    icon: <CastForEducationIcon width={20} height={20} />,
    roles: ['superAdmin', 'admin'],
    tab: 'roster'
  },
  
  // Registrar specific items
  // {
  //   path: '/portal/register',
  //   text: 'Register',
  //   icon: <PersonAddAltIcon width={20} height={20} />,
  //   roles: ['registrar'],
  //   tab: 'Register'
  // },
  
  // Shared items (Admin, SuperAdmin, Registrar)
  {
    path: '/portal/admin/students',
    text: 'Students',
    icon: <PeopleIcon width={20} height={20} />,
    roles: ['superAdmin', 'admin', 'registrar'],
    tab: 'students'
  },
  
  // Student specific items
  {
    path: '/portal/student/grade-report',
    text: 'Grade Report',
    icon: <LibraryBooksIcon width={20} height={20} />,
    roles: ['student'],
    tab: 'Grade Report'
  },
  {
    path: '/portal/student/semester-assessment',
    text: 'Semester Assessment',
    icon: <LibraryBooksIcon width={20} height={20} />,
    roles: ['student'],
    tab: 'Semester Assessment'
  },
  
  // Teacher specific items
  {
    path: '/portal/teacher/marks_sheet',
    text: 'Marks',
    icon: <SettingsOutlinedIcon width={20} height={20} />,
    roles: ['teacher'],
    tab: 'marks'
  },
  {
    path: '/portal/teacher/section_students',
    text: 'Students',
    icon: <PeopleIcon width={20} height={20} />,
    roles: ['teacher'],
    condition: (user) => !(user.role === 'teacher' && !user.isHomeRoom),
    tab: 'section-students'
  },
  
  // Analysis items (Admin, SuperAdmin, HomeRoom Teachers)
  {
    path: '/portal/admin/analysis',
    text: 'Analysis',
    icon: <AnalyticsOutlined width={20} height={20} />,
    roles: ['superAdmin', 'admin', 'teacher'],
    condition: (user) => !(user.role === 'teacher' && !user.isHomeRoom),
    tab: 'Analysis'
  }
]

const SideBarMenu = () => {
  const {
    user,
    sidebarCollapsed,
    setSidebarCollapsed,
    selectedTab,
    setSelectedTab
  } = usePortal()

  const pathname = usePathname()
  const router =useRouter()

  if (!user) return null

  // Filter menu items based on user role and conditions
  const filteredItems = menuItems.filter(item => {
    // Check if user has required role
    const hasRole = item.roles.includes(user.role)
    
    // Check if there's a custom condition
    const meetsCondition = item.condition ? item.condition(user) : true
    
    return hasRole && meetsCondition
  })

  return (
    <Sidebar 
      user={user} 
      sidebarCollapsed={sidebarCollapsed} 
      setSidebarCollapsed={setSidebarCollapsed}
    >
      {filteredItems.map((item) => (
        <div 
          key={item.path} 
          onClick={() => {
            // Navigate to the selected path
            router.push(item.path)
            // setSelectedTab(item.tab)
          }}
        >
          <SidebarItem 
            icon={item.icon} 
            text={item.text} 
            active={selectedTab === item.tab || pathname === item.path}
          />
        </div>
      ))}
    </Sidebar>
  )
}

export default SideBarMenu