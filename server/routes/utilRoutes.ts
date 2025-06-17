import express from 'express'
import { receiveMailMiddleware } from '../middleware/mailSender'



const utilRoute = express.Router()

utilRoute.post('/sendmail',receiveMailMiddleware)

export default utilRoute
