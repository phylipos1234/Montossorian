import express, { Request, Response, NextFunction } from 'express'
import cors from 'cors'
import * as path from 'path'
import cookieParser from 'cookie-parser'
import dotenv from 'dotenv'
import morgan from 'morgan'
import schedule from 'node-schedule'


import errorHandler from './middleware/errorMiddleware'
import userRoute from './routes/userRoutes'

import AppError from './utils/appError'
import courseRoute from './routes/courseRoutes'
import utilRoute from './routes/utilRoutes'
import studentRoute from './routes/studentRoutes'
import settingRoute from './routes/settingRouts'
import { updateCalendarYear } from './models/settingModel'
import assessmentRoute from './routes/assessmentsRoutes'



dotenv.config()

const app = express()
app.use(cookieParser())
app.use(morgan("tiny"));


app.use(
  cors({
    origin:process.env.CLIENT_URL,
    credentials: true,
  })
)

app.use(express.json())
app.use(express.static(path.join(__dirname, 'public')))
app.get('/', (req: Request, res: Response) => {
  res.send('API is running....')
})
app.use('/api/users', userRoute)
app.use('/api/students', studentRoute)
app.use('/api/courses', courseRoute)
app.use('/api/utils',utilRoute)
app.use('/api/settings',settingRoute)
app.use('/api/assessments', assessmentRoute)

schedule.scheduleJob('0 0 0 * *', () => {
  updateCalendarYear();
});

app.all('*', (req, res, next) => {
  next(new AppError(`Can't find ${req.originalUrl} on this server!`, 404))
})

app.use(errorHandler)

export default app
