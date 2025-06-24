import type React from "react"
import type { Metadata } from "next"
import { Inter, Poppins } from "next/font/google"
import "./globals.css"


const inter = Inter({ subsets: ["latin"] })
const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-poppins",
})

export const metadata: Metadata = {
  title: "Montossorian School - Excellence in Montessorian Education",
  icons: {
    icon: "/mont_logo1.jpg", 
  },
  description:
    "Premier Montessori-based education in Addis Ababa, Ethiopia. Nurturing young minds through innovative teaching methods.",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} ${poppins.variable} font-poppins `}>
       {children}
      </body>
    </html>
  )
}
