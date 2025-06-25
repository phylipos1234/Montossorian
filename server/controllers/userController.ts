import multer from 'multer'
import sharp from 'sharp'
import asyncError from '../utils/asyncError'
import { User } from '../models/userModel'

import { Request, Response, NextFunction } from 'express'
import AppError from '../utils/appError'
import Student from '../models/studentModel'
import { Enrollment } from '../models/courseModel'
import Setting from '../models/settingModel'
import { sendActivateEmail, sendDeActivateEmail, sendEmail } from '../utils/emial'

const multerStorage = multer.memoryStorage()

const multerFilter = (
  req: Request,
  file: Express.Multer.File,
  cb: multer.FileFilterCallback,
) => {
  if (file.mimetype.startsWith('image')) {
    cb(null, true)
  } else {
    cb(
      new AppError(
        'Not an image! Please upload only images.',
        400,
      ) as unknown as null,
      false,
    )
  }
}

const upload = multer({
  storage: multerStorage,
  fileFilter: multerFilter,
})

export const uploadUserPhoto = upload.single('photo')

export const getMe = asyncError(
  async (req: Request, res: Response, next: NextFunction) => {
    req.params.id = (req as any).user._id
    req.params.role= (req as any).user.role
    next()
  },
)

export const resizeUserPhoto = asyncError(
  async (req: Request, res: Response, next: NextFunction) => {
    if (!req.file) return next()
    req.file.filename = `admin-${(req as any).user._id}-${Date.now()}.jpeg`

    await sharp(req.file.buffer)
      .resize(500, 500)
      .toFormat('jpeg')
      .jpeg({ quality: 90 })
      .toFile(`public/img/admins/${req.file.filename}`)

    next()
  },
)
export const getAllUsers = asyncError(
  async (req: Request, res: Response): Promise<void> => {

    const { role } = req.query

    const users = await User.find({ role: role }).populate({
      path: 'classes.subject',
      model: 'Course',
    }).exec();

    res.status(200).json({
      status: 'success',
      results: users.length,
      data: {
        users,
      },
    })
  },
)












export const findUserById = async (id: string) => {
  const settings = await Setting.findOne();
  const currentYear = settings.calendarYear;
  const currentSemester = settings.semester;
  const [ student,user] = await Promise.all([
    
    Student.findById(id).select('+password'),
     User.findById(id).populate({
      path: 'classes.subject',
      model: 'Course',
    })
  ]);

  if (user) {
    return user;
  } else if (student) {
    const enrollment = await Enrollment.findOne({ student: student._id,year:currentYear }).select('grade section').exec();
  

    return {...student.toObject(),grade:enrollment.grade,section:enrollment.section,enrollmentId:enrollment._id};
  } else {
    return null;
  }
};


export const getUser = asyncError(
  async (req: Request, res: Response, ): Promise<void> => {
    const user = await findUserById(req.params.id)
    // console.log("then get user  user is",user)
    res.status(200).json({
      status: 'success',
      data: {
        user,
      },
    })
  },

)

export const updateUser = asyncError(
  async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    if (req.body.password || req.body.passwordConfirm) {
      return next(
        new AppError(
          'This route is not for password updates. Please use /updateMyPassword.',
          400,
        ),
      )
    }

    if (req.file) req.body.photo = req.file.filename
    const updateUser = await User.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    })

    res.status(200).json({
      status: 'success',
      data: {
        user: updateUser,
      },
    })
  },
)
export const deleteUser = asyncError(
  async (req: Request, res: Response, ): Promise<void> => {
    await User.findByIdAndDelete(req.params.id)

    res.status(204).json({
      status: 'success',
      data: null,
    })
  },
)


export const updateUserStatus = asyncError(
  async (req: Request, res: Response, ): Promise<void> => {
    const {status}=req.body
 const user=   await User.findByIdAndUpdate(req.params.id,{
      status

    })


    if(status==='active'){
      sendActivateEmail({
        email:user.email,
        receiverName:`${user.firstName} ${user.middleName}`,
        subject:'Account  activated',
      })
    }else{
      sendDeActivateEmail({
        email:user.email,
        receiverName:`${user.firstName} ${user.middleName}`,
        subject:'Account deactivated',
      })
    }

    res.status(204).json({
      status: 'success',
      data: null,
    })
  },
)


export const changePassword = asyncError(
  async (req: Request, res: Response): Promise<void> => {
    const {newPassword}=req.body
    const {id,role}=req.params
    console.log("change password called for user with id",id,role)
    
  let existingUser =  null
  if(role==='student'){
    existingUser = await Student.findById(id).select('+tempPassword')
  }else{

    existingUser= await User.findById(id).select('+tempPassword')
  }
  if(!existingUser){
    throw new AppError('No user found with that id', 404)
  }

 

    existingUser.password=newPassword
    existingUser.hasChangedPassword=true
    await existingUser.save()
    res.cookie('token', '', {
      expires: new Date(0),
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
    });
    res.json({
      status: 'success',
      data: "user password changed",
    })

  
    
  },
)
