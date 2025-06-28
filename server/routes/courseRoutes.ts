import express from 'express'
import {
 
  protect,
  

} from '../middleware/authMiddleware'

import { addCourse, addCourseResult, addGrade, assignHomeroom, deleteCourse, getAllCourseResultsForUser, getAllCourses, getAllGrades, getCoursesByGrade, getGradeById, getSingleGrade } from '../controllers/courseController'

const courseRoute = express.Router()

// courseRoute.post('/my-courses', signup)

courseRoute.get('/', protect, getAllCourses)
courseRoute.delete('/:courseId', protect, deleteCourse)
courseRoute.get('/grade/:grade', protect, getCoursesByGrade)
courseRoute.get('/my-courses', protect, getAllCourseResultsForUser)
courseRoute.post('/add-grade', addGrade)
courseRoute.get('/grades',protect, getAllGrades)
courseRoute.get('/grades/grade/:id',protect, getGradeById)
courseRoute.get('/grades/:grade',protect, getSingleGrade)
courseRoute.post('/add-course', addCourse)
courseRoute.post('/assign-homeroom', assignHomeroom)
courseRoute.post('/assign-teacher', assignHomeroom)
courseRoute.post('/add-course-result', addCourseResult)
// courseRoute.get('/course-results', getAllCourseResultsForUser)

export default courseRoute
