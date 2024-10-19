

import { Request, Response, NextFunction } from 'express'
import asyncError from '../utils/asyncError'
import AppError from '../utils/appError'

import receiveEmail from '../utils/emial'



export const receiveMailMiddleware = asyncError(
    async (req: Request, res: Response, next: NextFunction) => {
      const { email, message ,name} = req.body
  
        if (!email || !message) {
            return next(new AppError('Please provide email and message!', 400))
        }
  
        try {
            await receiveEmail({
              email: email,
              senderName: name,
              subject: 'Contact Us',
              message,
            })
      
            res.status(200).json({
              status: 'success',
              message: `Message sent to support team`,
            })
          } catch (err) {
            
            console.log(err)
      
            return next(
              new AppError(
                'There was an error sending the email. Try again later!',
                500,
              ),
            )
          }
        
    }
     
  )




