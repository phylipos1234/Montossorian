import { Schema, model } from 'mongoose';
import { User } from './userModel';


// Define the Section interface
interface Section {
  name: string;
  totalStudents: number;
  homeroom?: Schema.Types.ObjectId; // Add teacher field
}

// Define the Grade interface
interface Grade extends Document {
  grade: number;
  sections: Section[];
  courses: Schema.Types.ObjectId[];
  assignTeacherToSection(sectionId: string, teacherId: string): Promise<void>;
  addStudent(studentId: string): Promise<void>;
}

// Grade Schema
const gradeSchema = new Schema<Grade>({
    grade: {
      type: Number,
      required: true,
      unique: true,
    },
    sections: [
      {
        name: {
          type: String,
          required: true,
        },
        homeroom: {
          type: Schema.Types.ObjectId,
          ref: 'User',
        },
        totalStudents: {
          type: Number,
          required: true,
          default: 0,
        },
      },
    ],
    courses: [
      {
        type: Schema.Types.ObjectId,
        ref: 'Course',
      },
    ],
  }, {
    timestamps: true,
  });
  
  // Pre-save middleware to initialize the first section
  gradeSchema.pre('save', function (next) {
    if (this.isNew) {
      this.sections.push({
        name: 'A',
        
        totalStudents: 0,
      });
    }
    next();
  });
  
  // Method to add a student and handle section creation
  gradeSchema.methods.addStudent = async function (studentId: string) {
    const lastSection = this.sections[this.sections.length - 1];
    // let sectionToUpdate;
  
    if (lastSection.totalStudents < 40) {
      lastSection.totalStudents += 1;
      // sectionToUpdate = lastSection;
    } else {
      const newSectionName = String.fromCharCode(lastSection.name.charCodeAt(0) + 1);
      const newSection = {
        name: newSectionName,
        homeroom: null, 
        totalStudents: 1,
      };
      this.sections.push(newSection);
      // sectionToUpdate = newSection;
    }
  
    await this.save();
  
    // Update the student's section field
  //  await Student.findByIdAndUpdate(studentId, { section: sectionToUpdate.name });
    
  };
  

  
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
    type: Number,
    required: true
  },
  section: {
    type: String,
    required: true
  },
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
    grade: {
        type: Number,
        
        required: true
    },
    
}, {
    timestamps: true
});



courseSchema.index({ name: 1, grade: 1 }, { unique: true });

const Course = model('Course', courseSchema);
const Grade = model('Grade', gradeSchema);
const Enrollment = model('Enrollment',enrollment);

export { Course, Grade, Enrollment };
