'use client'
import Sidebar, { SidebarItem } from '@/components/dashboard/SideBar'

import React  from 'react'
import HomeOutlinedIcon from '@mui/icons-material/HomeOutlined';
import LibraryBooksIcon from '@mui/icons-material/LibraryBooks';
import CastForEducationIcon from '@mui/icons-material/CastForEducation';
import PeopleIcon from '@mui/icons-material/People';
import SettingsOutlinedIcon from '@mui/icons-material/SettingsOutlined';
import PersonAddAltIcon from '@mui/icons-material/PersonAddAlt';
import WcIcon from '@mui/icons-material/Wc';
import ImportContactsIcon from '@mui/icons-material/ImportContacts';
import AssessmentIcon from '@mui/icons-material/Assessment';
import { AdminPanelSettingsOutlined, AnalyticsOutlined, AppRegistrationRounded } from '@mui/icons-material';
import { usePortal } from '@/context/PortalContext';
// import { IoAnalytics } from "react-icons/io5";
// import { PiCashRegisterLight } from "react-icons/pi"
// import { MdOutlineAdminPanelSettings } from "react-icons/md"

const SideBarMenu =()=>{

  const {
    user,
    sidebarCollapsed,
    setSidebarCollapsed,
    selectedTab,
    setSelectedTab
  } = usePortal()

    return  <Sidebar user={user} sidebarCollapsed={sidebarCollapsed} setSidebarCollapsed={setSidebarCollapsed} >
    <div onClick={()=>setSelectedTab('home')}  >
    <SidebarItem icon={<HomeOutlinedIcon width={20} height={20} />} text='Home' active={selectedTab=='home'} />
    </div>
    {user.role=='superAdmin' && 
    <><div onClick={() => setSelectedTab('settings')}>
          <SidebarItem icon={<SettingsOutlinedIcon width={20} height={20} />} text='Settings' active={selectedTab == 'settings'} />
  
        </div><div onClick={() => setSelectedTab('admins')}>
            <SidebarItem icon={<AdminPanelSettingsOutlined width={20} height={20} />} text='Admins' active={selectedTab == 'admins'} />
          </div>
          </>
    }
  
    
  
    {(user.role=='admin' || user.role=='superAdmin' )  && <>
     
  
    <div onClick={() => setSelectedTab('teachers')}>
        <SidebarItem icon={<WcIcon width={20} height={20} />} text='Teachers' active={selectedTab == 'teachers'} />
      </div>
      <div onClick={() => setSelectedTab('registrars')}>
          <SidebarItem icon={<AppRegistrationRounded width={20} height={20} />} text='Registrars' active={selectedTab == 'registrars'} />
      </div>
  
      <div onClick={() => setSelectedTab('courses')}>
          <SidebarItem icon={<ImportContactsIcon width={20} height={20} />} text='Courses' active={selectedTab == 'courses'} />
        </div>
        <div onClick={() => setSelectedTab('assessments')}>
          <SidebarItem icon={<AssessmentIcon width={20} height={20} />} text='Assessments' active={selectedTab == 'assessments'} />
        </div>
        <div onClick={() => setSelectedTab('roster')}>
          <SidebarItem icon={<CastForEducationIcon width={20} height={20} />} text='Roster' active={selectedTab == 'roster'} />
        </div>
        
        
  
  
        </>
    }
   {user.role=='registrar' && <div onClick={() => setSelectedTab('Register')}>
          <SidebarItem icon={<PersonAddAltIcon width={20} height={20} />} text='Register' active={selectedTab == 'Register'} />
        </div>}
  
    {((user.role =='admin') ||(user.role=='superAdmin') || (user.role=='teacher' && user.isHomeRoom) || (user.role=='registrar'))  &&
    <div onClick={() => setSelectedTab('students')}>
        <SidebarItem icon={<PeopleIcon width={20} height={20} />} text='Students' active={selectedTab == 'students'} />
      </div>}
  
      
      
      {user.role =='student' &&
      <div onClick={() => setSelectedTab('Grade Report')}>
          <SidebarItem icon={<LibraryBooksIcon width={20} height={20} />} text='Grade Report' active={selectedTab == 'Grade Report'} />
        </div>
        }
  
  {user.role =='student' &&
      <div onClick={() => setSelectedTab('Semester Assessment')}>
          <SidebarItem icon={<LibraryBooksIcon width={20} height={20} />} text='Semester Assessment' active={selectedTab == 'Semester Assessment'} />
        </div>
        }
  {user.role=='teacher' && 
    <><div onClick={() => setSelectedTab('marks')}>
          <SidebarItem icon={<SettingsOutlinedIcon width={20} height={20} />} text='Marks' active={selectedTab == 'marks'} />
  
        </div>
  
        
          </>
    }
  
 
  
  {((user.role =='admin') ||(user.role=='superAdmin') || (user.role=='teacher' && user.isHomeRoom))  &&
    <div onClick={() => setSelectedTab('Analysis')}>
        <SidebarItem icon={<AnalyticsOutlined width={20} height={20} />} text='Analysis' active={selectedTab == 'Analysis'} />
      </div>}
  
   
    {/* <SidebarItem icon={<LogoutIcon width={20} height={20} />} text='Logout'  /> */}
    
   </Sidebar>
  }


  export default SideBarMenu