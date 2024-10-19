import { Schema, model } from 'mongoose';
import { IsEmail, IsNotEmpty } from 'class-validator';
import { hash, compare } from 'bcrypt'


const studentSchema = new Schema({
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
    required: [true, 'please provide last name'],
  },
  userName: {
    type: String,
    required: [true, 'please provide user name'],
  },
  email: {
    type: String,
    
    unique: true,
    lowercase: true,
    
  },
  phone: {
    type: String,
    
    unique: true,
   
  },
  birthDate: {
    type: Date,
    required: [true, 'please provide your birth date'],
  },
  gender: {
    type: String,
    required: [true, 'please provide your gender'],
    enum: ['Male', 'Female'],
  },
  grade: {
    type: Number,
    required: [true, 'please provide your grade'],
  },
  section:{
    type: String,
    default: 'A',
    
  },
  assessments: [{
    type: Schema.Types.ObjectId,
    ref: 'Assessment',
  }],
  
  remarks:[{
    type: Schema.Types.ObjectId,
    ref: 'Enrollment',
    
  }],
  
  status:{
    type: String,
    default: 'pending',
    enum: ['pending', 'approved', 'rejected'],
  },

  motherFirstName: {
    type: String,
    required: [true, 'please provide mother first name'],
  },
    motherMiddleName: {
        type: String,
        required: [true, 'please provide mother middle name'],
    },
    motherLastName: {
        type: String,
        required: [true, 'please provide mother last name'],
    },
    nationality:{
        type:String,
        required: [true, 'please provide mother last name'],

    },
    birthPlace:{
        country: {
            type: String,
            required: [true, 'please provide your country'],
        },
        city: {
            type: String,
            required: [true, 'please provide your city'],
        },
        subCity: {
            type: String,
            required: [true, 'please provide your sub-city'],
        },
        woreda: {
            type: String,
            required: [true, 'please provide your woreda'],
        },
    },
    currentAddress:{
        
        city: {
            type: String,
            required: [true, 'please provide your city'],
        },
        subCity: {
            type: String,
            required: [true, 'please provide your sub-city'],
        },
        woreda: {
            type: String,
            required: [true, 'please provide your woreda'],
        },
    },
  
  transferCertificate: {
    type: String,
   
  },
  reportCard: {
    type: String,
   
  },
  profilePicture: {
    type: String,
   
  },
  role:{
    type: String,
    default: 'student',
  },
    hasChangedPassword: {
        type: Boolean,
        default: false,
    },
    tempPassword: {
        type: String,
        select: false,
    },
  
password:{
        type: String,
        required: [true, 'please provide password'],
    },
  parentInfo: {
    parentFirstName: {
      type: String,
      required: [true, 'please provide parent first name'],
    },
    parentMiddleName: {
      type: String,
      required: [true, 'please provide parent middle name'],
    },
    parentLastName: {
      type: String,
      required: [true, 'please provide parent last name'],
    },
    parentBirthDate: {
      type: Date,
      required: [true, 'please provide parent birth date'],
    },
    parentGender: {
      type: String,
      required: [true, 'please provide parent gender'],
      enum: ['Male', 'Female'],
    },
    maritalStatus: {
      type: String,
      required: [true, 'please provide marital status'],
    },
    parentEmail: {
      type: String,
      required: [true, 'please provide parent email'],
      validate: [IsEmail, 'Please provide a valid email'],
    },
    parentPhone: {
      type: String,
      required: [true, 'please provide parent phone number'],
      validate: [IsNotEmpty, 'Please provide a valid phone number'],
    },
    parentNationality: {
      type: String,
      required: [true, 'please provide parent nationality'],
    },
    parentCity: {
      type: String,
      required: [true, 'please provide parent city'],
    },
    parentSubCity: {
      type: String,
      required: [true, 'please provide parent sub-city'],
    },
    parentWoreda: {
      type: String,
      required: [true, 'please provide parent woreda'],
    },
    parentProfilePicture: {
      type: String,
      
    },
  },


  
  
});


studentSchema.virtual('age').get(function() {
  return new Date().getFullYear() - this.birthDate.getFullYear();
})

studentSchema.set('toJSON', { virtuals: true });
studentSchema.set('toObject', { virtuals: true });

studentSchema.pre('save', async function (next) {
    if (!this.isModified('password')) return next()
  
    this.password = await hash(this.password, 12)
  
    
    next()
  })

  studentSchema.methods.correctPassword = async function (
    candidatePassword: string,
    userPassword: string,
  ) {
    return await compare(candidatePassword, userPassword)
  }







  



const Student = model('Student', studentSchema);

export default Student;