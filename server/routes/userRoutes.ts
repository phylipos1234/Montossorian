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
  assignHomeroomTeacher,
  removeClassFromTeacher,
  sendOtp,
  verifyOtp,
} from '../middleware/authMiddleware'
import {
  deleteUser,
  getUser,
  getAllUsers,
  updateUser,
  uploadUserPhoto,
  resizeUserPhoto,
  getMe,
  updateUserStatus,
  changePassword,
} from '../controllers/userController'
const userRoute = express.Router()
userRoute.get('/',protect,getAllUsers)
userRoute.delete('/:id',protect,deleteUser)
userRoute.put('/:id/status',protect,updateUserStatus)
userRoute.post('/signup', signup)
userRoute.post('/add-user', signupUser)
userRoute.put('/update-user/:id',protect,getMe, updateUser)
userRoute.post('/assign-teacher', assignTeacher)
userRoute.put('/deassign-teacher', removeClassFromTeacher)
userRoute.put('/assign-homeroom-section', assignHomeroomTeacher)
userRoute.post('/signin', signin)
userRoute.get('/verify/:token', verification)
userRoute.post('/verify-otp', verifyOtp)
userRoute.get('/logout', logout)
userRoute.patch('/updatemypassword', protect,getMe, updatePassword)
userRoute.post('/forget-password', forgotPassword)
userRoute.post('/send-otp', sendOtp)
userRoute.post('/reset-password', resetPassword)

userRoute.get('/me', protect, getMe, getUser)
// For changing the first time
userRoute.put('/profile/change-password', protect,getMe, changePassword)

// For updating anytime
// userRoute.put('/profile/update-password', protect,getMe, updatePassword)

userRoute.patch('/updateme', protect, getMe, updateUser)

userRoute
  .route('/uploadphoto')
  .patch(protect, getMe, uploadUserPhoto, resizeUserPhoto, updateUser)

userRoute
  .route('/:id')
  .all(protect)
  .get(getUser)
  

export default userRoute
