"use client"

import React, { useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import axios from 'axios'
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { Loader2, ArrowLeft, MailCheck } from 'lucide-react'
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { CustomOtpInput } from "@/components/ui/custom-otp-input"

function VerifyOTP() {
  const searchParams = useSearchParams()
  const email = searchParams.get("email")
  const router = useRouter()
  
  const [otp, setOtp] = useState("")
  const [loading, setLoading] = useState(false)
  const [resending, setResending] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (otp.length !== 6) {
      toast.error("Please enter a 6-digit code")
      return
    }
    
    setLoading(true)
    try {
      const url=`${process.env.NEXT_PUBLIC_API_URL}/users/verify-otp`;
      await axios.post(url, { email, otp },{
        withCredentials: true
      })
      toast.success("Verification successful!")
      router.push(`/portal/reset-password?email=${encodeURIComponent(email)}`)
    } catch (err) {
      toast.error(err.response?.data?.message || "Verification failed. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  const handleResendOTP = async () => {
    setResending(true)
    try {
      const url=`${process.env.NEXT_PUBLIC_API_URL}/users/send-otp`;
      await axios.post(url, { email },{
        withCredentials: true
      })
      toast.success("New verification code sent!")
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to resend code. Please try again.")
    } finally {
      setResending(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 to-gray-100 p-4">
      <ToastContainer />
      <Card className="w-full max-w-md shadow-xl rounded-xl overflow-hidden border-0">
        <CardHeader className="bg-gradient-to-r from-warm-green to-sage p-6">
          <button 
            onClick={() => router.back()} 
            className="absolute left-6 top-6 text-white hover:text-white/80 transition-colors"
            aria-label="Go back"
          >
            <ArrowLeft className="h-5 w-5" />
          </button>
          <div className="flex flex-col items-center text-center">
            <MailCheck className="h-8 w-8 text-white mb-2" />
            <CardTitle className="text-white text-2xl font-bold">Verify Your Email</CardTitle>
            <CardDescription className="text-white/90 mt-1">
              Enter the 6-digit code sent to {email}
            </CardDescription>
          </div>
        </CardHeader>
        
        <CardContent className="p-6">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="flex flex-col items-center space-y-4">
              <CustomOtpInput 
                length={6}
                onChange={setOtp}
                className="gap-3"
                inputClassName="border-gray-300 focus:border-sage focus:ring-sage"
              />
              
              <p className="text-sm text-gray-500 text-center">
                Didn't receive a code?{" "}
                <button
                  type="button"
                  onClick={handleResendOTP}
                  disabled={resending}
                  className="text-sage font-medium hover:underline disabled:opacity-50"
                >
                  {resending ? "Sending..." : "Resend code"}
                </button>
              </p>
            </div>
            
            <Button
              type="submit"
              className="w-full py-3 rounded-lg bg-gradient-to-r from-warm-green to-sage text-white font-semibold hover:from-warm-green/90 hover:to-sage/90 transition-all duration-300 shadow-md hover:shadow-lg"
              disabled={loading || otp.length !== 6}
            >
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Verifying...
                </>
              ) : (
                "Verify Code"
              )}
            </Button>
          </form>
        </CardContent>
        
        <CardFooter className="bg-gray-50 p-4 border-t flex justify-center">
          <p className="text-sm text-gray-600">
            Entered wrong email?{" "}
            <button 
              onClick={() => router.push('/portal/forgot-password')} 
              className="text-sage font-medium hover:underline"
            >
              Go back
            </button>
          </p>
        </CardFooter>
      </Card>
    </div>
  )
}

export default VerifyOTP