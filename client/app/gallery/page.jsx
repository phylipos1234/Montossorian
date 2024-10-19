import React from 'react'
import Gallery from '@/componets/Gallery'
import Navbar  from '../../componets/Navbar'
import Footer from '@/componets/Footer'
function page() {
  return (
    <div className=''>
       <Navbar/>
        <Gallery/>
        <Footer/>
    </div>
  )
}

export default page