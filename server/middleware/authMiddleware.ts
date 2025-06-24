// eslint-disable-next-line @typescript-eslint/ban-ts-comment
//@ts-nocheck
import { verify, sign } from 'jsonwebtoken'
import { Request, Response, NextFunction } from 'express'
import asyncError from '../utils/asyncError'
import AppError from '../utils/appError'
import { User } from '../models/userModel'
import { promisify } from 'util'
import crypto from 'crypto'
import sendEmail, { sendOtpEmail, sendPasswordEmail } from '../utils/emial'

import Student from '../models/studentModel'
import { findUserById } from '../controllers/userController'
import { Course } from '../models/courseModel'

const signToken = (id) => {
  return sign({ id }, process.env.JWT_SECRET, {
    expiresIn: '90d',
  })
}

const createAdmin = async()=>{
  const newUser = await User.create({
    firstName: 'admin',
    middleName: 'admin',
    lastName: 'admin',
    email: 'admin@gmail.com',
    phone: '123456789',
    birthDate: new Date(),
    gender:'Male',
    role: 'admin',
    userName: 'admin',
    password: 'admin1234',
})
}

// createAdmin()

const createSendToken = (
  user: any,
  statusCode: number,
  res: Response,
): void => {
  
    const token = signToken(user._id)
    const cookieOptions = {
      expires: new Date(
        Date.now() +
          parseInt(process.env.JWT_COOKIE_EXPIRES_IN) * 24 * 60 * 60 * 1000,
      ),
      httpOnly: true,
      secure: true,
      sameSite: 'None',
    }

    res.cookie('token', token, cookieOptions)

    user.password = undefined
    res.status(statusCode).json({
      status: 'success',
      data: {
        user,
      },
    })
  
}
function createUserName(firstName: string, lastName: string, lengthOfUsers: number): string {
  // Combine parts of the first and last names to form a base username
  const baseUsername = `${firstName.toLowerCase().substring(0, 3)}${lastName.toLowerCase().substring(0, 3)}`;

  // Generate a unique identifier based on the current number of users
  const uniqueIdentifier = lengthOfUsers + 1; // Assuming `lengthOfUsers` is zero-based index

  // Append the unique identifier to the base username
  return `${baseUsername}${uniqueIdentifier}`;
}

export const signup = asyncError(
  async (req: Request, res: Response, next: NextFunction) => {
    const lengthOfUsers = await User.countDocuments()
    
    
    const tempPassword = crypto.randomBytes(4).toString('hex')
    const newUser = await User.create({
      firstName: req.body.firstName,
      middleName: req.body.middleName,
      lastName: req.body.lastName,
     
      email: req.body.email,
      phone: req.body.phone,
      birthDate: req.body.birthDate,
      role: req.body.role,
      gender: req.body.gender,
      grade: req.body.grade,
      hasChangedPassword: false,
      tempPassword: tempPassword,
      password: tempPassword,
      userName:createUserName(req.body.firstName,req.body.lastName,lengthOfUsers),
      
      
    })

    res.status(201).json({
      status: 'success',
      data: {
        newUser,
      },
    })

    // const resetToken = newUser.createPasswordResetToken()
    // await newUser.save({ validateBeforeSave: false })

    // const verificationURL = `${process.env.FRONTEND_URL}/verify/${resetToken}`


   
  },
)


// signup teacher

export const signupUser = asyncError(
  async (req: Request, res: Response, next: NextFunction) => {
   
    const lengthOfUsers = await User.countDocuments()
    
    
    const tempPassword = crypto.randomBytes(4).toString('hex')
    const newUser = await User.create({
      firstName: req.body.firstName,
      middleName: req.body.middleName,
      lastName: req.body.lastName,
      gender: req.body.gender,
      email: req.body.email,
      phone: req.body.phone,
      age: req.body.age,
      role: req.body.role,
      adminGrades:req.body.adminGrades,
      hasChangedPassword: false,
      tempPassword: tempPassword,
      password: tempPassword,
      userName:createUserName(req.body.firstName,req.body.lastName,lengthOfUsers),
      
      
    })

    // const courses = req.body.classes
    // // update the teacher field in the course model
    // courses.forEach(async (course) => {
    //   await Course.findOneAndUpdate({name:course.subject}, { teacher: newUser._id })
    // })
    sendPasswordEmail({
      email: newUser.email,
      subject: 'Your account has been created',
      receiverName: newUser.firstName,
      message: {
        username: newUser.userName,
        password: tempPassword,
      },
    })

    res.status(201).json({
      status: 'success',
      data: {
        newUser,
      },
    })
  
  })


  // update user 

  export const updateUser = asyncError(
    async (req: Request, res: Response, next: NextFunction) => {
     
      const {id} = req.params
      const userData=req.body
      
      
      const updatedUser = await User.findByIdAndUpdate(id, userData)
  
     
      
  
      res.status(201).json({
        status: 'success',
        data: updatedUser
      })
    
    })

