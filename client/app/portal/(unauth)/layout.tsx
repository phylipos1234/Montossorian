
import  "@/app/globals.css"
import UnAuthHeader from "@/components/common/UnAuthHeader"

export const metadata = {
  title: "Montossorian School - Excellence in Montessorian Education",
  icons: {
    icon: "/mont_logo1.jpg", 
  },
  description:
    "Premier Montessori-based education in Addis Ababa, Ethiopia. Nurturing young minds through innovative teaching methods.",
}

export default function UnAuthLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
      <UnAuthHeader />
        {children}
        </body>
    </html>
  )
}
