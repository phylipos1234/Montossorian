'use client'
import React  from 'react'
import { usePortal } from '@/context/PortalContext'
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import StudentSemesterReport from '@/components/grade_report/StudentSemesterReport';
import { Mail } from 'lucide-react'




function SemesterAssessment() {
  const {
              user,
            
            } = usePortal()
   
  

return (
  <div className="font-Poppins">
  {user.payment === 'not paid' ? (
    <Card className="w-full max-w-2xl mx-auto shadow-lg rounded-xl border-0 bg-gradient-to-br from-red-50 to-red-100">
      <div className="flex flex-col items-center justify-center p-8 text-center">
        <div className="mb-6 p-4 bg-white rounded-full shadow-inner">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-16 w-16 text-red-500"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={1.5}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
            />
          </svg>
        </div>
        
        <h2 className="text-3xl font-bold text-gray-800 mb-3">
          Access Restricted
        </h2>
        
        <p className="text-lg text-gray-600 mb-6 max-w-md">
          Your semester report is currently unavailable due to pending payment.
          Please contact the administration office to resolve this issue.
        </p>
        
        <Button className="bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white">
          <Mail className="mr-2 h-4 w-4" />
          Contact Administration
        </Button>
      </div>
    </Card>
  ) : (
    <StudentSemesterReport user={user} />
  )}
</div>
  );
}

export default SemesterAssessment


