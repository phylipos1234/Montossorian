'use client'
import Profile from '@/components/dashboard/Profile'
import StudentDashboard from '@/components/dashboard/StudentDashboard'
import Image from 'next/image'
import React,{useState,useEffect} from 'react'
import axios from 'axios'
import HomeOutlinedIcon from '@mui/icons-material/HomeOutlined';
import LibraryBooksIcon from '@mui/icons-material/LibraryBooks';
import CastForEducationIcon from '@mui/icons-material/CastForEducation';
import PeopleIcon from '@mui/icons-material/People';
import LogoutIcon from '@mui/icons-material/Logout';
import SettingsOutlinedIcon from '@mui/icons-material/SettingsOutlined';
import WindowIcon from '@mui/icons-material/Window';
import Students from '@/components/dashboard/Students'
import PersonAddAltIcon from '@mui/icons-material/PersonAddAlt';
import { useRouter } from 'next/navigation'
import LoadingScreen from '@/components/LoadingScreen'
import Sidebar, { SidebarItem } from '@/components/dashboard/SideBar'
import WcIcon from '@mui/icons-material/Wc';
import ImportContactsIcon from '@mui/icons-material/ImportContacts';
import Teachers from '@/components/dashboard/Teachers'
import Courses from '@/components/dashboard/Courses'
import Sections from '@/components/dashboard/Sections'
import SectionStudents from '@/components/dashboard/SectionStudents'
import GeneralSettings from '@/components/dashboard/Settings'
import Roster from '@/components/dashboard/Roster'
import Admins from '@/components/dashboard/Admins'
import SuperAdminStudents from '@/components/dashboard/SuperAdminStudents'
import AssessmentIcon from '@mui/icons-material/Assessment';
import Assessments from '@/components/dashboard/Assessments'
import MarkSheet from '@/components/dashboard/MarkSheet'
import SemesterReport from '@/components/dashboard/SemeterReport'
import Analysis from '@/components/dashboard/Analysis'
import { IoAnalytics } from "react-icons/io5";
import Registration from '@/components/Registeration/Registration'
import { PiCashRegisterLight } from "react-icons/pi"
import { MdOutlineAdminPanelSettings } from "react-icons/md"
import Registrar from '@/components/dashboard/Registrar'

