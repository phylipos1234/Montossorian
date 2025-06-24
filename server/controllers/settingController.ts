import Setting from '../models/settingModel'
import asyncError from '../utils/asyncError'
import { Request, Response } from 'express'



export const getSettings = asyncError(
    async (req: Request, res: Response): Promise<void> => {
      const settings = await Setting.find()
        
      res.status(200).json({
        status: 'success',
        
        data: settings,
      })
    },
  )

  export const updateSettings = asyncError(
    async (req: Request, res: Response): Promise<void> => {
      const settingsData= req.body
      const id = req.params.id
      const settings = await Setting.findByIdAndUpdate(id, settingsData, {
        new: true,
        runValidators: true,
      }
      )
        
      res.status(200).json({
        status: 'success',
        
        data: settings,
      })
    },
  )


  
  
  