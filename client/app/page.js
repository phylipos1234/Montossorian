'use client';

import Hero from "@/componets/Hero";
import About from "@/componets/About";
import Glance from "@/componets/Glance";
import Manager from "@/componets/Manager";
import Service from "@/componets/Service";
import Contact from "@/componets/Contact";
import Navbar from "@/componets/Navbar";
import Footer from "@/componets/Footer";
import Activities from "@/componets/Activities";
export default function Home() {
  return (
    <div className="overflow-x-hidden" >
     <Navbar/>
    <Hero/>
    <About props={{bgColor:"#D5D9E5",textColor:"#11112B",svgFill:"#11112B"}}/>
    <Glance/>
    <Manager/>
    <Activities/>
    <Service/>
    <Contact/>
    <Footer/>
    </div>

  );
}
