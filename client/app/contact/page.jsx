'use client'
import Card1 from '@/componets/Card1'
import Contact from '@/componets/Contact'
import Login from '@/componets/Login'
import LocationMap from '@/componets/LocationMap'
import React from 'react'
import Navbar  from '@/componets/Navbar'
import Footer from '@/componets/Footer'

function page() {
  return (
   <div>
    <Navbar/>
       <Card1/>
       <Contact/>
       <LocationMap/>
       <Footer/>
    </div>
  )
}

export default page