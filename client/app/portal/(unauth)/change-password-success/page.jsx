"use client"

import { Button } from "@/components/ui/button"
import { useRouter } from "next/navigation"
import { CheckCircle } from "lucide-react"

export default function PasswordResetSuccessPage() {
  const router = useRouter()

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-slate-50 to-gray-100 px-4">
      <div className="bg-white rounded-xl shadow-md p-8 max-w-md w-full text-center">
        <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
        <h2 className="text-2xl font-bold mb-2 text-gray-800">Password Changed Successfully</h2>
        <p className="text-gray-600 mb-6">
          Your password has been updated. Please log in using your new password.
        </p>
        <Button
          onClick={() => router.push("/portal/login")}
          className="w-full bg-gradient-to-r from-warm-green to-sage text-white"
        >
          Go to Login
        </Button>
      </div>
    </div>
  )
}
