import React, { useEffect, useRef, useState } from 'react'
import '@/components/dashboard/print.css'




const AdditionalTableRows = ({ student, rank }) => {
    const rows = [
      {
        label: "Conduct",
        firstValue: student?.firstSemester?.conduct || '-',
        secondValue: student?.secondSemester?.conduct || '-',
        averageValue: '-'
      },
      {
        label: "Absent Days",
        firstValue: student?.firstSemester?.absentDays || '-',
        secondValue: student?.secondSemester?.absentDays || '-',
        averageValue: '-'
      },
      {
        label: "Total Score",
        firstValue: student?.firstSemester?.totalScore || '-',
        secondValue: student?.secondSemester?.totalScore || '-',
        averageValue: student?.average?.totalScore || '-'
      },
      {
        label: "Average",
        firstValue: student?.firstSemester?.averageScore || '-',
        secondValue: student?.secondSemester?.averageScore || '-',
        averageValue: student?.average?.averageScore || '-'
      },
      {
        label: "Rank",
        firstValue: rank?.firstSemesterRank || '-',
        secondValue: rank?.secondSemesterRank || '-',
        averageValue: rank?.averageRank || '-'
      }
    ]
  
    return (
      <>
        {rows.map((row, index) => (
          <tr key={index} className="bg-gray-50">
            <td className="px-6 py-3 whitespace-nowrap text-sm font-medium text-gray-900">
              {row.label}
            </td>
            <td className="px-6 py-3 whitespace-nowrap text-sm text-center text-gray-500">
              {row.firstValue}
            </td>
            <td className="px-6 py-3 whitespace-nowrap text-sm text-center text-gray-500">
              {row.secondValue}
            </td>
            <td className="px-6 py-3 whitespace-nowrap text-sm text-center text-gray-500">
              {row.averageValue}
            </td>
          </tr>
        ))}
      </>
    )
  }

  export default AdditionalTableRows;