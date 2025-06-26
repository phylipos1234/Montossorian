'use client'
import React, { useState, useEffect, useMemo, useCallback } from 'react'
import axios from 'axios';
import {
  createColumnHelper,
  flexRender,
  getCoreRowModel,
  useReactTable,
} from '@tanstack/react-table'
import LoadingScreen from '@/components/LoadingScreen';
import { FormControl, InputLabel, MenuItem, Select, Button, Chip, Alert } from '@mui/material';
import SearchItems from '@/components/dashboard/SearchItem';
import { usePortal } from '@/context/PortalContext'
import NoClassAssigned from '@/components/dashboard/marksheet/NoClassAssigned';
import { Edit, Save, Close } from '@mui/icons-material';
import { Users } from 'lucide-react';
import { CardTitle } from '@/components/ui/card';

const columnHelper = createColumnHelper()

function MarkSheet() {
  const { user, settings } = usePortal()
  console.log('the settings are ',settings)
  const classes = user.classes
  const [grade, setGrade] = useState(10);
  const [loading, setLoading] = useState(false);
  const [showerror, setShowerror] = useState(false);
  const [subjects, setSubjects] = useState([]);
  const [subject, setSubject] = useState(null);
  const [gradeSelected, setGradeSelected] = useState(classes[0] ? classes[0].grade : null);
  const [sectionSelected, setSectionSelected] = useState(classes[0] ? classes[0].section : null);
  const [gradeOptions, setGradeOptions] = useState([...new Set(classes.map(item => item.grade))])
  const [sectionOptions, setSectionOptions] = useState([])
  const [assessmentCategories, setAssessmentCategories] = useState([])
  const [isEditing, setIsEditing] = useState(JSON.parse(sessionStorage.getItem('isEditing')) || false);
  const [updatingData, setUpdatingData] = useState(JSON.parse(sessionStorage.getItem('updatingData')) || []);
  const [students, setStudents] = useState([])

  const handleInputChange = useCallback(async (studentId, name, value) => {
    const newValue = value ? value : '';
    
    const filterUpdatingData = updatingData.filter(item => item.studentId !== studentId || item.name !== name);
    const newData = newValue ? [...filterUpdatingData, { studentId, name, value: newValue }] : filterUpdatingData;
    setUpdatingData(newData)

    if (newData.length > 1) {
      const firstData = newData.shift()
      postScores(firstData.studentId, firstData.name, firstData.value)
    }
    setUpdatingData(newData)
    sessionStorage.setItem('updatingData', JSON.stringify(newData));
    
    const updatedData = students.map(student => {
      if (student._id === studentId) {
        const hasSemesterAssessment = student.semesterAssessment ? true : false
        if (!hasSemesterAssessment) {
          const updatedCategories = [
            { name, score: newValue },
          ];
          return { ...student, semesterAssessment: { categoryScores: updatedCategories } };
        }

        const existingCategory = student.semesterAssessment.categoryScores.find(
          category => category.name === name
        );
        
        if (!existingCategory) {
          const updatedCategories = [
            ...student.semesterAssessment.categoryScores,
            { name, score: newValue },
          ];
          return { ...student, semesterAssessment: { categoryScores: updatedCategories } };
        } else {
          const updatedCategories = student.semesterAssessment.categoryScores.map(category => {
            if (category.name === name) {
              return { ...category, score: newValue };
            }
            return category;
          });
          return { ...student, semesterAssessment: { categoryScores: updatedCategories } };
        }
      }
      return student;
    });
    
    setStudents(updatedData);
    sessionStorage.setItem('students', JSON.stringify(updatedData));
  }, [students]);

  const postScores = async (studentId, name, score) => {
    if (!score) return;
    
    try {
      await axios.post(`${process.env.NEXT_PUBLIC_API_URL}/assessments/score`, {
        enrollId: studentId,
        name,
        score,
        grade: gradeSelected,
        section: sectionSelected,
        course: subject._id,
      }, {
        withCredentials: true
      })
    } catch (error) {
      const updatingDataCopy = [...updatingData]
      updatingDataCopy.unshift({ studentId, name, value: score })
      setUpdatingData(updatingDataCopy)
      sessionStorage.setItem('updatingData', JSON.stringify(updatingDataCopy));
    }
  }

  const getStudents = async () => {
    let sub = subject ? subject : null
    if (sub && sub._id) {
      sub = sub._id
    }
    
    axios.get(`${process.env.NEXT_PUBLIC_API_URL}/students/sections/assessment`, {
      params: {
        grade: gradeSelected,
        section: sectionSelected,
        course: sub
      },
      withCredentials: true
    })
    .then((response) => {
      setStudents(response.data.data);
      setLoading(false);
    })
    .catch((error) => {
      console.error('Error:', error);
      setShowerror(true);
      setLoading(false);
    });
  }

  useEffect(() => {
    if (updatingData.length === 0 && !isEditing) {
      sessionStorage.removeItem('students');
    }
  }, [updatingData, isEditing]);

  useEffect(() => {
    return () => {
      const data = JSON.parse(sessionStorage.getItem("updatingData"));
      if (data && data.length === 1) {
        const copyOfUpdatingData = [...updatingData]
        const firstData = copyOfUpdatingData.shift()
        if (firstData) {
          postScores(firstData.studentId, firstData.name, firstData.value)
        }
        setUpdatingData(copyOfUpdatingData)
        sessionStorage.setItem('updatingData', JSON.stringify(copyOfUpdatingData));
      }
    };
  }, []);

  useEffect(() => {
    const subs = classes.filter(item => item.grade === gradeSelected && item.section === sectionSelected).map(item => item.subject)
    const secs = classes.filter(item => item.grade === gradeSelected).map(item => item.section)
    const uniqueSecs = [...new Set(secs)]
    setSectionOptions(uniqueSecs)
    setSubjects(subs)
    setSubject(subs[0])
  }, [gradeSelected, sectionSelected])

  const getAssessmentStructure = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/assessments/structure/${gradeSelected}`, {
        withCredentials: true
      })
      const data = response.data
      const finalExam = data.categories.find(cat => cat.name === "Final Exam")
      const otherCategories = data.categories.filter(cat => cat.name !== "Final Exam")
      const otherPercentage = otherCategories.reduce((acc, cat) => acc + cat.percentage, 0)
      const otherCategory = {
        name: "Other",
        percentage: otherPercentage
      }
      const totalCategory = {
        name: "Total",
        percentage: 100
      }
      setAssessmentCategories([...otherCategories, otherCategory, finalExam, totalCategory]);
      setLoading(false);
    } catch (error) {
      setLoading(false);
      setShowerror(true);
    }
  }

  useEffect(() => {
    if (classes.length > 0) {
      const grade = classes[0].grade
      const sec = classes[0].section
      setGradeSelected(grade)
      setSectionSelected(sec)
    }
  }, [classes])

  useEffect(() => {
    const savedStudents = JSON.parse(sessionStorage.getItem('students'));
    if (savedStudents) {
      setStudents(savedStudents);
    } else if (subject) {
      getStudents()
    }
    getAssessmentStructure()
  }, [gradeSelected, sectionSelected, subject]);

  useEffect(() => {
    sessionStorage.setItem('isEditing', JSON.stringify(isEditing));
  }, [isEditing]);

  const studentsColumn = useMemo(() => [
    columnHelper.display({
      id: 'S/No',
      header: () => 'S/No',
      cell: info => info.row.index + 1,
    }),
    columnHelper.accessor(row => `${row.firstName} ${row.middleName} ${row.lastName}`, {
      id: 'name',
      header: () => 'Student Name',
      cell: info => info.getValue(),
    }),
    columnHelper.accessor('gender', {
      header: () => 'Sex',
      cell: info => info.getValue().slice(0, 1),
    }),
    columnHelper.accessor('age', {
      header: () => 'Age',
      cell: info => info.getValue(),
    }),
    ...assessmentCategories.map(category => ({
      id: category.name,
      header: () => <div className="flex flex-col">
        <span className="font-medium">{category.name === 'Other' ? null : category.name}</span>
        <span className="text-xs text-gray-500">{category.percentage}%</span>
      </div>,
      cell: ({ row }) => {
        const categoryData = row.original.semesterAssessment ? 
          row.original.semesterAssessment.categoryScores.find(cat => cat.name === category.name) : null
        const notEditable = category.name === 'Total' || category.name === 'Other'
        
        // Check if result adding is closed
        const isResultClosed = !settings?.resultAddStatus;
        
        return (
          (!isEditing || notEditable || isResultClosed) ? 
            <span>{row.original.semesterAssessment && categoryData ? categoryData.score : ''}</span> :
            <input
              type="number"
              value={row.original.semesterAssessment && categoryData ? categoryData.score : ''}
              onChange={(e) => handleInputChange(row.original._id, category.name, e.target.value)}
              className="w-16 border border-gray-300 rounded p-1 text-center focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              min="0"
              max="100"
            />
        );
      },
    })),
  ], [assessmentCategories, students, isEditing, settings?.resultAddStatus]);

  const table = useReactTable({
    data: students || [],
    columns: studentsColumn,
    getCoreRowModel: getCoreRowModel(),
  })

  const toggleEdit = useCallback(async () => {
    if (isEditing) {
      const data = JSON.parse(sessionStorage.getItem("updatingData"));
      if (data && data.length === 1) {
        setLoading(true)
        const copyOfUpdatingData = [...updatingData]
        const firstData = copyOfUpdatingData.shift()
        await postScores(firstData.studentId, firstData.name, firstData.value)
        setUpdatingData(copyOfUpdatingData)
        sessionStorage.setItem('updatingData', JSON.stringify(copyOfUpdatingData));
        setLoading(false)
      } else if (data && data.length > 1) {
        setLoading(true)
        const copyOfUpdatingData = [...updatingData]
        copyOfUpdatingData.map(item => {
          postScores(item.studentId, item.name, item.value)
        })
        setUpdatingData([])
        sessionStorage.setItem('updatingData', JSON.stringify([]));
        setLoading(false)
      }
      await getStudents()
    }
    setIsEditing(!isEditing)
  }, [isEditing, updatingData])

  if (classes.length === 0) {
    return <NoClassAssigned />
  }

  if (loading) {
    return <LoadingScreen />
  }

  if (showerror) {
    return null
  }

  return (
    <div className="p-4 md:p-6">
      <div className="w-full">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
          

          <div className="flex flex-col space-y-2">
          <div className="flex items-center gap-2">
            <Users className="h-6 w-6 text-blue-600" />
            <CardTitle className="text-2xl md:text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-blue-800">
            Mark Sheet Management
            </CardTitle>
          </div>
          <p className="text-sm text-gray-500">
            Manage and view student academic marks
          </p>
        </div>
          
          <div className="flex items-center gap-4">
            {(settings?.resultAddStatus=='Open') && (
              <Chip 
                label="Result Adding Open" 
                color="success" 
                size="small"
                variant="outlined"
              />
            )}
            {(settings?.resultAddStatus=='Closed') && (
              <Chip 
                label="Result Adding Closed" 
                color="error" 
                size="small"
                variant="outlined"
              />
            )}
            
            <Button
              variant="contained"
              color={isEditing ? "success" : "primary"}
              startIcon={isEditing ? <Save /> : <Edit />}
              onClick={toggleEdit}
              disabled={(settings?.resultAddStatus=='Closed') && !isEditing}
            >
              {isEditing ? "Save Changes" : "Edit Marks"}
            </Button>
          </div>
        </div>

        {(settings?.resultAddStatus=='Closed') && (
          <Alert severity="info" className="mb-6">
            Result submit is currently closed. You can view marks but cannot edit them.
            {settings?.resultAddStartDate && settings?.resultAddEndDate && (
              <span className="ml-2">
                Next submitting period: {new Date(settings.resultAddStartDate).toLocaleDateString()} - {new Date(settings.resultAddEndDate).toLocaleDateString()}
              </span>
            )}
          </Alert>
        )}
        {(settings?.resultAddStatus=='Open') && (
       <div className='my-3' >
          <Alert severity="info" className="mb-6">
           Result Submit is open from:
            {settings?.resultAddStartDate && settings?.resultAddEndDate && (
              <><span className="ml-2">
                {new Date(settings.resultAddStartDate).toLocaleDateString()}  
              </span>
              to
              <span className="ml-2">
                   {new Date(settings.resultAddEndDate).toLocaleDateString()}
                </span>
                </>
              
            )}
          </Alert>
       </div>
        )}

        <div className="bg-white rounded-lg shadow-md p-4 mb-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <FormControl fullWidth size="small">
              <InputLabel>Grade</InputLabel>
              <Select
                value={gradeSelected}
                onChange={(e) => setGradeSelected(e.target.value)}
                label="Grade"
              >
                {gradeOptions.map((grade) => (
                  <MenuItem key={grade} value={grade}>{grade}</MenuItem>
                ))}
              </Select>
            </FormControl>

            <FormControl fullWidth size="small">
              <InputLabel>Section</InputLabel>
              <Select
                value={sectionSelected}
                onChange={(e) => setSectionSelected(e.target.value)}
                label="Section"
              >
                {sectionOptions.map((section) => (
                  <MenuItem key={section} value={section}>{section}</MenuItem>
                ))}
              </Select>
            </FormControl>

            <FormControl fullWidth size="small">
              <InputLabel>Subject</InputLabel>
              <Select
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                label="Subject"
              >
                {subjects.map((subject) => (
                  <MenuItem key={subject._id} value={subject}>{subject.name}</MenuItem>
                ))}
              </Select>
            </FormControl>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                {table.getHeaderGroups().map(headerGroup => (
                  <tr key={headerGroup.id}>
                    {headerGroup.headers.map(header => (
                      <th
                        key={header.id}
                        className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                      >
                        {header.isPlaceholder
                          ? null
                          : flexRender(
                            header.column.columnDef.header,
                            header.getContext()
                          )}
                      </th>
                    ))}
                  </tr>
                ))}
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {table.getRowModel().rows.map(row => (
                  <tr key={row.id} className="hover:bg-gray-50">
                    {row.getVisibleCells().map(cell => (
                      <td
                        key={cell.id}
                        className="px-6 py-4 whitespace-nowrap text-sm text-gray-900"
                      >
                        {flexRender(cell.column.columnDef.cell, cell.getContext())}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

export default MarkSheet;