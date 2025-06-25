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
    <div className={`  font-poppins   `}>
      

    
        

      
          {user && selectedTab == 'home' && <Profile profiledata={user} />}
          
          {user && user.role == 'student' && (
            <>
              {selectedTab == 'Grade Report' && <StudentDashboard user={user} settings={settings} />}
              {selectedTab == 'Semester Assessment' && <SemesterReport user={user} settings={settings} />}
            </>
          )}

         
       
     
    </div>
  )
}

export default Page