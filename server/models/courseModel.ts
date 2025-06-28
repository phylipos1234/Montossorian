import { Schema, model } from 'mongoose';
import { User } from './userModel';
import { categorySchema, ICategory } from './assessmentModel';


// Define the Section interface
interface Section {
  name: string;
  totalStudents: number;
  homeroom?: Schema.Types.ObjectId; // Add teacher field
}

// Define the Grade interface
// interface Grade extends Document {
//   grade: String;
//   year: Number;
//   courses: Schema.Types.ObjectId[];
//   assignTeacherToSection(sectionId: string, teacherId: string): Promise<void>;
//   addStudent(studentId: string): Promise<void>;
// }

interface Grade extends Document {
  grade: String; 
  year: Number;
  courses: Schema.Types.ObjectId[];
  categories: ICategory[];
  passingScroe:Number;
  
}

const gradeSchema = new Schema<Grade>({
grade:{
    type:String,
    required: true,
},
  year: {
    type: Number,
    required: true,
  },
  
  courses: [
    {
      type: Schema.Types.ObjectId,
      ref: 'Course',
    },
  ],

  categories: [categorySchema],
  passingScroe:{
    type:Number,
    defualt:50
  }
})


// const gradeSchema = new Schema<Grade>({
//     grade: {
//       type: String,
//       required: true,
//       unique: true,
//     },
    
//   }, 
//   {
//     timestamps: true,
//   });
  

  
 
  

  
  // Method to assign a teacher to a section

  gradeSchema.methods.assignTeacherToSection = async function (sectionId: string, teacherId: string) {
    const section = this.sections.id(sectionId);
    if (section) {
      section.homeroom = teacherId;
      await this.save();
      await User.findByIdAndUpdate(teacherId, { homeroomFor: sectionId, isHomeRoom: true });
    } else {
      throw new Error('Section not found');
    }
  };
  
 


// Adding index to semester
gradeSchema.index({ semester: 1 });














// Course Result Schema####################################################################


const enrollment = new Schema({
  student: {
    type: Schema.Types.ObjectId,
    ref: 'Student',
    required: true
  },
  year: {
    type: Number,
    required: true
  },
  grade: {
    type: String,
    required: true
  },
  section: {
    type: String,
    required: true
  },
  assessments: [{
    type: Schema.Types.ObjectId,
    ref: 'Assessment',
  }],
  firstSemester: {
    totalScore: {
      type: Number,
    },
    averageScore: {
      type: Number,
    },
    conduct: {
      type: String,
    },
    absentDays:{
      type: Number,
      default:0
    },
    remark: {
      type: String,
    }
  },
  secondSemester: {
    totalScore: {
      type: Number,
    },
    averageScore: {
      type: Number,
    },
    conduct: {
      type: String,
    },
    absentDays:{
      type: Number,
      default:0
    },
    remark: {
      type: String,
    }
  },
  average: {
    totalScore: {
      type: Number,
    },
    averageScore: {
      type: Number,
    },
  },
  status:{
    type: String,
    default:"Undetermined"
  },
  eligibility:{
    type: String,
    default:"Undetermined"
  }


 
}, {
  timestamps: true
});


















// Course Schema ####################################################################
const courseSchema = new Schema({
    name: {
        type: String,
        required: true,
        trim: true,
        
    },
    
    teacher: {
        type: Schema.Types.ObjectId,
        ref: 'User',
        
    },
    
    description: {
        type: String,
       
        
    },
    isDeleted:{
      type: Boolean,
      default:false
    },
    grade: {
        type: String,
        required: true
    },
    
    
}, {
    timestamps: true
});



courseSchema.index({ name: 1, grade: 1 }, { unique: true });

const Course = model('Course', courseSchema);
const Grade = model('Grade', gradeSchema);
// const GradeCourses = model('GradeCourses', gradeCoursesSchema);
const Enrollment = model('Enrollment',enrollment);

export { Course, Grade, Enrollment };
