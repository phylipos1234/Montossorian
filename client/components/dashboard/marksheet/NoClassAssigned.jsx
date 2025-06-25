import React from 'react'
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { LifeBuoy, RefreshCw } from 'lucide-react';

const NoClassAssigned = () => {
  return (
    <Card className="w-full max-w-2xl mx-auto shadow-lg rounded-xl border-0 bg-gradient-to-br from-blue-50 to-blue-100">
          <div className="flex flex-col items-center justify-center p-8 text-center">
            <div className="mb-6 p-4 bg-white rounded-full shadow-inner">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-16 w-16 text-blue-400"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.5}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
            
            <h2 className="text-3xl font-bold text-gray-800 mb-3 bg-clip-text bg-gradient-to-r from-blue-500 to-blue-600">
              No Classes Assigned
            </h2>
            
            <p className="text-lg text-gray-600 mb-6 max-w-md">
              You don't have any classes assigned yet. Our administrators are working on it.
              Please check back later or contact support if you believe this is an error.
            </p>
            
            <div className="flex gap-4">
              <Button variant="outline" className="border-blue-300 text-blue-600 hover:bg-blue-50">
                <RefreshCw className="mr-2 h-4 w-4" />
                Refresh
              </Button>
              
              <Button className="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700">
                <LifeBuoy className="mr-2 h-4 w-4" />
                Contact Support
              </Button>
            </div>
          </div>
        </Card>
  )
}

export default NoClassAssigned