// assign courses to teacher

export const assignTeacher = asyncError(
  async (req: Request, res: Response) => {
    console.log("assign  teacher course ",req.body)
   const {classes,teacherId} =req.body
    
   
    
   try {
     // update the teacher field in the course model
   const result= await User.findOneAndUpdate({_id:teacherId}, { $push: { classes: { $each: classes } } })

   res.status(201).json({
     status: 'success',
     data: result
   })
    
   } catch (error) {
      console.log(error)
      throw new AppError('error occured', 400)
    
   }
  
  })


  // remove a class from teacher
export const removeClassFromTeacher = asyncError(
  async (req: Request, res: Response) => {
    console.log("remove teacher class", req.body);
    const { classId, teacherId } = req.body;

    try {
      // remove the class from the teacher's classes array
      const result = await User.findOneAndUpdate(
        { _id: teacherId },
        { $pull: { classes: { _id: classId } } },
        { new: true }
      );

      res.status(200).json({
        status: 'success',
        data: result,
      });
    } catch (error) {
      console.log(error);
      throw new AppError('error occurred', 400);
    }
  }
);


  // assign homerroom section to teacher

export const assignHomeroomTeacher = asyncError(
  async (req: Request, res: Response) => {
    
   const {isHomeRoom, sectionData,teacherId} =req.body
    
   
    
   try {
   const result= await User.findOneAndUpdate({_id:teacherId}, {
    isHomeRoom: isHomeRoom,
    homeroomFor: sectionData

    } )

   res.status(201).json({
     status: 'success',
     data: result
   })
    
   } catch (error) {
      console.log(error)
      throw new AppError('error occured', 400)
    
   }
  
  })












export const verification = asyncError(
  async (req: Request, res: Response, next: NextFunction) => {
    const hashedToken = crypto
      .createHash('sha256')
      .update(req.params.token)
      .digest('hex')

    const user = await User.findOne({
      passwordResetToken: hashedToken,
      passwordResetExpires: { $gt: Date.now() },
    })

    // 2) If the token has not expired, and there is a user, set the new password
    if (!user) {
      return next(new AppError('Token is invalid or has expired', 400))
    }

    
    user.passwordResetToken = undefined
    user.passwordResetExpires = undefined
    // await user.save({ validateBeforeSave: false })

    // if (user.approved) return createSendToken(user, 200, res)

    res.status(200).json({
      status: 'success',
      message:
        'you have signed up succesfully. once the owner approved, you can sign in',
    })
  },
)


 const findUser = async (userName: string) => {
  const [user, student] = await Promise.all([
    User.findOne({ userName }).select('+password'),
    Student.findOne({ userName }).select('+password'),
  ]);

  if (user) {
    return user;
  } else if (student) {
    return student;
  } else {
    return null; // or handle the case where no user is found
  }
};


export const signin = asyncError(
  async (req: Request, res: Response, next: NextFunction) => {
    const { userName, password } = req.body

    if (!userName || !password) {
      return next(new AppError('Please provide userName and password!', 400))
    }

    // const user = await User.findOne({ userName }).select('+password')
    const user = await findUser(userName)

    if (!user || !(await user.correctPassword(password, user.password))) {
      return next(new AppError('Incorrect userName or password', 401))
    }
    
    createSendToken(user, 200, res)
  },
)






export const protect = asyncError(
  async (req: Request, res: Response, next: NextFunction) => {
    
   
    let token
    if (
      req.headers.authorization &&
      req.headers.authorization.startsWith('Bearer')
    ) {
      token = req.headers.authorization.split(' ')[1]
    } else if (req.cookies && req.cookies.token) {
      token = req.cookies.token
    }

    if (!token) {
      return next(
        new AppError(
          'You are not logged in! Please log in to get access.',
          401,
        ),
      )
    }

    const decoded: any = await promisify(verify as any)(
      token,
      process.env.JWT_SECRET,
    )

    // 3) Check if the user still exists
    const currentUser = await findUserById(decoded.id)
    if (!currentUser) {
      return next(
        new AppError(
          'The user belonging to this token does no longer exist.',
          401,
        ),
      )
    }

    

    (req as any).user = currentUser
    next()
  },
)



export const restrictTo = (...roles: string[]) => {
  return (req: Request, res: Response, next: NextFunction) => {
    // roles ['admin', 'lead-guide']. role='user'
    if (!roles.includes((req as any).user.role)) {
      return next(
        new AppError('You do not have permission to perform this action', 403),
      )
    }

    next()
  }
}

