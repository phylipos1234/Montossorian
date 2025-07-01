import express from 'express'
import {
 
  protect,
  restrictTo,

} from '../middleware/authMiddleware'
// import multer from 'multer'
// const upload = multer({dest:'uploads'})

import { approveStudent, fetchStudentsAssessment, getAllStudents, getGradeStudents, getSectionStudents, getStudent, getStudentAnalysis, getStudentRank, getStudentReport, getStudentResults, getStudentsSemesterAssessment, modifyStudent, modifyStudentPaymentStatus, registerStudent } from '../controllers/studentController'
import { promoteStudent } from '../controllers/enrollmentController'
// import { uploadFile } from '../middleware/uploadFile'

const studentRoute = express.Router()


// studentRoute.post('/',upload.fields([{
//     name: 'profilePicture', maxCount: 1
// },
// {
//     name: 'transferCertificate', maxCount: 1
// },
// {
//     name: 'reportCard', maxCount: 1
// },
// {
//     name:'parentProfilePicture', maxCount: 1
// }
// ]),uploadFile, registerStudent)



studentRoute.post('/register',registerStudent)
studentRoute.get('/',protect,getAllStudents)
studentRoute.get('/analysis',protect,getStudentAnalysis)
studentRoute.get('/:studentId/rank',protect,getStudentRank)
studentRoute.get('/:enrollmentId/semsesterAssessment',protect,getStudentsSemesterAssessment)
studentRoute.get('/grade/section',protect,getGradeStudents)
studentRoute.get('/result/:id',protect,getStudentReport)
studentRoute.post('/roster',protect,getStudentResults)
studentRoute.get('/sections/assessment',protect,fetchStudentsAssessment)
studentRoute.get('/sections/result',protect,getSectionStudents)
studentRoute.put('/enrollment/:enrollmentId/promote',protect,promoteStudent)
studentRoute.get('/:id',protect,getStudent)
studentRoute.put('/:id/payment-status',protect,modifyStudentPaymentStatus)
studentRoute.put('/:id',protect,modifyStudent)

export default studentRoute