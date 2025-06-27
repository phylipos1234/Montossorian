'use client'
import React from 'react'
import { Card, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ClipboardList, ChevronDown, Pencil, Move3DIcon } from "lucide-react"
import { useState } from "react"



const RosterTable = ({ students, gradeSelected, toggleModal,togglePromotionModal, findCourseResult }) => {
  const [expandedStudent, setExpandedStudent] = useState(null)

  return (
    <Card className="border-0 shadow-sm">
      <CardHeader>
        <div className="flex items-center gap-2">
          <ClipboardList className="h-5 w-5 text-blue-600" />
          <CardTitle className="text-xl font-semibold">
            Student Roster - Grade {gradeSelected?.grade} • Section {gradeSelected?.section}
          </CardTitle>
        </div>
      </CardHeader>
      
     
      <div className="w-full overflow-x-auto scrollbar-thin scrollbar-thumb-gray-300">

      <table className="min-w-max w-full">

            <thead className="bg-gradient-to-r from-blue-50 to-blue-100">
              <tr>
                <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">Student</th>
                <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">Details</th>
                <th className="px-6 py-3 text-left text-sm font-medium text-gray-700 no-print">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {students.map((student, index) => (
                <React.Fragment key={student._id}>
                  <tr 
                    className="hover:bg-gray-50 cursor-pointer"
                    onClick={() => setExpandedStudent(
                      expandedStudent === student._id ? null : student._id
                    )}
                  >
                    <td className="px-2 ">
                      <div className="flex items-center gap-3">
                        <div className={`transform transition-transform ${
                          expandedStudent === student._id ? 'rotate-180' : ''
                        }`}>
                          <ChevronDown className="h-4 w-4 text-gray-500" />
                        </div>
                        <div>
                          <p className="font-medium text-nowrap">
                            {`${student.student.firstName} ${student.student.middleName} ${student.student.lastName}`}
                          </p>
                         
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-2">
                      <div className="flex gap-2 ">
                        <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">
                          Rank: {index + 1}
                        </span>
                        <span className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full">
                          Average: {student?.average?.averageScore || '-'}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-2 no-print">
                      <div className="flex gap-2">
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={(e) => {
                            e.stopPropagation()
                            toggleModal(student, 'firstSemester')
                          }}
                        >
                          <Pencil className="h-4 w-4 mr-2" />
                          1st Sem
                        </Button>
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={(e) => {
                            e.stopPropagation()
                            toggleModal(student, 'secondSemester')
                          }}
                        >
                          <Pencil className="h-4 w-4 mr-2" />
                          2nd Sem
                        </Button>
                        <Button 
                          variant="outline" 
                          size="sm"
                          disabled={(student.status !== 'Undetermined') || student.grade=='12'}
                          className='bg-blue-50 hover:bg-blue-100 text-blue-600'
                          onClick={(e) => {
                            e.stopPropagation()
                            togglePromotionModal(student)
                          }}
                        >
                          <Move3DIcon className="h-4 w-4 mr-2" />
                          Promotion
                        </Button>
                      </div>
                    </td>
                  </tr>

                  {expandedStudent === student._id && (
                    <tr className="bg-gray-50">
                      <td colSpan={3} className="p-1 px-3">
                        <div className="overflow-x-auto">
                          <table className="w-full bg-white rounded-lg border">
                            <thead className="bg-gray-100">
                              <tr>
                                <th className="py-2 px-4 text-left">Semester</th>
                                {gradeSelected?.courses.map((course) => (
                                  <th key={course._id} className="py-2 px-4 text-left">
                                    <div className="flex flex-col">
                                      <span>{course.name.slice(0, 3)}</span>
                                      <span className="text-xs text-gray-500">{course.name.length > 3 ? course.name : ''}</span>
                                    </div>
                                  </th>
                                ))}
                                <th className="py-2 px-4 text-left">Total</th>
                                <th className="py-2 px-4 text-left">Avg</th>
                                <th className="py-2 px-4 text-left">Conduct</th>
                              </tr>
                            </thead>
                            <tbody>
                              <tr>
                                <td className="py-2 px-4 font-medium">First</td>
                                {gradeSelected?.courses.map((course) => (
                                  <td key={course._id} className="py-2 px-4">
                                    {findCourseResult(course._id, student.assessments.firstAssessments)}
                                  </td>
                                ))}
                                <td className="py-2 px-4">{student.firstSemester.totalScore}</td>
                                <td className="py-2 px-4">{student.firstSemester.averageScore}</td>
                                <td className="py-2 px-4">{student.firstSemester.conduct}</td>
                              </tr>
                              <tr>
                                <td className="py-2 px-4 font-medium">Second</td>
                                {gradeSelected?.courses.map((course) => (
                                  <td key={course._id} className="py-2 px-4">
                                    {findCourseResult(course._id, student.assessments.secondAssessments)}
                                  </td>
                                ))}
                                <td className="py-2 px-4">{student.secondSemester.totalScore}</td>
                                <td className="py-2 px-4">{student.secondSemester.averageScore}</td>
                                <td className="py-2 px-4">{student.secondSemester.conduct}</td>
                              </tr>
                              <tr className="bg-blue-50">
                                <td className="py-2 px-4 font-medium">Average</td>
                                {gradeSelected?.courses.map((course) => (
                                  <td key={course._id} className="py-2 px-4">
                                    {findCourseResult(course._id, student.assessments.averageAssessments)}
                                  </td>
                                ))}
                                <td className="py-2 px-4">{student?.average?.totalScore}</td>
                                <td className="py-2 px-4 font-semibold text-blue-600">
                                  {student?.average?.averageScore}
                                </td>
                                <td className="py-2 px-4">-</td>
                              </tr>
                            </tbody>
                          </table>
                        </div>
                      </td>
                    </tr>
                  )}
                </React.Fragment>
              ))}
            </tbody>
          </table>
        </div>
     
    </Card>
  )
}

export default RosterTable