export const forgotPassword = asyncError(
  async (req: Request, res: Response, next: NextFunction) => {
    // 1) Get user based on POSTed email
    const user = await User.findOne({ email: req.body.email })
    if (!user) {
      return next(
        new AppError('There is no user with this email address.', 404),
      )
    }

    // 2) Generate the random reset token
    const resetToken = user.createPasswordResetToken()
    // await user.save({ validateBeforeSave: false })

    // 3) Send it to the user's email
    const resetURL = `${process.env.FRONTEND_URL}/reset-password/${resetToken}`

    const message = `Forgot your password? Submit a PATCH request with your new password and passwordConfirm to: ${resetURL}.\nIf you didn't forget your password, please ignore this email!`

    try {
      await sendEmail({
        email: user.email,
        subject: 'Your password reset token (valid for an hour)',
        message,
      })

      res.status(200).json({
        status: 'success',
        message: `we have sent a verification token to ${req.body.email}`,
      })
    } catch (err) {
      user.passwordResetToken = undefined
      user.passwordResetExpires = undefined
      await user.save({ validateBeforeSave: false })

      return next(
        new AppError(
          'There was an error sending the email. Try again later!',
          500,
        ),
      )
    }
  },
)

export const sendOtp = asyncError(
  async (req: Request, res: Response, next: NextFunction) => {
    // 1) Find the user by email
    const user = await User.findOne({ email: req.body.email })
    if (!user) {
      return next(
        new AppError('No account found with that email address.', 404)
      )
    }

    // 2) Generate and store the OTP
    const resetOtp = user.createPasswordResetOtp()
    console.log("the generated otp is ",resetOtp)
   
    if(!resetOtp){
      return next(
        new AppError('Failed to generate OTP. Please try again later.', 500)
      )

    }
    await user.save({ validateBeforeSave: false })
    const message = ""

    try {
      await sendOtpEmail({
        email: user.email,
        resetOtp: resetOtp,
        subject: '🔐 Montossorian School - Your Password Reset OTP (Valid 10 Min)',
        receiverName: user.firstName + ' ' + user.middleName ,
        message,
      })

      res.status(200).json({
        status: 'success',
        message: `An OTP has been sent to ${req.body.email}. Please check your inbox.`,
      })
    } catch (err) {
      user.passwordResetOtp = undefined
      user.passwordResetExpires = undefined
      await user.save({ validateBeforeSave: false })

      return next(
        new AppError(
          'Failed to send the OTP email. Please try again later.',
          500
        )
      )
    }
  }
)


export const verifyOtp = asyncError(
  async (req: Request, res: Response, next: NextFunction) => {
    
    const {email,otp}=req.body

    const user = await User.findOne({ email})
    if (!user) {
      return next(
        new AppError('No account found with that email address.', 404)
      )
    }

    // 2) Check if the OTP is valid and not expired

    const hashedOtp = crypto
      .createHash('sha256')
      .update(otp)
      .digest('hex')
    if (
      !user.passwordResetOtp ||
      user.passwordResetOtp !== hashedOtp 
    ) {
      return next(
        new AppError('Invalid or expired OTP. Please try again.', 400)
      )
    }
    // 3) If valid, clear the OTP and expiration fields
    user.passwordResetOtp = undefined
    user.passwordResetExpires = undefined
    await user.save({ validateBeforeSave: false })
    // 4) Respond with success
    console.log("the otp is verified successfully")
    // You can now allow the user to reset their password or perform other actions
      res.status(200).json({
        status: 'success',
        message: `Otp has been verfified successfully`,
      })
     
    
  }
)

export const resetPassword = asyncError(
  async (req: Request, res: Response, next: NextFunction) => {
    // 1) Get user based on the token
   const {email,password} = req.body

    const user = await User.findOne({
     email 
    })

    // 2) If the token has not expired, and there is a user, set the new password
    if (!user) {
      return next(new AppError('No user found with this email', 400))
    }

    user.password = password
    user.passwordResetToken = undefined
    user.passwordResetExpires = undefined
    await user.save()

    res.status(200).json({
      status: 'success',
      message: `Password has been reseted successfully`,
    })

    // createSendToken(user, 200, res)
  },
)

export const updatePassword = asyncError(
  async (req: Request, res: Response, next: NextFunction) => {
    // 1) Get user from collection
    const user = await User.findById((req as any).user._id).select('+password')

    // 2) Check if POSTed current password is correct
    if (
      !(await user.correctPassword(req.body.currentPassword, user.password))
    ) {
      return next(new AppError('Your current password is wrong.', 401))
    }

    // 3) If so, update the password
    user.password = req.body.password
    user.confirmPassword = req.body.confirmPassword
    await user.save()
    // User.findByIdAndUpdate will NOT work as intended!

    // 4) Log the user in, send JWT
    createSendToken(user, 200, res)
  },
)

export const logout = (req: Request, res: Response): void => {
  res.cookie('token', '', {
    expires: new Date(0), // Set the expiration date to a past date
    httpOnly: true, // Ensure the cookie is only accessible by the web server
    secure: process.env.NODE_ENV === 'production', // Ensure the cookie is only sent over HTTPS in production
  });
  
  res.status(200).json({ status: 'success' });
}
