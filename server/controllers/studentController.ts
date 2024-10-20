// eslint-disable-next-line @typescript-eslint/ban-ts-comment
//@ts-nocheck

import { Request, Response } from 'express'
import asyncError from '../utils/asyncError'

import crypto from 'crypto'
import Student from '../models/studentModel';
import { sendEmail } from '../utils/emial';
import { Grade, Enrollment } from '../models/courseModel';
import AppError from '../utils/appError';
import Setting from '../models/settingModel';






function createUserName(firstName: string, lastName: string, lengthOfUsers: number): string {
    // Combine parts of the first and last names to form a base username
    const baseUsername = `${firstName.toLowerCase().substring(0, 3)}${lastName.toLowerCase().substring(0, 3)}`;
  
    // Generate a unique identifier based on the current number of users
    const uniqueIdentifier = lengthOfUsers + 1; // Assuming `lengthOfUsers` is zero-based index
  
    // Append the unique identifier to the base username
    return `${baseUsername}${uniqueIdentifier}`;
  }




export const registerStudent = asyncError(
    async (req: Request, res: Response) => {
      const lengthOfUsers = await Student.countDocuments()
      const { firstName, middleName, lastName, email, phone, birthDate,gender,grade,motherFirstName,motherLastName,motherMiddleName,nationality,country, city,subCity,woreda,currentCity,currentSubCity,currentWoreda, parentFirstName,parentMiddleName,parentLastName,parentBirthDate,parentGender,maritalStatus,parentEmail,perentPhone,parentNationality,parentCity,parentSubCity,parentWoreda} = req.body
      
      
      const tempPassword = crypto.randomBytes(4).toString('hex')
      const newStudent = await Student.create({
        firstName: firstName,
        middleName: middleName,
        lastName: lastName,
        motherFirstName: motherFirstName,
        motherMiddleName: motherMiddleName,
        motherLastName: motherLastName,
        email: email,
        phone: phone,
        birthDate: birthDate,
        nationality,
        birthPlace:{
            country,
            city,
            subCity,
            woreda
        },
        currentAddress:{
            city:currentCity,
            subCity:currentSubCity,
            woreda:currentWoreda

        },
        gender: gender,
        grade: grade,
      
        parentInfo: {
            parentFirstName: parentFirstName,
            parentMiddleName: parentMiddleName,
            parentLastName: parentLastName,
            parentBirthDate: parentBirthDate,
            parentGender: parentGender,
            maritalStatus: maritalStatus,
            parentEmail: parentEmail,
            parentPhone: perentPhone,
            parentNationality: parentNationality,
            parentCity: parentCity,
            parentSubCity: parentSubCity,
            parentWoreda: parentWoreda,
            
          },
        hasChangedPassword: false,
        tempPassword: tempPassword,
        password: tempPassword,
        userName:createUserName(firstName,lastName,lengthOfUsers),
        
        
      })
  
      res.status(201).json({
        status: 'success',
        data: newStudent
      })
  
      // const resetToken = newUser.createPasswordResetToken()
      // await newUser.save({ validateBeforeSave: false })
  
      // const verificationURL = `${process.env.FRONTEND_URL}/verify/${resetToken}`
  
  
     
    },
  )


export const getAllStudents = asyncError(
  async (req: Request, res: Response) => {
    // const user = req.user
    //  const userRole = user.role
    //  if(userRole==='admin'){
    //   const startGrade = user.adminGrades.startGrade
    //   const endGrade = user.adminGrades.endGrade
    //   const students= await Student.find()
    //   res.status(201).json({
    //     status: 'success',
    //     data: students
    //   })
    
    const students= await Student.find()
    

    res.status(201).json({
      status: 'success',
      data: students
    })

    // const resetToken = newUser.createPasswordResetToken()
    // await newUser.save({ validateBeforeSave: false })

    // const verificationURL = `${process.env.FRONTEND_URL}/verify/${resetToken}`


   
  },
)



// GET Analysis ###############################################

export const getStudentAnalysis = asyncError(
  async (req: Request, res: Response) => {
   
    const {grade,section,year}=req.query
    console.log("Yilal")
    console.log(grade,section,year)
    const enrollments= await Enrollment.find({grade,section,year}).populate({
      path: 'student',
      select: 'birthDate gender assessments',
      populate: {
        path: 'assessments',
        select: 'totalScore course year semester grade',
      },
    }).exec()
   
    

    res.status(201).json({
      status: 'success',
      data: enrollments
    })

    

   
  },
)


// For Roster Page ###############################################

