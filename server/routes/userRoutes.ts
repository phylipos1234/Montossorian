import express from 'express'
import {
  signup,
  signin,
  protect,
  restrictTo,
  verification,
  logout,
  updatePassword,
  forgotPassword,
  resetPassword,
  assignTeacher,
  signupUser,
} from '../middleware/authMiddleware'
import {
  deleteUser,
  getUser,
  getAllUsers,
  updateUser,
  uploadUserPhoto,
  resizeUserPhoto,
  getMe,
} from '../controllers/userController'
const userRoute = express.Router()

userRoute.post('/signup', signup)
userRoute.post('/add-user', signupUser)
userRoute.post('/assign-teacher', assignTeacher)
userRoute.post('/signin', signin)
userRoute.get('/verify/:token', verification)
userRoute.get('/logout', logout)
userRoute.patch('/updatemypassword', protect, updatePassword)
userRoute.post('/forget-password', forgotPassword)
userRoute.patch('/reset-password/:token', resetPassword)

userRoute.get('/me', protect, getMe, getUser)

userRoute.patch('/updateme', protect, getMe, updateUser)
userRoute.get('/',protect,getAllUsers)
userRoute
  .route('/uploadphoto')
  .patch(protect, getMe, uploadUserPhoto, resizeUserPhoto, updateUser)

userRoute
  .route('/:id')
  .all(protect)
  .get(getUser)
  .patch(restrictTo('owner'), updateUser)
  .delete(restrictTo('owner'), deleteUser)

export default userRoute
