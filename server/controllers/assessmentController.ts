 // @ts-nocheck


import  { Request, Response } from 'express';
import asyncError from '../utils/asyncError';
import { Assessment } from '../models/assessmentModel';
import Setting from '../models/settingModel';
import Student from '../models/studentModel';
import { Course, Enrollment, Grade } from '../models/courseModel';
import { accessSettings } from '../utils/settings';




export const getAssessmentStructure= asyncError(
    async (req: Request, res: Response): Promise<void> => {
      const { grade } = req.params;
      const {currentYear} = await accessSettings();
      
      try {
        const structure = await  Grade.findOne({ grade,year:currentYear  });
        

        res.json( structure );
        } catch (error) {
            res.status(500).json({ message: 'Error fetching assessment structure', error });
            }
        }
    )


export const addCategory= asyncError(
    async (req: Request, res: Response): Promise<void> => {
      const {currentYear} = await accessSettings();
       
        const { name, percentage,grade } = req.body; 

       
      
        try {
          const addingGrade = await Grade.findOne({ grade,year:currentYear  });
          if (!addingGrade) {
             res.status(404).json({ message: 'Grade does not found' });
          }
      
        
          addingGrade.categories.push({ name, percentage,isFinal:false });
          await addingGrade.save();
      
          res.json({ message: 'Category added successfully', addingGrade });
        } catch (error) {
          res.status(500).json({ message: 'Error adding category', error });
        }
  }
  )


  export const removeCategory= asyncError(
    async (req: Request, res: Response): Promise<void> => {
     
       
        const { grade, categoryId } = req.params;
        const {currentYear} = await accessSettings();
       

        try {
          const addingGrade = await Grade.findOne({ grade,year:currentYear });
          if (!addingGrade) {
            res.status(404).json({ message: 'Grade does not found' });
         }
      
          // Remove the category by name
          addingGrade.categories = addingGrade.categories.filter(cat => cat._id != categoryId);
          await addingGrade.save();
      
          res.json({ message: 'Category removed successfully', addingGrade });
        } catch (error) {
          res.status(500).json({ message: 'Error removing category', error });
        }
  }
  )


  export const editCategory = asyncError(
    async (req: Request, res: Response): Promise<void> => {
      const { categoryId } = req.params;
      const { newName, grade,newPercentage } = req.body;
      const {currentYear} = await accessSettings();
  
      try {
        const addingGrade = await Grade.findOne({ grade,year:currentYear });
        if (!addingGrade) {
          res.status(404).json({ message: 'Assessment structure not found' });
          return;
        }
  
        // Find the category by ID
        const category = addingGrade.categories.find(cat => cat._id == categoryId);
        if (!category) {
          res.status(404).json({ message: 'Category not found' });
          return;
        }

       
  
        // Update the category name or percentage
        if (newName) category.name = newName;
        if (newPercentage) category.percentage = newPercentage;
        
       
        await addingGrade.save();
  
        res.json({ message: 'Category updated successfully', addingGrade });
      } catch (error) {
        res.status(500).json({ message: 'Error updating category', error });
      }
    }
  );

  


  export const updateScore= asyncError(
    async (req: Request, res: Response): Promise<void> => {
     
       
        
        const {name, score,grade ,enrollId,section,course} = req.body; 
        const {currentYear} = await accessSettings();

        const settings = await Setting.findOne();
        let coursesLength=10
        const gradeCourses = await Course.find({grade:grade})
        
        if(gradeCourses){
          coursesLength=gradeCourses.length
        }

        
        const semester = settings.semester;
        const year = settings.calendarYear;
        try {
          // Find the student's assessment for the specified semester
          let studentAssessment = await Assessment.findOne({ student: enrollId, year, semester,course:course });
          const structure = await Grade.findOne({ grade,year:currentYear });
      
          if (!studentAssessment) {
            
          
        
           
           studentAssessment = new Assessment({ student: enrollId, structure: structure._id, semester, year, grade,course, categoryScores: [{name,score}], totalScore: score });
           studentAssessment.calculateScores();
           await studentAssessment.save();
          await calculateStudentSemesterScores(enrollId, year, semester,score,coursesLength,grade,section);

           await Enrollment.findByIdAndUpdate(enrollId, {
            $push: { assessments: studentAssessment._id },
          });
           res.json({ message: 'Scores updated successfully', assessment: studentAssessment });
            return;
          }else{
            const existingCategory = studentAssessment.categoryScores.find(cat => cat.name === name);
            if (existingCategory) {
              existingCategory.score = score; 
            } else {
              studentAssessment.categoryScores.push({ name, score }); 
            }

            let totalScore = 0;
          studentAssessment.categoryScores.forEach(catScore => {
            const categoryStructure = structure.categories.find(cat => cat.name === catScore.name);
            if (categoryStructure) {
              totalScore += catScore.score 
            }
          });
      
          studentAssessment.totalScore = totalScore;
          studentAssessment.calculateScores();
            await studentAssessment.save();
            await calculateStudentSemesterScores(enrollId, year, semester,score,coursesLength,grade,section);

            res.json({ message: 'Scores updated successfully', assessment: studentAssessment });
            return;
          }
      
          
    
      
         
        } catch (error) {
          res.status(500).json({ message: 'Error updating scores', error });
        }
  }
  )

  const sumTheTwo=(numOne:number,numTwo:number)=>{
    if(numOne && numTwo){
      return numOne + numTwo
    }else if(!numOne && numTwo){
      return numTwo
    }else if(numOne && !numTwo){
      return numOne
    }else{
      return 0
    }
  }


  // Update enrollment 
 
  const calculateStudentSemesterScores = async (
    enrollId: string,
    year: number,
    semester: string,
    score: number,
    coursesLength: number,
    grade: number,
    section: string
  ) => {
    try {
      const PROMOTION_THRESHOLD = 25;
      const enrollment = await Enrollment.findById(enrollId).populate({
        path: 'assessments',
        select: 'totalScore course', 
      })
  
      if (!enrollment) throw new Error('Enrollment not found');
  
      if (semester === 'First') {
        const total = sumTheTwo(Number(enrollment.firstSemester.totalScore), Number(score));
        enrollment.firstSemester.totalScore = Number(total);
        enrollment.firstSemester.averageScore = +((Number(total) / coursesLength).toFixed(2));
      } else {
        const total = sumTheTwo(Number(enrollment.secondSemester.totalScore), Number(score));
        enrollment.secondSemester.totalScore = Number(total);
        enrollment.secondSemester.averageScore = +((Number(total) / coursesLength).toFixed(2));
      }
  
      const firstTotal = enrollment.firstSemester?.totalScore || 0;
      const secondTotal = enrollment.secondSemester?.totalScore || 0;
  
      enrollment.average.totalScore = sumTheTwo(firstTotal, secondTotal);
      enrollment.average.averageScore = +((enrollment.average.totalScore / coursesLength).toFixed(2));
  
      // if(semester==='Second'){
      const assessments = enrollment.assessments || [];
      const enrollemtGrade= await Grade.findOne({ grade,year }).populate('courses');
      const gradeCourses = enrollemtGrade?.courses || [];

      
  
      const markedCourses = assessments.map(assess => assess.course.toString());
      const coursesIds = gradeCourses.map(course => course._id.toString());

      
      const hasScoresForAllCourses = gradeCourses.every(course =>
        assessments.some(assess => assess.course.toString() === course._id.toString())
      );

      const areAllCourseAboveAverage= assessments.every(assess => assess.totalScore >= PROMOTION_THRESHOLD );

  
      // if (hasScoresForAllCourses) {
        const isPromoted = enrollment.average.averageScore >= PROMOTION_THRESHOLD;
        enrollment.eligibility = isPromoted ? "Eligible" : "Not Eligible";
        
      // }

      // }
  
      await enrollment.save();
      return;
  
    } catch (error) {
      console.log("The error is ", error);
      throw new Error('Error calculating semester scores');
    }
  };
  


  function getNextGrade(currentGrade: string): string | null {
    const grades = ['kg-1','kg-2','kg-3', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'];
    const index = grades.indexOf(currentGrade);
  
    if (index === -1 || index === grades.length - 1) {
      // Grade not found or last grade (no next grade)
      return null;
    }
  
    return grades[index + 1];
  }




  export const addConduct= asyncError(
    async (req: Request, res: Response): Promise<void> => {
      const settings = await Setting.findOne();
      const semester = settings.semester;
      const year = settings.calendarYear;
       
      const {conduct,remark,absentDays ,studentId:enrollId,grade,section} = req.body; 

        try {
          
            const enrollment = await Enrollment.findById( enrollId);
            

              if(semester=="First"){
                enrollment.firstSemester.conduct=conduct
                enrollment.firstSemester.remark=remark
                enrollment.firstSemester.absentDays=absentDays

              }else{
                enrollment.secondSemester.conduct=conduct
                enrollment.secondSemester.remark=remark
                enrollment.secondSemester.absentDays=absentDays
              }
             
              await enrollment.save();
             
              res.json({ message: 'Conduct updated successfully', enrollment });
              return;
           
          
        } catch (error) {
          res.status(500).json({ message: 'Error adding conduct', error });
        }
  }
  )



  export const getYearRemarks= asyncError(
    async (req: Request, res: Response): Promise<void> => {
      
      // const settings = await Setting.findOne();
      // const semester = settings.semester;
      const {year,grade,section}=req.query
       
    

        try {
          
            const yearRemarks = await Enrollment.find({ year,grade,section }).populate({
              path: 'student',
              select: 'firstName middleName lastName birthDate gender'
            });
           
              res.json({ message: 'Semester remarks successfully', data:yearRemarks });
            
          
        } catch (error) {
          res.status(500).json({ message: 'Error adding conduct', error });
        }
  }
  )
