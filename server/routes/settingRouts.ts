import express from 'express'
import {
 
  protect,
 

} from '../middleware/authMiddleware'
import { getSettings, updateSettings } from '../controllers/settingController'





const settingRoute = express.Router()



settingRoute.get('/',protect,getSettings)
settingRoute.put('/:id',protect,updateSettings)


export default settingRoute