export const getStudentResults = asyncError(
  async (req: Request, res: Response) => {
    const {section,grade,page = 1, limit = 10}=req.body
    
    const students= await Student.find({
      grade: grade,
      section: section
    
    }).select({
      'firstName':1,
      'middleName':1,
      'lastName':1,
      'birthDate':1,
      'gender':1,
    
     
     }).populate('assessments').sort({ totalAverageResult: -1 }) 
     .skip((page - 1) * limit)
     .limit(limit)
     .exec();

   

// Sort the students based on the current semester
const rankedStudents = students.map((student, index) => ({
  ...student.toObject(),
  rank: (page - 1) * limit + index + 1
}));
    

    res.status(201).json({
      status: 'success',
      data: rankedStudents
    })

    // const resetToken = newUser.createPasswordResetToken()
    // await newUser.save({ validateBeforeSave: false })

    // const verificationURL = `${process.env.FRONTEND_URL}/verify/${resetToken}`


   
  },
)


const getStudentsWithFilteredAssessments = async (grade: number, section: string) => {
  const settings = await Setting.findOne();
  const currentYear = settings.calendarYear;
  const currentSemester = settings.semester;

  const students = await Student.aggregate([
    {
      $match: {
        grade: grade,
        section: section,
      },
    },
    {
      $lookup: {
        from: 'assessments',
        let: { studentId: '$_id' },
        pipeline: [
          {
            $match: {
              $expr: {
                $and: [
                  { $eq: ['$student', '$$studentId'] },
                  { $eq: ['$year', currentYear] },
                  { $eq: ['$semester', currentSemester] },
                ],
              },
            },
          },
          {
            $project: {
              _id: 0,
              categoryScores: 1,
            },
          },
        ],
        as: 'semesterAssessment',
      },
    },
    {
      $project: {
        firstName: 1,
        lastName: 1,
        gender: 1,
        birthDate: 1,
        semesterAssessment: { $arrayElemAt: ['$semesterAssessment', 0] },
      },
    },
  ]);

  return students;
};


export const fetchStudentsAssessment =asyncError( async (req: Request, res: Response) => {

    const { grade, section } = req.body;
    const students = await getStudentsWithFilteredAssessments(grade, section);
    res.status(200).json({ data: students });

  
  
});




export const updateStudentResults = async (studentId) => {
  const student = await Student.findById(studentId)

  const totalAverageResult = student.results.reduce((total, result) => {
    if (result.courseResult && result.courseResult.averageResult !== null) {
      return total + result.courseResult.averageResult;
    }
    return total;
  }, 0);

  const totalFirstSemester = student.results.reduce((total, result) => {
    if (result.courseResult && result.courseResult.firstSemesterResult !== null) {
      return total + result.courseResult.firstSemesterResult;
    }
    return total;
  }, 0);

  const totalSecondSemester = student.results.reduce((total, result) => {
    if (result.courseResult && result.courseResult.secondSemesterResult !== null) {
      return total + result.courseResult.secondSemesterResult;
    }
    return total;
  }, 0);

  const lengthOfResults = student.results.length;
  let averageFirstSemester = 0;
  let averageSecondSemester = 0;
  let averageAverageResult = 0;
  if (lengthOfResults > 0) {
    averageFirstSemester = totalFirstSemester / lengthOfResults;
    averageSecondSemester = totalSecondSemester / lengthOfResults;
    averageAverageResult = totalAverageResult / lengthOfResults;
  }

  student.totalFirstSemester = totalFirstSemester??0;
  student.totalSecondSemester = totalSecondSemester??0;
  student.totalAverageResult = totalAverageResult??0;
  student.averageFirstSemester = averageFirstSemester;
  student.averageSecondSemester = averageSecondSemester;
  student.averageAverageResult = averageAverageResult;
  

  await student.save();
};





