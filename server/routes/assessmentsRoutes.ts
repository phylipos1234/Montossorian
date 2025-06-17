import express from 'express'
import {
 
  protect,
 

} from '../middleware/authMiddleware'
import { addCategory, addConduct, editCategory, getAssessmentStructure, getYearRemarks, removeCategory, updateScore } from '../controllers/assessmentController'





const assessmentRoute = express.Router()



assessmentRoute.get('/remarks',protect,getYearRemarks)
assessmentRoute.get('/structure/:grade',protect,getAssessmentStructure)
assessmentRoute.post('/category',protect,addCategory)
assessmentRoute.post('/score',protect,updateScore)
assessmentRoute.post('/remark',protect,addConduct)
assessmentRoute.put('/category/:categoryId',protect,editCategory)
assessmentRoute.delete('/category/:grade/:categoryId',protect,removeCategory)



export default assessmentRoute