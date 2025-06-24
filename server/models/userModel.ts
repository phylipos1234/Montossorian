import { Schema, model } from 'mongoose'
import { IsEmail, IsNotEmpty } from 'class-validator'
import { hash, compare } from 'bcrypt'
import crypto from 'crypto'

const userSchema: Schema = new Schema({
  firstName: {
    type: String,
    required: [true, 'please provide first name'],
  },
  middleName: {
    type: String,
    required: [true, 'please provide middle name'],
  },
  lastName: {
    type: String,
  },
  userName: {
    type: String,
    required: [true, 'please provide user name'],
  },
  status:{
    type:String,
    default:'active'
  },

  email: {
    type: String,
    required: [true, 'please provide an email'],
    unique: true,
    lowercase: true,
    validate: [IsEmail, 'Please provide a valid email'],
  },
  phone:{
    type: String,
    required: [true, 'please provide a phone number'],
    unique: true,
  },
  age: {
    type: Number,
    
  },
  gender:{
   
    type: String,
    required: [true, 'please provide your gender'],
    enum: ['Male','Female'],
    
    
  },
  classes: [
    {
      grade:String,
      section:String,
      subject:{
        type:Schema.Types.ObjectId,
        ref:'Course'
      },
    }

  ],
  isHomeRoom:{
    type:Boolean,
    default:false
  },
  homeroomFor:Object,
  hasChangedPassword: {
    type: Boolean,
    default: false,
  },
  tempPassword: {
    type: String,
    select: false, 
  },
  
  password: {
    type: String,
   

    select: false,
  },
  role: {
    type: String,
    default: 'student',
    enum: ['student',  'teacher', 'admin','superAdmin','registrar'],
  },
  adminGrades:[],
  
  
  passwordChangedAt: Date,
  passwordResetToken: String,
  passwordResetOtp: String,
  passwordResetExpires: Date,

  
})

userSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next()

  this.password = await hash(this.password, 12)

  
  next()
})

userSchema.methods.correctPassword = async function (
  candidatePassword: string,
  userPassword: string,
) {
  return await compare(candidatePassword, userPassword)
}

userSchema.methods.changedPasswordAfter = function (
  JWTTimestamp: number,
): boolean {
  if (this.passwordChangedAt) {
    const changedTimestamp = parseInt(
      (this.passwordChangedAt.getTime() / 1000).toString(),
      10,
    )
    return JWTTimestamp < changedTimestamp
  }

  return false
}

userSchema.methods.createPasswordResetToken = function () {
  const resetToken = crypto.randomBytes(32).toString('hex')

  this.passwordResetToken = crypto
    .createHash('sha256')
    .update(resetToken)
    .digest('hex')
  this.passwordResetExpires = Date.now() + 60 * 60 * 1000

  return resetToken
}

userSchema.methods.createPasswordResetOtp = function () {
  // Generate 6-digit numeric OTP
  const otp = Math.floor(100000 + Math.random() * 900000).toString()

  // Hash the OTP before storing it in the DB for security
  this.passwordResetOtp = crypto
    .createHash('sha256')
    .update(otp)
    .digest('hex')

  // Set expiry time (e.g., 10 minutes)
  this.passwordResetExpires = Date.now() + 10 * 60 * 1000

  return otp 
}

const UserModel = model('User', userSchema)

export { UserModel as User }