// rank###############################################
export const getStudentReport = asyncError(
  async (req: Request, res: Response) => {
    const {id} = req.params

    const settings = await Setting.findOne();
        const semester = settings.semester;
        const year = settings.calendarYear;

  try {
    const student = await Student.findById(id).select({
      'firstName':1,
      'middleName':1,
      'lastName':1,
      'birthDate':1,
      'gender':1,
      'results':1,
      'grade':1,
      'section':1,
      
     }).populate({
      path: 'assessments',
      match: { year: year },
      
    }).populate({
      path: 'remarks',
      match: { year: year },
     
    })
    .exec();

   
    const assessments = student.assessments.filter(assessment => assessment.year === year);

    const firstAssessments = assessments.filter(assessment => assessment.semester === 'First');
    const secondAssessments = assessments.filter(assessment => assessment.semester === 'Second');
    const longerAssesments = firstAssessments.length > secondAssessments.length ? firstAssessments : secondAssessments;
    
    const averageAssessments = longerAssesments.map((assessment, index) => {
      const firstSemesterAssessment = firstAssessments[index] 
      const secondSemesterAssessment = secondAssessments[index] 
      if(!firstSemesterAssessment && ! secondSemesterAssessment){
        return 
      }else if(!firstSemesterAssessment){
        return {
          course: secondSemesterAssessment.course,
          year: secondSemesterAssessment.year,
        grade: secondSemesterAssessment.grade,
        semester: 'Average',
          totalScore: secondSemesterAssessment.totalScore
        }
      }
      else if(!secondSemesterAssessment){
        return {
          course: firstSemesterAssessment.course,
          year: firstSemesterAssessment.year,
          grade: firstSemesterAssessment.grade,
          semester: 'Average',
          totalScore: firstSemesterAssessment.totalScore
        }
      }else{
        return {
          course: firstSemesterAssessment.course,
          year: firstSemesterAssessment.year,
          grade: firstSemesterAssessment.grade,
          semester: 'Average',
          totalScore: (firstSemesterAssessment.totalScore + secondSemesterAssessment.totalScore) / 2
        }
      }
    }

      
    
    );

    

   

    const studentResponse= {
      ...student.toObject(),
      assessments: {
        firstAssessments,
        secondAssessments,
        averageAssessments,
       
      }
    };

    res.status(200).json({
      status: 'success',
      data: studentResponse
    });


  } catch (error) {
    console.error('Error finding students:', error);
    res.status(500).json({
      status: 'error',
      message: 'Error finding students',
      error: error.message
    });
  }


   
  },
)



// Ranked result out 100 first/second/avarage section ###############################################
   
  



export const getSectionStudents = asyncError(
  async (req: Request, res: Response) => {
    const { section, grade } = req.body;

    const settings = await Setting.findOne();
        const semester = settings.semester;
        const year = settings.calendarYear;

  try {
    const students = await Student.find({
      grade: grade,
      section: section
    }).select({
      'firstName':1,
      'middleName':1,
      'lastName':1,
      'birthDate':1,
      'gender':1,
      'results':1,
      'grade':1,
      'section':1,
      
     }).populate({
      path: 'assessments',
      match: { year: year },
      
    }).populate({
      path: 'remarks',
      match: { year: year },
     
    })
    .exec();

   // Calculate total scores and rank students
   const rankedStudents = students.map(student => {
    const assessments = student.assessments.filter(assessment => assessment.year === year);

    const firstAssessments = assessments.filter(assessment => assessment.semester === 'First');
    const secondAssessments = assessments.filter(assessment => assessment.semester === 'Second');
    const longerAssesments = firstAssessments.length > secondAssessments.length ? firstAssessments : secondAssessments;
    
    const averageAssessments = longerAssesments.map((assessment, index) => {
      const firstSemesterAssessment = firstAssessments[index] 
      const secondSemesterAssessment = secondAssessments[index] 
      if(!firstSemesterAssessment && ! secondSemesterAssessment){
        return 
      }else if(!firstSemesterAssessment){
        return {
          course: secondSemesterAssessment.course,
          year: secondSemesterAssessment.year,
        grade: secondSemesterAssessment.grade,
        semester: 'Average',
          totalScore: secondSemesterAssessment.totalScore
        }
      }
      else if(!secondSemesterAssessment){
        return {
          course: firstSemesterAssessment.course,
          year: firstSemesterAssessment.year,
          grade: firstSemesterAssessment.grade,
          semester: 'Average',
          totalScore: firstSemesterAssessment.totalScore
        }
      }else{
        return {
          course: firstSemesterAssessment.course,
          year: firstSemesterAssessment.year,
          grade: firstSemesterAssessment.grade,
          semester: 'Average',
          totalScore: (firstSemesterAssessment.totalScore + secondSemesterAssessment.totalScore) / 2
        }
      }
    }

      
    
    );

    

   

    return {
      ...student.toObject(),
      assessments: {
        firstAssessments,
        secondAssessments,
        averageAssessments,
       
      }
    };


    });

    // Sort students by total score in descending order
    rankedStudents.sort((a, b) => b.assessments.totalOfAverageCourses - a.assessments.totalOfAverageCourses);

   

    res.status(200).json({
      status: 'success',
      data: rankedStudents
    });
  } catch (error) {
    console.error('Error finding students:', error);
    res.status(500).json({
      status: 'error',
      message: 'Error finding students',
      error: error.message
    });
  }


   
  },
)



