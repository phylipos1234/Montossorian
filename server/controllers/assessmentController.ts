import  { Request, Response } from 'express';
import asyncError from '../utils/asyncError';
import { Assessment, AssessmentStructure } from '../models/assessmentModel';
import Setting from '../models/settingModel';
import Student from '../models/studentModel';
import { Course, Enrollment } from '../models/courseModel';




export const getAssessmentStructure= asyncError(
    async (req: Request, res: Response): Promise<void> => {
      const { grade } = req.params;
    
      
      try {
        const structure = await AssessmentStructure.findOne({ grade });
        if (!structure) {
          const newStructure = new AssessmentStructure({ grade, categories: [{
            name: 'Final Exam',
            percentage: 40,
            isFinal: true
          }] });
          await newStructure.save();
          res.json( newStructure );
        }

        res.json( structure );
        } catch (error) {
            res.status(500).json({ message: 'Error fetching assessment structure', error });
            }
        }
    )


export const addCategory= asyncError(
    async (req: Request, res: Response): Promise<void> => {
     
       
        const { name, percentage,grade } = req.body; 

       
      
        try {
          const structure = await AssessmentStructure.findOne({ grade });
          if (!structure) {
             res.status(404).json({ message: 'Assessment structure not found' });
          }
      
        
          structure.categories.push({ name, percentage,isFinal:false });
          await structure.save();
      
          res.json({ message: 'Category added successfully', structure });
        } catch (error) {
          res.status(500).json({ message: 'Error adding category', error });
        }
  }
  )


  export const removeCategory= asyncError(
    async (req: Request, res: Response): Promise<void> => {
     
       
        const { grade, categoryId } = req.params;

        try {
          const structure = await AssessmentStructure.findOne({ grade });
          if (!structure) {
             res.status(404).json({ message: 'Assessment structure not found' });
          }
      
          // Remove the category by name
          structure.categories = structure.categories.filter(cat => cat._id != categoryId);
          await structure.save();
      
          res.json({ message: 'Category removed successfully', structure });
        } catch (error) {
          res.status(500).json({ message: 'Error removing category', error });
        }
  }
  )


  export const editCategory = asyncError(
    async (req: Request, res: Response): Promise<void> => {
      const { categoryId } = req.params;
      const { newName, grade,newPercentage } = req.body;
  
      try {
        const structure = await AssessmentStructure.findOne({ grade });
        if (!structure) {
          res.status(404).json({ message: 'Assessment structure not found' });
          return;
        }
  
        // Find the category by ID
        const category = structure.categories.find(cat => cat._id == categoryId);
        if (!category) {
          res.status(404).json({ message: 'Category not found' });
          return;
        }

       
  
        // Update the category name or percentage
        if (newName) category.name = newName;
        if (newPercentage) category.percentage = newPercentage;
        
       
        await structure.save();
  
        res.json({ message: 'Category updated successfully', structure });
      } catch (error) {
        res.status(500).json({ message: 'Error updating category', error });
      }
    }
  );

  


  export const updateScore= asyncError(
    async (req: Request, res: Response): Promise<void> => {
     
       
        
        const {name, score,grade ,studentId,section,course} = req.body; 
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
          let studentAssessment = await Assessment.findOne({ student: studentId, year, semester,course:course });
          const structure = await AssessmentStructure.findOne({ grade });
      
          if (!studentAssessment) {
            
          
        
           
           studentAssessment = new Assessment({ student: studentId, structure: structure._id, semester, year, grade,course, categoryScores: [{name,score}], totalScore: score });
           studentAssessment.calculateScores();
           await studentAssessment.save();
          await calculateStudentSemesterScores(studentId, year, semester,score,coursesLength,grade,section);

           await Student.findByIdAndUpdate(studentId, {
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
            await calculateStudentSemesterScores(studentId, year, semester,score,coursesLength,grade,section);

            res.json({ message: 'Scores updated successfully', assessment: studentAssessment });
            return;
          }
      
          
         
         
      
          // Calculate the total score based on the structure percentages
          
      
          // Save the updated assessment
         
      
         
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
  const calculateStudentSemesterScores = async (studentId: string, year: number, semester: string,score:number,coursesLength:number,grade:number,section:string) => {
    
    try {
      
     
      const yearRemarks = await Enrollment.findOne({ student: studentId, year });
      if (!yearRemarks) {
        const newRemark = new Enrollment({ student: studentId, year,grade,section });
        if(semester=="First"){
          newRemark.firstSemester.totalScore=score
          newRemark.firstSemester.averageScore=score/coursesLength
        }else{
          newRemark.secondSemester.totalScore=score
          newRemark.secondSemester.averageScore=score/coursesLength
        }
        const firstTotal=newRemark.firstSemester ?newRemark.firstSemester.totalScore : 0
        const secondTotal = newRemark.secondSemester? newRemark.secondSemester.totalScore : 0
        
        newRemark.average.totalScore=sumTheTwo(firstTotal , secondTotal)
        newRemark.average.averageScore=sumTheTwo(firstTotal , secondTotal)/coursesLength
        await newRemark.save();
        await Student.findByIdAndUpdate(studentId, {
          $push: { remarks: newRemark._id },
        });

       
        return;
      }else{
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
       
      }
    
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
       
      const {conduct,remark,absentDays ,studentId,grade,section} = req.body; 

        try {
          
            const yearRemarks = await Enrollment.findOne({ student: studentId, year });
            if (!yearRemarks) {
              const newRemark = new Enrollment({ student: studentId, year,grade,section});
              if(semester=="First"){
                newRemark.firstSemester.conduct=conduct
                newRemark.firstSemester.remark=remark
                newRemark.firstSemester.absentDays=absentDays

              }else{
                newRemark.secondSemester.conduct=conduct
                newRemark.secondSemester.remark=remark
                newRemark.secondSemester.absentDays=absentDays
                
              }
              await newRemark.save();
              await Student.findByIdAndUpdate(studentId, {
                $push: { remarks: newRemark._id },
              });

              res.json({ message: 'Conduct added successfully',  newRemark });
              return;
            }else{

              if(semester=="First"){
                yearRemarks.firstSemester.conduct=conduct
                yearRemarks.firstSemester.remark=remark
                yearRemarks.firstSemester.absentDays=absentDays

              }else{
                yearRemarks.secondSemester.conduct=conduct
                yearRemarks.secondSemester.remark=remark
                yearRemarks.secondSemester.absentDays=absentDays
              }
             
              await yearRemarks.save();
             
              res.json({ message: 'Conduct updated successfully', yearRemarks });
              return;
            }
          
        } catch (error) {
          res.status(500).json({ message: 'Error adding conduct', error });
        }
  }
  )



  export const getYearRemarks= asyncError(
    async (req: Request, res: Response): Promise<void> => {
      
      const settings = await Setting.findOne();
      const semester = settings.semester;
      const year = settings.calendarYear;
       
    

        try {
          
            const yearRemarks = await Enrollment.find({ year });
           
              res.json({ message: 'Semester remarks successfully', data:yearRemarks });
            
          
        } catch (error) {
          res.status(500).json({ message: 'Error adding conduct', error });
        }
  }
  )
