import React, { useEffect, useRef, useState } from 'react'
import '@/components/dashboard/print.css'
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/card"
import { Printer, User, School, Calendar, Award, ClipboardList, AlertTriangle } from "lucide-react"

const HomeRoomRemarks = ({ remarks }) => {
    return (
      <Card className="border-0 shadow-sm">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-blue-600">
            <ClipboardList className="h-5 w-5" />
            Teacher's Remarks
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div>
            <h3 className="text-lg font-medium mb-2 flex items-center gap-2">
              <Award className="h-4 w-4 text-blue-500" />
              First Semester
            </h3>
            <div className="bg-gray-50 p-4 rounded-lg border border-gray-200 min-h-24">
              {remarks?.firstSemester || 'No remarks available'}
            </div>
          </div>
          
          <div>
            <h3 className="text-lg font-medium mb-2 flex items-center gap-2">
              <Award className="h-4 w-4 text-blue-500" />
              Second Semester
            </h3>
            <div className="bg-gray-50 p-4 rounded-lg border border-gray-200 min-h-24">
              {remarks?.secondSemester || 'No remarks available'}
            </div>
          </div>
          
          <div className="flex items-center gap-4 p-3 border-t border-gray-200">
            <h3 className="text-lg font-medium">Status:</h3>
            <span className="text-blue-600 font-medium">Undetermined</span>
          </div>
        </CardContent>
      </Card>
    )
  }

  export default HomeRoomRemarks;