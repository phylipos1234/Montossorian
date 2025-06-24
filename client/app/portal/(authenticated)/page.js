'use client'
import Profile from '@/components/dashboard/Profile'
import StudentDashboard from '@/components/dashboard/StudentDashboard'
import React, { useState, useEffect } from 'react'
import Students from '@/components/dashboard/Students'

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
import { usePortal } from '@/context/PortalContext'



const Page = () => {
 

  
 const {
    user,
    settings,
    sidebarCollapsed,
    selectedTab,
  } = usePortal()
  

  

 


  return (
    <div className={`min-h-screen flex font-poppins   `}>
      

    
        

        {/* Main content */}
        <main 
          className={`mt-20  py-6  transition-all duration-300 w-full   ${
            sidebarCollapsed ? 'md:pl-2 ' : ' md:pl-64  '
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
  )
}

export default Page