const page = () => {
         
  const [profiledata,setProfiledata]=useState(null)
  const [user, setUser] = useState(null);
  const [settings, setSettings] = useState(null);
  const [isLoading,setIsLoading]=useState(true)
  const [isError,setIsError]=useState(false)
  const [selectedTab,setSelectedTab]= useState('home')
  const router = useRouter()



  const handleLogout = async() => {
    try {
      const res= await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/users/logout`,{
        withCredentials:true
      });
      router.push('/login')
     
      
    } catch (error) {
      console.log("error loging out: ",error)
    }
  
  
  }
  
  const getMe = async () => {
    try {
      const res = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/users/me`,{
        withCredentials:true
      });
      if(res.data.data.user.status=='inactive'){
        router.push('/portal/pending');
        return
      }
      setUser(res.data.data.user)
      localStorage.setItem('user',JSON.stringify(res.data.data.user))
      setIsLoading(false)
    } catch (error) {
      console.log("error getting user me: ",error)
      router.push('/login')
    }
  
  }

  const getSettings = async () => {
    try {
      setIsLoading(true)
      const res = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/settings`,{
        withCredentials:true
      });
      setSettings(res.data.data[0])
      setIsLoading(false)
      localStorage.setItem('settings',JSON.stringify(res.data.data[0]))
    } catch (error) {
      setIsError(true)
      setIsLoading(false)
      
      console.log("error getting settings: ",error)
    }

  }


 
 
  useEffect(()=>{
    getMe()
    getSettings()
    // setIsLoading(false)
 },[])

 if(isLoading){
  return <LoadingScreen/>
 }

 if(isError){
  return null
 }


  return (
    <div className='h-screen flex '>
    {/* Side bar */}
     {user && <SideBarMenu user={user} selectedTab={selectedTab} setSelectedTab={setSelectedTab} />}
    <div className='w-full h-[100vh] overflow-y-auto'>
     {/* nav bar */}
     <div className=' sticky top-0 w-full bg-[#fff]  flex justify-between px-4 items-center shadow-md h-20 font-Space '>
       
       <h1>Logo</h1>
       <ul className='flex  items-center gap-4 font'>
         <li>Home</li>
         <li>Dashboard</li>
         <button onClick={handleLogout} className='bg-red-500 text-white px-2 py-[2px] rounded-md'> <LogoutIcon/> Logout </button>
       </ul>
     </div>

   <div className='h-full w-full overflow-x-hidden '>
    

    
       {/* main content */}
       <div className='flex-1 mt-6 '>
      {user && selectedTab=='home' && <Profile profiledata={user} />}
      
       {user && (user.role=='admin' || user.role=='superAdmin') && <>
          
          {selectedTab == 'students' && <Students user={user} setting={settings} />}
          {user.role=='superAdmin' && selectedTab == 'admins' && <Admins setting={settings} />}
          {/* {user.role=='superAdmin' && selectedTab == 'students' && <SuperAdminStudents />} */}
          { selectedTab == 'teachers' && <Teachers user={user} setting={settings} />}
          { selectedTab == 'registrars' && <Registrar user={user} setting={settings} />}
          { selectedTab == 'courses' && <Courses user={user} setting={settings}  />}
          { selectedTab == 'assessments' && <Assessments user={user} />}
          { selectedTab == 'roster' && <Roster user={user} setting={settings} />}
          { selectedTab == 'settings' && <GeneralSettings setting={settings} />}
        
          {/* { selectedTab == 'sections' && <Sections />} */}
         
          
       </>
        
       }

       {user && user.role=='teacher' && <>
          
          {(selectedTab == 'students' && user.isHomeRoom )&& <SectionStudents user ={user} />}
          {selectedTab == 'marks' && <MarkSheet classes ={user.classes} settings={settings} />}
          
       </>
        
       }
       {
          user && user.role=='registrar' && <>
           {selectedTab == 'students' && <Students user={user} setting={settings} />}
            {selectedTab == 'Register' && <Registration teacher={user} />}
          </>
       }
       {user && user.role=='student' && <>
          
        { selectedTab == 'Grade Report' && <StudentDashboard user={user} settings={settings} />}
        { selectedTab == 'Semester Assessment' && <SemesterReport user={user} settings={settings}  />}
        
          
       </>
        
       }

       

{user && user.role !=='student' && <>
          
  { selectedTab == 'Analysis' && <Analysis user={user} settings={settings} />}
         
          
            
         </>
          
         }
      
      {/* {user && user.role !=='admin' &&<StudentDashboard />} */}
     

       </div>
       
   
   </div>

    </div>
     
  </div>
  )
}

export default page






const SideBarMenu =({selectedTab,setSelectedTab,user})=>{


  return  <Sidebar>
  <div onClick={()=>setSelectedTab('home')} >
  <SidebarItem icon={<HomeOutlinedIcon width={20} height={20} />} text='Home' active={selectedTab=='home'} />
  </div>
  {user.role=='superAdmin' && 
  <><div onClick={() => setSelectedTab('settings')}>
        <SidebarItem icon={<SettingsOutlinedIcon width={20} height={20} />} text='Settings' active={selectedTab == 'settings'} />

      </div><div onClick={() => setSelectedTab('admins')}>
          <SidebarItem icon={<MdOutlineAdminPanelSettings width={20} height={20} />} text='Admins' active={selectedTab == 'admins'} />
        </div></>
  }

  

  {(user.role=='admin' || user.role=='superAdmin' )  && <>
   

  <div onClick={() => setSelectedTab('teachers')}>
      <SidebarItem icon={<WcIcon width={20} height={20} />} text='Teachers' active={selectedTab == 'teachers'} />
    </div>
    <div onClick={() => setSelectedTab('registrars')}>
        <SidebarItem icon={<PiCashRegisterLight width={20} height={20} />} text='Registrars' active={selectedTab == 'registrars'} />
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

{user.role=='registrar' && <div onClick={() => setSelectedTab('Register')}>
        <SidebarItem icon={<PersonAddAltIcon width={20} height={20} />} text='Register' active={selectedTab == 'Register'} />
      </div>}

{((user.role =='admin') ||(user.role=='superAdmin') || (user.role=='teacher' && user.isHomeRoom))  &&
  <div onClick={() => setSelectedTab('Analysis')}>
      <SidebarItem icon={<IoAnalytics width={20} height={20} />} text='Analysis' active={selectedTab == 'Analysis'} />
    </div>}

 
  {/* <SidebarItem icon={<LogoutIcon width={20} height={20} />} text='Logout'  /> */}
  
 </Sidebar>
}