'use client'
import React from 'react'
import { Card, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ClipboardList, ChevronDown, Pencil, Move3DIcon, ChevronLeft, ChevronRight } from "lucide-react"
import { useState } from "react"

const RosterTable = ({ students, gradeSelected, section, toggleModal, togglePromotionModal, findCourseResult }) => {
  const [expandedStudent, setExpandedStudent] = useState(null)
  const [currentPage, setCurrentPage] = useState(1)
  const [itemsPerPage, setItemsPerPage] = useState(20) 

  // Calculate pagination
  const totalPages = Math.ceil(students.length / itemsPerPage)
  const indexOfLastItem = currentPage * itemsPerPage
  const indexOfFirstItem = indexOfLastItem - itemsPerPage
  const currentStudents = students.slice(indexOfFirstItem, indexOfLastItem)

  // Change page
  const paginate = (pageNumber) => setCurrentPage(pageNumber)
  const nextPage = () => currentPage < totalPages && setCurrentPage(currentPage + 1)
  const prevPage = () => currentPage > 1 && setCurrentPage(currentPage - 1)

  return (
    <Card className="border-0 shadow-sm">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ClipboardList className="h-5 w-5 text-blue-600" />
            <CardTitle className="text-xl font-semibold">
              Student Roster - Grade {gradeSelected?.grade} • Section {section}
            </CardTitle>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <span>Items per page:</span>
              <select 
                value={itemsPerPage}
                onChange={(e) => {
                  setItemsPerPage(Number(e.target.value))
                  setCurrentPage(1) // Reset to first page when changing items per page
                }}
                className="border rounded px-2 py-1 text-sm"
              >
                {[5, 10, 20, 30, 50].map(size => (
                  <option key={size} value={size}>{size}</option>
                ))}
              </select>
            </div>
            <div className="text-sm text-gray-600">
              Showing {indexOfFirstItem + 1}-{Math.min(indexOfLastItem, students.length)} of {students.length}
            </div>
          </div>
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
            {currentStudents.map((student, index) => (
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
                        Rank: {indexOfFirstItem + index + 1}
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

      {/* Pagination Controls */}
      <div className="flex items-center justify-between px-6 py-4 border-t">
        <Button 
          variant="outline" 
          size="sm" 
          onClick={prevPage}
          disabled={currentPage === 1}
        >
          <ChevronLeft className="h-4 w-4 mr-1" />
          Previous
        </Button>
        
        <div className="flex items-center gap-1">
          {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
            // Show pages around current page
            let pageNum
            if (totalPages <= 5) {
              pageNum = i + 1
            } else if (currentPage <= 3) {
              pageNum = i + 1
            } else if (currentPage >= totalPages - 2) {
              pageNum = totalPages - 4 + i
            } else {
              pageNum = currentPage - 2 + i
            }
            
            return (
              <Button
                key={pageNum}
                variant={currentPage === pageNum ? "default" : "outline"}
                size="sm"
                onClick={() => paginate(pageNum)}
              >
                {pageNum}
              </Button>
            )
          })}
          {totalPages > 5 && currentPage < totalPages - 2 && (
            <>
              <span className="px-2">...</span>
              <Button
                variant="outline"
                size="sm"
                onClick={() => paginate(totalPages)}
              >
                {totalPages}
              </Button>
            </>
          )}
        </div>
        
        <Button 
          variant="outline" 
          size="sm" 
          onClick={nextPage}
          disabled={currentPage === totalPages}
        >
          Next
          <ChevronRight className="h-4 w-4 ml-1" />
        </Button>
      </div>
    </Card>
  )
}

export default RosterTable