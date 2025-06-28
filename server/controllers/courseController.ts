
// eslint-disable-next-line @typescript-eslint/ban-ts-comment
//@ts-nocheck

import asyncError from '../utils/asyncError'


import { Request, Response } from 'express'
import { Course, CourseResult, Grade } from '../models/courseModel'
import Student from '../models/studentModel'
import Setting from '../models/settingModel'
import AppError from '../utils/appError'
import { updateStudentResults } from './studentController'
import { accessSettings } from '../utils/settings'





export const getAllCourses = asyncError(
  async (req: Request, res: Response): Promise<void> => {
    const courses = await Course.find().populate('teacher').exec()

    res.status(200).json({
      status: 'success',
      results: courses.length,
      data: courses,
    })
  },
)

export const getCoursesByGrade = asyncError(
  async (req: Request, res: Response): Promise<void> => {
    const settings = await Setting.findOne();
      const semester = settings.semester;
      const year = settings.calendarYear;
    const {grade} = req.params


    const courses = await Course.find({
      grade: grade,
      isDeleted:false
    }).exec()
    res.status(200).json({
      status: 'success',
      
      data: courses,
    })
  },
)




export const getCourse = asyncError(
  async (req: Request, res: Response): Promise<void> => {
    const course = await Course.findById(req.params.id)

    res.status(200).json({
      status: 'success',
      data: {
        course,
      },
    })
  },

)



 export const getAllCourseResultsForUser= asyncError(
  async (req: Request, res: Response): Promise<void> => {
    const userId=(req).user._id
    try {
        const results = await CourseResult.find({ student: userId })
        .select('-student')
            .populate('course')
            .exec();


            res.status(200).json({
              status: 'success',
              data: {
                results,
              },
            })
         
    } catch (error) {
        console.error('Error fetching course results:', error);
        throw error;
    }
}
)


export const addCourseResult= asyncError(
  async (req: Request, res: Response): Promise<void> => {

    const {studentId,subject,result}= req.body
    const settings = await Setting.find();
    const setting = settings[0];
    const semester = setting.semester;
    const year = setting.calendarYear;
    // const course = await Course.findOne({name:subject,grade:studentGrade});
    if(!settings){
      throw new AppError('Settings  not found', 404);
    }
    try {

      if(semester === 'First'){

       const courseResult= await CourseResult.create({ student:studentId, course:subject,firstSemesterResult:result,year })
        await Student.findByIdAndUpdate(studentId, { $push: { results: {courseResult:courseResult._id} } });

      }else{
        await CourseResult.findOneAndUpdate({ student:studentId, course:subject,year }, { secondSemesterResult:result });
      }



     

           


            res.status(201).json({
              status: 'success',
             
            })
         
            updateStudentResults(studentId)
    } catch (error) {
        console.error('Error adding  course results:', error);
        throw error;
    }
}
)


export const addCourse= asyncError(
  async (req: Request, res: Response): Promise<void> => {
    const settings = await Setting.findOne();
    const year = settings.calendarYear;

    
    const {grade,name }=req.body
    try {
        const result = await Course.create({name,grade})
// update the grade
       await Grade.findOneAndUpdate({grade,year}, { $push: { courses: result._id } });
      

            res.status(201).json({
              status: 'success',
              data:{
                result
              }
            })
         
    } catch (error) {
        console.error('Error adding new course:', error);
        throw error;
    }
}
)

export const deleteCourse= asyncError(
  async (req: Request, res: Response): Promise<void> => {
    
    const {courseId}=req.params
    try {
       const course = await Course.findByIdAndUpdate(courseId, {isDeleted:true})


            res.status(201).json({
              status: 'success',
              data:{
                course
              }
            })
         
    } catch (error) {
        console.error('Error adding new course:', error);
        throw error;
    }
}
)


export const assignHomeroom= asyncError(
  async (req: Request, res: Response): Promise<void> => {
    
    
    const {gradeId,teacher,section }=req.body
    
    const grade = await Grade.findById(gradeId);
    if (grade) {
      try {
        await grade.assignTeacherToSection(section, teacher);
        res.status(201).json({
          status: 'success',
          data: {
            message:'Homeroom teacher assigned successfully'
          }})

      } catch (error) {
        console.error('Error assigning homeroom teacher:', error);
        throw error;
      }
    } else {
      console.log('Grade not found');
    }


   
     
  }   

)

export const findCourseResultsByGradeAndSection = asyncError(
  async (): Promise<void> =>  {
    try {
      const students = await Student.find({
        grade: grade,
        section: section
      }).select('_id'); 
  
      const studentIds = students.map(student => student._id);
  
      const courseResults = await CourseResult.find({
        student: { $in: studentIds }
      }).populate('student');
  
      return courseResults;
    } catch (error) {
      console.error('Error finding course results:', error);
      throw error;
    }
  }
)



export const addGrade= asyncError(
  async (req: Request, res: Response): Promise<void> => {
   
    const gradeData=req.body
    try {
        const results = await Grade.create(gradeData)


            res.status(201).json({
              status: 'success',
              data: {
                results,
              },
            })
         
    } catch (error) {
        console.error('Error adding new grade:', error);
        throw error;
    }
}
)


export const getAllGrades= asyncError(
  async (req: Request, res: Response): Promise<void> => {
   
    //  const {year}=req.query
     const {currentYear}=await accessSettings()

    try {
      const results = await Grade.find({ year:currentYear })
      .populate('courses')
      .populate('categories')
      .exec();


            res.status(201).json({
              status: 'success',
              data: results
            })
         
    } catch (error) {
        console.error('Error adding new grade:', error);
        throw error;
    }
}
)

export const getSingleGrade= asyncError(
  async (req: Request, res: Response): Promise<void> => {
   
     const {grade}=req.params
     const {currentYear}=await accessSettings()
     

    try {
        const results = await Grade.findOne({year:currentYear,grade}).populate('courses').exec()

      console.log('results are ',results)
            res.status(201).json({
              status: 'success',
              data: results
            })
         
    } catch (error) {
        console.error('Error getting single grade:', error);
        throw error;
    }
}
)


export const getGradeById= asyncError(
  async (req: Request, res: Response): Promise<void> => {
   
     const {id}=req.params
    

    try {
        const results = await Grade.findById(id).populate('courses')
        .populate('categories')
        .exec();

            res.status(201).json({
              status: 'success',
              data: results
            })
         
    } catch (error) {
        console.error('Error getting single grade:', error);
        throw error;
    }
}
)



// Usage example
// (async () => {
//     const userId = 'your_user_id_here';
//     const results = await getAllCourseResultsForUser(userId);
//     console.log(results);
// })();


// export const updateUser = asyncError(
//   async (req: Request, res: Response, next: NextFunction): Promise<void> => {
//     if (req.body.password || req.body.passwordConfirm) {
//       return next(
//         new AppError(
//           'This route is not for password updates. Please use /updateMyPassword.',
//           400,
//         ),
//       )
//     }

//     if (req.file) req.body.photo = req.file.filename
//     const updateUser = await User.findByIdAndUpdate(req.params.id, req.body, {
//       new: true,
//       runValidators: true,
//     })

//     res.status(200).json({
//       status: 'success',
//       data: {
//         user: updateUser,
//       },
//     })
//   },
// )





// export const deleteUser = asyncError(
//   async (req: Request, res: Response, next: NextFunction): Promise<void> => {
//     const deleteUser = await User.findByIdAndDelete(req.params.id)

//     res.status(204).json({
//       status: 'success',
//       data: null,
//     })
//   },
// )
