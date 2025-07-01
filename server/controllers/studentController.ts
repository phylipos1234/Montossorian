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






function createUserName(firstName: string, lastName: string, lengthOfUsers: number): string {
    // Combine parts of the first and last names to form a base username
    const baseUsername = `${firstName.toLowerCase().substring(0, 3)}${lastName.toLowerCase().substring(0, 3)}`;
  
    // Generate a unique identifier based on the current number of users
    const uniqueIdentifier = lengthOfUsers + 1; // Assuming `lengthOfUsers` is zero-based index
  
    // Append the unique identifier to the base username
    return `${baseUsername}${uniqueIdentifier}`;
  }


  async function createEnrollment(grade: number, section: string, year: number, studentId: string) {
    // const newRemark = new Enrollment({ student: studentId, year,grade,section });
    const newRemark= await Enrollment.create({
      student: studentId,
      year,
      grade,
      section,
    })

    return newRemark;
  }



export const registerStudent = asyncError(
    async (req: Request, res: Response) => {
      const settings = await Setting.findOne();
      const year = settings.calendarYear;

      const lengthOfUsers = await Student.countDocuments()
      const { firstName, middleName, lastName, birthDate,gender,section,stream,grade,motherFirstName,motherLastName,motherMiddleName,nationality,country, city,subCity,woreda, parentFirstName,parentMiddleName,parentLastName,parentBirthDate,parentGender,maritalStatus,profession,parentEmail,parentPhone,parentNationality,parentCity,parentSubCity,parentWoreda} = req.body
      
      
      const tempPassword = crypto.randomBytes(4).toString('hex')
      const userName = createUserName(firstName, lastName, lengthOfUsers)
      const newStudent = await Student.create({
        firstName: firstName,
        middleName: middleName,
        lastName: lastName,
        motherFirstName: motherFirstName,
        motherMiddleName: motherMiddleName,
        motherLastName: motherLastName,
        birthDate: birthDate,
        nationality,
        address:{
            country:country,
            city:city,
            subCity:subCity,
            woreda:woreda

        },
        gender: gender,
        parentInfo: {
            parentFirstName: parentFirstName,
            parentMiddleName: parentMiddleName,
            parentLastName: parentLastName,
            parentBirthDate: parentBirthDate,
            parentGender: parentGender,
            maritalStatus: maritalStatus,
            parentEmail: parentEmail,
            parentPhone: parentPhone,
            profession:profession,
            parentNationality: parentNationality,
            parentCity: parentCity,
            parentSubCity: parentSubCity,
            parentWoreda: parentWoreda,
            
          },
        hasChangedPassword: false,
        tempPassword: tempPassword,
        password: tempPassword,
        userName:userName,
        
        
      })

      
      const newEnrollment = await createEnrollment(grade, section, year, newStudent._id);
      res.status(201).json({
        status: 'success',
        data: {userName, password:tempPassword}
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

    const enrollments= await Enrollment.find({grade,section,year}) .populate({
      path: 'student',
      select: 'firstName middleName lastName birthDate age gender'
      
    }).populate({
      path: 'assessments',
     
     
      select: 'totalScore course year semester grade',
      options: { limit: 1 },
    })
    
   
    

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


const getStudentsWithFilteredAssessments = async (grade: number, section: string,course:string) => {
  const settings = await Setting.findOne();
  const currentYear = settings.calendarYear;
  const currentSemester = settings.semester;
  const students = await Enrollment.find({ grade, section, year:currentYear })
  .populate({
    path: 'student',
    select: 'firstName middleName lastName birthDate age gender'
    
  }).populate({
    path: 'assessments',
   
    match: { course: course, semester: currentSemester },
    select: 'categoryScores  course year semester grade',
    options: { limit: 1 },
  })

  // console.log("Enrollments with student data populated ",students)


 const filteredStudents= students.map(enrollment => {

  return {
    _id:enrollment._id,
    studentId: enrollment.student._id,
    firstName: enrollment.student.firstName,
    middleName: enrollment.student.middleName,
    lastName: enrollment.student.lastName,
    age: enrollment.student.age,
    gender: enrollment.student.gender,
    semesterAssessment:enrollment.assessments[0]
  }
 })

 return filteredStudents

  
};
// match: { course: course, semester: currentSemester },

export const fetchStudentsAssessment =asyncError( async (req: Request, res: Response) => {

    const { grade, section,course } = req.query;
    const students = await getStudentsWithFilteredAssessments(grade, section,course);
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

    const enrollment = await Enrollment.findOne({
      student: id,
      year: year

     
    }).populate({
      path: 'student',
      select: 'firstName middleName lastName birthDate age gender'
      
    }).populate({
      path: 'assessments',
      match: { year: year },
      select: 'totalScore course year semester grade',
      
    })
    .exec();
   
    
   
    const {assessments} = enrollment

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
      ...enrollment.toObject(),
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
    const { section, grade } = req.query;

    const settings = await Setting.findOne();
        const semester = settings.semester;
        const year = settings.calendarYear;

  try {
    const students = await Enrollment.find({
      grade: grade,
      section: section,
      year: year
    }).populate({
      path: 'student',
      select: 'firstName middleName lastName birthDate age gender'
      
    }).populate({
      path: 'assessments',
      match: { year: year },
      select: 'totalScore course year semester grade',
      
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
    const { enrollmentId } = req.params;
    const settings = await Setting.findOne();
        const semester = settings.semester;
        const year = settings.calendarYear;

  try {
    const enrollment = await Enrollment.findById(enrollmentId)
    .populate({
      path: 'assessments',
      match: { year: year },
      
    })
    .exec();

 
 
    // const assessments = student.assessments.filter(assessment => assessment.year === year);
    const assessments = enrollment.assessments

    const firstAssessments = assessments.filter(assessment => assessment.semester === 'First');
    const secondAssessments = assessments.filter(assessment => assessment.semester === 'Second');
  

    
let assessment 
if(semester==='First'){
  assessment=firstAssessments
}else{
  assessment=secondAssessments
}
   

   

  
const studentResponse= {
  ...enrollment.toObject(),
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
    const settings = await Setting.findOne();
    const currentSemester = settings.semester;
  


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
    const secondSemesterRank = currentSemester ==='Second'? findRank(secondSemesterRanked, studentId):0;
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
    const {grade,section}=req.query
    const settings = await Setting.findOne();
    const year = settings.calendarYear;
    try {
      // const students = await Student.find({
      //   grade: { $in: grades },
      //   section: { $in: sections }
      // });
      const students = await Enrollment.find({
        grade: grade,
        section: section,
        year: year
        
      }).populate('student').exec();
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

export const modifyStudent = asyncError(
  async (req: Request, res: Response) => {
    const studentId=req.params.id
    // const data=req.body
    const { firstName, middleName, lastName, birthDate,gender,section,stream,grade,motherFirstName,motherLastName,motherMiddleName,nationality,country, city,subCity,woreda, parentFirstName,parentMiddleName,parentLastName,parentBirthDate,parentGender,maritalStatus,profession,parentEmail,parentPhone,parentNationality,parentCity,parentSubCity,parentWoreda} = req.body

  const data=  {
      firstName: firstName,
      middleName: middleName,
      lastName: lastName,
      motherFirstName: motherFirstName,
      motherMiddleName: motherMiddleName,
      motherLastName: motherLastName,
      birthDate: birthDate,
      nationality,
      address:{
          country:country,
          city:city,
          subCity:subCity,
          woreda:woreda

      },
      gender: gender,
      parentInfo: {
          parentFirstName: parentFirstName,
          parentMiddleName: parentMiddleName,
          parentLastName: parentLastName,
          parentBirthDate: parentBirthDate,
          parentGender: parentGender,
          maritalStatus: maritalStatus,
          parentEmail: parentEmail,
          parentPhone: parentPhone,
          profession:profession,
          parentNationality: parentNationality,
          parentCity: parentCity,
          parentSubCity: parentSubCity,
          parentWoreda: parentWoreda,
          
        },
    
      
      
    }



    const updatedStudent=await Student.findByIdAndUpdate(studentId,data)
    
    res.status(201).json({
      status:' success',
      data:updatedStudent
    })
  }
)

export const modifyStudentPaymentStatus = asyncError(
  async (req: Request, res: Response) => {
    const studentId=req.params.id
    const data=req.body

  



    const updatedStudent=await Student.findByIdAndUpdate(studentId,data)
    
    res.status(201).json({
      status:' success',
      data:updatedStudent
    })
  }
)
    
export const getStudent = asyncError(
  async (req: Request, res: Response) => {
    const studentId=req.params.id
    const {currentYear} =await  accessSettings()
    // const studentData=await Student.findById(studentId)
    const enrollment = await Enrollment.findOne({ student: studentId,year:currentYear }).select('grade section').populate("student").exec();
  

    const studentData= {...enrollment.student.toObject(),grade:enrollment.grade,section:enrollment.section,enrollmentId:enrollment._id};
    
    res.status(201).json(studentData)
  }
)