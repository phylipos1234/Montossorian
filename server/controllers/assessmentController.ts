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
    
      
      try {
        // const structure = await AssessmentStructure.findOne({ grade });
        // if (!structure) {
        //   const newStructure = new AssessmentStructure({ grade, categories: [{
        //     name: 'Final Exam',
        //     percentage: 40,
        //     isFinal: true
        //   }] });
        //   await newStructure.save();
        //   res.json( newStructure );
        // }

        // res.json( structure );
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

        console.log("the course length ", coursesLength)
        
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


  // Calculate the student's semester scores
  const calculateStudentSemesterScores = async (enrollId: string, year: number, semester: string,score:number,coursesLength:number,grade:number,section:string) => {
    
    try {
      
     
      const yearRemarks = await Enrollment.findById(enrollId);
     
       if(semester ==='First'){
        const total =sumTheTwo(Number(yearRemarks.firstSemester.totalScore), Number(score))
        yearRemarks.firstSemester.totalScore =Number(total)
        yearRemarks.firstSemester.averageScore=+((Number(total)/coursesLength).toFixed(2))
       }else{
        const total =sumTheTwo(Number(yearRemarks.secondSemester.totalScore), Number(score))
        yearRemarks.secondSemester.totalScore =Number(total)
        yearRemarks.secondSemester.averageScore=+((Number(total)/coursesLength).toFixed(2))

       }
       const firstTotal=yearRemarks.firstSemester ?yearRemarks.firstSemester.totalScore : 0
       const secondTotal = yearRemarks.secondSemester? yearRemarks.secondSemester.totalScore : 0
       
       yearRemarks.average.totalScore=sumTheTwo(firstTotal , secondTotal)
       yearRemarks.average.averageScore=+((sumTheTwo(firstTotal , secondTotal)/coursesLength).toFixed(2))
        await yearRemarks.save();
       
        return;
       
      
    
  } catch (error) {
    console.log("the error is ",error)
    throw new Error('Error calculating semester scores');
  }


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
