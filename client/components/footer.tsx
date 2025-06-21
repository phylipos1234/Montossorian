import Link from "next/link"
import { Facebook, Twitter, Instagram, Mail, Phone, MapPin, GraduationCap } from "lucide-react"
import Image from "next/image"

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo and Description */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              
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
              <span className="text-xl font-bold">Montossorian School</span>
            </div>
            <p className="text-gray-300 mb-6 max-w-md">
              Excellence in Montessorian education, nurturing young minds through innovative teaching methods in the heart
              of Addis Ababa, Ethiopia.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="p-2 bg-gray-800 rounded-lg hover:bg-warm-green transition-colors duration-300">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="p-2 bg-gray-800 rounded-lg hover:bg-warm-green transition-colors duration-300">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="p-2 bg-gray-800 rounded-lg hover:bg-warm-green transition-colors duration-300">
                <Instagram className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {["About Us", "Gallery", "Rules", "Contact", "Portal"].map((link) => (
                <li key={link}>
                  <Link
                    href={`/${link.toLowerCase().replace(" ", "-")}`}
                    className="text-gray-300 hover:text-warm-green transition-colors duration-300"
                  >
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact Info</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <MapPin className="h-5 w-5 text-warm-green" />
                <span className="text-gray-300">Addis Ababa, Ethiopia</span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-warm-green" />
                <span className="text-gray-300">+251974020202</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-warm-green" />
                <span className="text-gray-300 truncate  ">montossorianschoolsystem@gmail.com</span>
              </div>
            </div>
          </div>
        </div>
        

        <div className="border-t border-gray-800 mt-8 pt-8 text-center">
          <p className="text-gray-300">© {new Date().getFullYear()} Montossorian School. All rights reserved.</p>
          <p className="text-lg mt-2 text-gray-300">
            Built by{" "}
            <a
              href="https://algonixtechnologies.com/"
              target="_blank"
              className="text-[#99CCFF] font-bold hover:text-[#66CCFF]"
            >
              Algonix Technologies
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
