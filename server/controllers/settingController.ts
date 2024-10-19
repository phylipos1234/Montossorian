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





  export async function createDefaultSettings() {
    try {
      const defaultSettings = new Setting({
        calendarYear: new Date().getFullYear(),
        semester: 'First',
        registrationStatus: 'Closed',
        registrationStartDate: new Date(),
        registrationEndDate: new Date(new Date().getTime() + 7 * 24 * 60 * 60 * 1000),
        resultAddStatus: 'Closed',
        resultAddStartDate: new Date(),
        resultAddEndDate: new Date(new Date().getTime() + 7 * 24 * 60 * 60 * 1000),
      });
  
      await defaultSettings.save();
      console.log('Default settings created successfully');
    } catch (error) {
      console.error('Error creating default settings:', error);
    }
  }
  
  
  