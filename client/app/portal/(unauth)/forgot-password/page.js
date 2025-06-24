"use client"

import React, { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from "@/components/ui/button"
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { Input } from "@/components/ui/input"
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card"
import { Loader2 } from "lucide-react"
import axios from 'axios';

function ForgotPassword() {
  const [email, setEmail] = useState("")
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      const url=`${process.env.NEXT_PUBLIC_API_URL}/users/send-otp`;
      await axios.post(url, { email },{
        withCredentials: true
      })
      toast.success("OTP sent to your email. Please check your inbox.")
      router.push(`/portal/verify-otp?email=${encodeURIComponent(email)}`)
    } catch (err) {
      console.error("Error sending OTP:", err)
      toast.error(err.response?.data?.message || "Failed to send OTP. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center font-poppins justify-center bg-gradient-to-br from-slate-50 to-gray-100 p-4">
        <ToastContainer />
      <Card className="w-full max-w-xl shadow-xl rounded-xl overflow-hidden border-0">
        <CardHeader className="bg-gradient-to-r from-warm-green to-sage p-6">
          <CardTitle className="text-white text-2xl font-bold font-poppins">Reset Your Password</CardTitle>
          <CardDescription className="text-white/90">
            Enter your email to receive a verification code
          </CardDescription>
        </CardHeader>
        
        <CardContent className="p-6">
          <form onSubmit={handleSubmit} className="space-y-6 font-poppins">
            <div className="space-y-4">
              <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                Email Address
              </label>
              <Input
                id="email"
                type="email"
                required
                placeholder="your@email.com"
                className="w-full p-3 rounded-lg border-gray-300 focus:ring-2 focus:ring-sage focus:border-transparent"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <p className="text-xs text-gray-500 mt-1">
                We'll send a 6-digit code to this email
              </p>
            </div>
            
            <Button
              type="submit"
              className="w-full py-3 rounded-lg bg-gradient-to-r from-warm-green to-sage text-white font-semibold hover:from-warm-green/90 hover:to-sage/90 transition-all duration-300 shadow-md hover:shadow-lg"
              disabled={loading}
            >
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Sending...
                </>
              ) : (
                "Send Verification Code"
              )}
            </Button>
          </form>
        </CardContent>
        
        <CardFooter className="bg-gray-50 p-4 border-t flex justify-center">
          <p className="text-sm text-gray-600">
            Remember your password?{" "}
            <button 
              onClick={() => router.push('/portal/login')} 
              className="text-sage font-medium hover:underline"
            >
              Sign in
            </button>
          </p>
        </CardFooter>
      </Card>
      
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-warm-green to-sage"></div>
    </div>
  )
}

export default ForgotPassword