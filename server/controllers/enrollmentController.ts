// eslint-disable-next-line @typescript-eslint/ban-ts-comment
//@ts-nocheck

import e, { Request, Response } from 'express'
import asyncError from '../utils/asyncError'

import crypto from 'crypto'
import Student from '../models/studentModel';
import { sendEmail } from '../utils/emial';
import { Grade, Enrollment } from '../models/courseModel';
import AppError from '../utils/appError';
import Setting from '../models/settingModel';
import { accessSettings } from '../utils/settings';



function getNextGrade(currentGrade: string): string | null {
    const grades = ['kg-1','kg-2','kg-3', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'];
    const index = grades.indexOf(currentGrade);
  
    if (index === -1 || index === grades.length - 1) {
      // Grade not found or last grade (no next grade)
      return null;
    }
  
    return grades[index + 1];
  }


  async function createNewEnrollment(grade:string,year:number,oldEnrollment:Enrollment)  {

    const newEnrollment = await Enrollment.create({
        student: oldEnrollment.student,
        grade: grade,
        year: year,
        section: oldEnrollment.section,
        
    });
  
    return newEnrollment;


  }



export const promoteStudent= asyncError(
    async (req: Request, res: Response): Promise<void> => {
     
        const enrollmentId=req.params.enrollmentId
        
        const {promotionType} = req.body; 
        const {currentYear} = await accessSettings();

        const settings = await Setting.findOne();
        
      

        
        const semester = settings.semester;
        const year = settings.calendarYear;
        try {
          
            const enrollment = await Enrollment.findById( enrollmentId);
            if (!enrollment) {
                throw new AppError('Enrollment not found', 404);
            }
            if (enrollment.status !== 'Undetermined') {
                throw new AppError('Enrollment is not active', 400);
            }
            const grade = enrollment.grade;
            const currentYear = enrollment.year;
            const nextGrade = getNextGrade(grade);
            if (!nextGrade) {
                throw new AppError('No next grade available for promotion', 400);
            }

            if(promotionType === 'Promoted') {
            await  createNewEnrollment(nextGrade,currentYear+1,enrollment);
            }else{
            await createNewEnrollment(grade,currentYear+1,enrollment);
            }
            enrollment.status = promotionType;
            
            await enrollment.save();
             
             
             
              res.json({ message: 'Student enrollment updated successfully', enrollment });
              return;
           
          
        } catch (error) {
          res.status(500).json({ message: 'Error updating enrollment', error });
          console.log("the error is",error);
        }
  }
  )













