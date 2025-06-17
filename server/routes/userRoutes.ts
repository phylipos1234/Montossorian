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
userRoute.put('/update-user/:id', updateUser)
userRoute.post('/assign-teacher', assignTeacher)
userRoute.put('/deassign-teacher', removeClassFromTeacher)
userRoute.put('/assign-homeroom-section', assignHomeroomTeacher)
userRoute.post('/signin', signin)
userRoute.get('/verify/:token', verification)
userRoute.get('/logout', logout)
userRoute.patch('/updatemypassword', protect, updatePassword)
userRoute.post('/forget-password', forgotPassword)
userRoute.patch('/reset-password/:token', resetPassword)

userRoute.get('/me', protect, getMe, getUser)
userRoute.put('/profile/change-password', protect,getMe, changePassword)

userRoute.patch('/updateme', protect, getMe, updateUser)

userRoute
  .route('/uploadphoto')
  .patch(protect, getMe, uploadUserPhoto, resizeUserPhoto, updateUser)

userRoute
  .route('/:id')
  .all(protect)
  .get(getUser)
  

export default userRoute