// find student's semester assessment ###############################################
   
 
export const getStudentsSemesterAssessment = asyncError(
  async (req: Request, res: Response) => {
    const { section, grade } = req.body;
    const { studentId } = req.params;
    const settings = await Setting.findOne();
        const semester = settings.semester;
        const year = settings.calendarYear;

  try {
    const student = await Student.findById(studentId).select({
      'firstName':1,
      'middleName':1,
      'lastName':1,
      'birthDate':1,
      'gender':1,
      'results':1,
      'grade':1,
      'section':1,
      
     }).populate({
      path: 'assessments',
      match: { year: year },
      
    }).populate({
      path: 'remarks',
      match: { year: year },
     
    })
    .exec();

 
 
    const assessments = student.assessments.filter(assessment => assessment.year === year);

    const firstAssessments = assessments.filter(assessment => assessment.semester === 'First');
    const secondAssessments = assessments.filter(assessment => assessment.semester === 'Second');
  

    
let assessment 
if(semester==='First'){
  assessment=firstAssessments
}else{
  assessment=secondAssessments
}
   

   

  
const studentResponse= {
  ...student.toObject(),
  assessments: assessment
};
   

   

    res.status(200).json({
      status: 'success',
      data: studentResponse
    });

  } catch (error) {
    console.error('Error finding students:', error);
    res.status(500).json({
      status: 'error',
      message: 'Error finding students',
      error: error.message
    });
  }


   
  },
)




// GET Student Rank

export const getStudentRank = asyncError(
  async (req: Request, res: Response) => {
    const {year } = req.query;
    const { studentId } = req.params;

  try {

    const studentRemarks = await Enrollment.find({student:studentId}).exec();
    const studentRemark = studentRemarks.find(remark => remark.year == year);
    const enrollmentYears = studentRemarks.map(remark => remark.year);
    let  remarks = []
   if(studentRemarks.length && studentRemark ){
    remarks = await Enrollment.find({ year, section:studentRemark.section,grade:studentRemark.grade}).exec();
   }
    
    const getScore = (remark, semester) => {
      return remark[semester]?.totalScore || 0;
    };

  
    
    const firstSemesterRanked = [...remarks].sort((a, b) => {
      return getScore(b, 'firstSemester') - getScore(a, 'firstSemester');
    });
    
    const secondSemesterRanked = [...remarks].sort((a, b) => {
      return getScore(b, 'secondSemester') - getScore(a, 'secondSemester');
    });
    
    const averageRanked = [...remarks].sort((a, b) => {
      return getScore(b, 'average') - getScore(a, 'average');
    });
    
    const findRank = (rankedList, studentId) => {
      return rankedList.findIndex(remark => remark.student.toString() === studentId) + 1;
    };
    
   
    
    const firstSemesterRank = findRank(firstSemesterRanked, studentId);
    const secondSemesterRank = findRank(secondSemesterRanked, studentId);
    const averageRank = findRank(averageRanked, studentId);
    
    



    res.status(200).json({
      status: 'success',
      data: {
        firstSemesterRank,
        secondSemesterRank,
        averageRank,
        enrollmentYears,
      }
    });
  } catch (error) {
    console.error('Error finding students:', error);
    res.status(500).json({
      status: 'error',
      message: 'Error finding students',
      error: error.message
    });
  }


   
  },
)


// Grade student ###############################################

export const getGradeStudents = asyncError(
  async (req: Request, res: Response) => {
    const {grade}=req.params
   

    try {
      // const students = await Student.find({
      //   grade: { $in: grades },
      //   section: { $in: sections }
      // });
      const students = await Student.find({
        grade: grade,
        
      }).exec();
      res.status(201).json({
        status: 'success',
        data: students
      })
    } catch (error) {
      console.error('Error finding students:', error);
      throw error;
    }

    // const resetToken = newUser.createPasswordResetToken()
    // await newUser.save({ validateBeforeSave: false })

    // const verificationURL = `${process.env.FRONTEND_URL}/verify/${resetToken}`


   
  },
)



// Approved student ###############################################
export const approveStudent = asyncError(
  async (req: Request, res: Response) => {
    const lengthOfUsers = await Student.countDocuments()
    let section='A'
    if(lengthOfUsers>40){
      section='B'
    }if(lengthOfUsers>80){
      section='C'
    }
    const studentId=req.params.id
    const data=req.body
    data.section=section

  const updatedStudent=await Student.findByIdAndUpdate(studentId,data)

  

  sendEmail({
    email:updatedStudent.email,
    receiverName:`${updatedStudent.firstName} ${updatedStudent.middleName}`,
    subject: 'Account  approved',
  })

  const grade = await Grade.findOne({grade:updatedStudent.grade});
    if (grade) {
      try {
        await grade.addStudent(studentId)

        res.status(201).json({
          status:' success',
          data:updatedStudent
        })
        
      } catch (error) {
        throw new AppError('Error approving ',404);
      }
    } else {
      throw new AppError('Grade not found',404);
    }

    // const resetToken = newUser.createPasswordResetToken()
    // await newUser.save({ validateBeforeSave: false })

    // const verificationURL = `${process.env.FRONTEND_URL}/verify/${resetToken}`


   
  },
)