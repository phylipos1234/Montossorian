import React, { useEffect, useRef, useState } from 'react'
import '@/components/dashboard/print.css'
import AdditionalTableRows from '@/components/grade_report/AdditionalTableRows'



const ResultTable = ({findCourseResult, courses, student, rank }) => {
    return (
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gradient-to-r from-blue-50 to-blue-100">
            <tr>
              <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">Subject</th>
              <th className="px-6 py-3 text-center text-sm font-medium text-gray-700">First Semester</th>
              <th className="px-6 py-3 text-center text-sm font-medium text-gray-700">Second Semester</th>
              <th className="px-6 py-3 text-center text-sm font-medium text-gray-700">Average</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {courses.map((course) => (
              <tr key={course._id} className="hover:bg-gray-50">
                <td className="px-6 py-3 whitespace-nowrap text-sm font-medium text-gray-900">
                  {course.name}
                </td>
                <td className="px-6 py-3 whitespace-nowrap text-sm text-center text-gray-500">
                  {findCourseResult(course._id, student?.assessments?.firstAssessments) || '-'}
                </td>
                <td className="px-6 py-3 whitespace-nowrap text-sm text-center text-gray-500">
                  {findCourseResult(course._id, student?.assessments?.secondAssessments) || '-'}
                </td>
                <td className="px-6 py-3 whitespace-nowrap text-sm text-center text-gray-500">
                  {findCourseResult(course._id, student?.assessments?.averageAssessments) || '-'}
                </td>
              </tr>
            ))}
  
            {/* Additional rows */}
            <AdditionalTableRows student={student} rank={rank} />
          </tbody>
        </table>
      </div>
    )
  }

  export default ResultTable;