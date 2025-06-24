"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu, X, GraduationCap } from "lucide-react"
import Image from "next/image"

const UnAuthHeader = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

 

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled ? "bg-white/95 backdrop-blur-md shadow-lg" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2 group">
            <div className="p-[2px] rounded-sm bg-warm-green  group-hover:bg-soft-blue transition-colors duration-300">
              <Image
                        src="/logo.svg"
                        alt="Montossorian School"
                        width={25}
                        height={25}
                        className="object-cover"
                        priority
                      />
            </div>
             
            <span className="text-xl font-bold text-[#20B2AA]">Montossorian School</span>
          </Link>

         

         
        </div>

      
      </div>
    </nav>
  )
}

export default UnAuthHeader
