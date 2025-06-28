'use client'
import React from 'react'

import '@/components/dashboard/print.css'
import { usePortal } from '@/context/PortalContext'
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import {  AlertTriangle } from "lucide-react"

import StudentGradeReport from '@/components/grade_report/StudentGradeReport';





const GradeReport = () => {
 const {
               user,
               settings
             
             } = usePortal()



return (
  <div className="font-Poppins">
      {user.payment === 'not paid' ? (
        <Card className="w-full max-w-2xl mx-auto shadow-lg rounded-xl border-0 bg-gradient-to-br from-red-50 to-red-100">
          <div className="flex flex-col items-center justify-center p-8 text-center">
            <div className="mb-6 p-4 bg-white rounded-full shadow-inner">
              <AlertTriangle className="h-16 w-16 text-red-500" />
            </div>
            
            <h2 className="text-3xl font-bold text-gray-800 mb-3">
              Access Restricted
            </h2>
            
            <p className="text-lg text-gray-600 mb-6 max-w-md">
              Your grade report is currently unavailable due to pending payment.
              Please contact the administration office to resolve this issue.
            </p>
            
            <Button className="bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white">
              Contact Administration
            </Button>
          </div>
        </Card>
      ) : (
        <StudentGradeReport user={user} />
      )}
    </div>
);
}

export default GradeReport