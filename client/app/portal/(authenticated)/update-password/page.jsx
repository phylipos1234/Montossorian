"use client"

import React, { useState } from 'react'
import { useSearchParams, useRouter } from 'next/navigation'
import axios from 'axios'
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { toast, ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card"
import { Loader2, Lock, ShieldCheck, ArrowLeft } from "lucide-react"

function ResetPassword() {
  const searchParams = useSearchParams()
  const email = searchParams.get("email")
  const router = useRouter()

  const [password, setPassword] = useState("")
  const [currentPassword, setCurrentPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [loading, setLoading] = useState(false)
  const [passwordStrength, setPasswordStrength] = useState(0)

  const handlePasswordChange = (e) => {
    const value = e.target.value
    setPassword(value)
    // Simple password strength calculation
    let strength = 0
    if (value.length >= 8) strength += 1
    if (value.match(/[A-Z]/)) strength += 1
    if (value.match(/[0-9]/)) strength += 1
    if (value.match(/[^A-Za-z0-9]/)) strength += 1
    setPasswordStrength(strength)
  }

  const handleChangePassword = async (e) => {
    e.preventDefault()
    const url = `${process.env.NEXT_PUBLIC_API_URL}/users/updatemypassword`
    
    if (password !== confirmPassword) {
      toast.error("Passwords don't match")
      return
    }
    
    setLoading(true)
    try {
      await axios.patch(url, {
        password: password,
        currentPassword: currentPassword
      }, {
        withCredentials: true
      })
      router.push(`/portal`)
    } catch (err) {
      toast.error(err.response?.data?.message || "Password reset failed. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 to-gray-100 p-4 ">
      <ToastContainer />
      
      <Card className="w-full max-w-2xl shadow-xl rounded-xl overflow-hidden border-0 mt-14">
        <CardHeader className="bg-gradient-to-r from-warm-green to-sage p-6 relative">
          <button 
            onClick={() => router.back()} 
            className="absolute left-6 top-6 text-white hover:text-white/80 transition-colors"
            aria-label="Go back"
          >
            <ArrowLeft className="h-5 w-5" />
          </button>
          <div className="flex items-center space-x-3 justify-center">
            <ShieldCheck className="h-6 w-6 text-white" />
            <div>
              <CardTitle className="text-white text-2xl font-bold">Set New Password</CardTitle>
              <CardDescription className="text-white/90">
                {email ? `For ${email}` : 'Create a secure password'}
              </CardDescription>
            </div>
          </div>
        </CardHeader>
        
        <CardContent className="p-6">
          <form onSubmit={handleChangePassword} className="space-y-6">
            <div className="space-y-4">
              <div className="space-y-2">
                <label htmlFor="currentPassword" className="text-sm font-medium text-gray-700 flex items-center">
                  <Lock className="h-4 w-4 mr-2" />
                  Current Password
                </label>
                <Input
                  id="currentPassword"
                  type="password"
                  required
                  minLength={8}
                  placeholder="Enter your current password"
                  className="w-full p-3 rounded-lg border-gray-300 focus:ring-2 focus:ring-sage focus:border-transparent"
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="password" className="text-sm font-medium text-gray-700 flex items-center">
                  <Lock className="h-4 w-4 mr-2" />
                  New Password
                </label>
                <Input
                  id="password"
                  type="password"
                  required
                  minLength={8}
                  placeholder="Enter your new password"
                  className="w-full p-3 rounded-lg border-gray-300 focus:ring-2 focus:ring-sage focus:border-transparent"
                  value={password}
                  onChange={handlePasswordChange}
                />
                <div className="flex items-center space-x-2">
                  <div className="flex-1 h-1.5 bg-gray-200 rounded-full overflow-hidden">
                    <div 
                      className={`h-full transition-all duration-300 ${
                        passwordStrength === 0 ? 'bg-gray-300 w-0' :
                        passwordStrength === 1 ? 'bg-red-400 w-1/4' :
                        passwordStrength === 2 ? 'bg-yellow-400 w-1/2' :
                        passwordStrength === 3 ? 'bg-blue-400 w-3/4' :
                        'bg-green-500 w-full'
                      }`}
                    />
                  </div>
                  <span className="text-xs text-gray-500">
                    {passwordStrength === 0 ? 'Very weak' :
                     passwordStrength === 1 ? 'Weak' :
                     passwordStrength === 2 ? 'Moderate' :
                     passwordStrength === 3 ? 'Strong' : 'Very strong'}
                  </span>
                </div>
              </div>
              
              <div className="space-y-2">
                <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700 flex items-center">
                  <Lock className="h-4 w-4 mr-2" />
                  Confirm Password
                </label>
                <Input
                  id="confirmPassword"
                  type="password"
                  required
                  placeholder="Confirm your new password"
                  className="w-full p-3 rounded-lg border-gray-300 focus:ring-2 focus:ring-sage focus:border-transparent"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                />
              </div>
              
              <div className="bg-blue-50 p-3 rounded-lg border border-blue-100">
                <h4 className="text-sm font-medium text-blue-800 mb-1">Password Requirements</h4>
                <ul className="text-xs text-blue-600 space-y-1">
                  <li className={`flex items-center ${password.length >= 8 ? 'text-green-600' : ''}`}>
                    {password.length >= 8 ? '✓' : '•'} Minimum 8 characters
                  </li>
                  <li className={`flex items-center ${password.match(/[A-Z]/) ? 'text-green-600' : ''}`}>
                    {password.match(/[A-Z]/) ? '✓' : '•'} At least one uppercase letter
                  </li>
                  <li className={`flex items-center ${password.match(/[0-9]/) ? 'text-green-600' : ''}`}>
                    {password.match(/[0-9]/) ? '✓' : '•'} At least one number
                  </li>
                </ul>
              </div>
            </div>
            
            <Button
              type="submit"
              className="w-full py-3 rounded-lg bg-gradient-to-r from-warm-green to-sage text-white font-semibold hover:from-warm-green/90 hover:to-sage/90 transition-all duration-300 shadow-md hover:shadow-lg"
              disabled={loading || password !== confirmPassword || passwordStrength < 3 || !currentPassword}
            >
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Updating...
                </>
              ) : (
                "Update Password"
              )}
            </Button>
          </form>
        </CardContent>
        
        <CardFooter className="bg-gray-50 p-4 border-t flex justify-center">
          <p className="text-sm text-gray-600">
            Back to profile?{" "}
            <button 
              onClick={() => router.push('/portal')} 
              className="text-sage font-medium hover:underline"
            >
              Profile
            </button>
          </p>
        </CardFooter>
      </Card>
    </div>
  )
}

export default ResetPassword