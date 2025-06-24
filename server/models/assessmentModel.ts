import { Schema, model, Document, Types } from 'mongoose';



interface IAssessmentStructure extends Document {
    grade: number; // Grade level (1, 2, ..., 12)
   
    categories: ICategory[]; // Array of assessment categories
  }

  export interface ICategory {
    _id?: string;
    name: string;
    percentage: number; 
    isFinal?: boolean;
  }

  interface ICategoryScore {
    name: string; // Name of the category (must match structure)
    score: number; // Score given by the teacher
  }


  const categoryScoreSchema = new Schema<ICategoryScore>({
    name: { type: String, required: true },
    score: { type: Number, required: true },
    
  });


  export const categorySchema = new Schema<ICategory>({
    name: { type: String, required: true },
    percentage: { type: Number, required: true },
    isFinal: { type: Boolean, default: false }
  });

  // const assessmentStructureSchema = new Schema<IAssessmentStructure>({
  //   grade: { type: Number, required: true },
   
  //   categories: [categorySchema], 
  // });


  interface IAssessment extends Document {
    student: Types.ObjectId; 
    structure: Types.ObjectId;
    course: Types.ObjectId;
    grade: number;
    semester: string; 
    categoryScores: ICategoryScore[]; 
    totalScore: number; 
    
    year: number; 
    calculateScores: () => void;
  }



  
  const assessmentSchema = new Schema<IAssessment>({
    student: { type: Schema.Types.ObjectId, ref: 'Student', required: true },
    structure: { type: Schema.Types.ObjectId, ref: 'AssessmentStructure', required: true },
    course: {
      type: Schema.Types.ObjectId,
      ref: 'Course',
      required: true
  },
    semester: { type: String, required: true },
    year: { type: Number, required: true },
    grade: { type: Number, required: true },
    categoryScores: [categoryScoreSchema], 
    totalScore: { type: Number, required: true },
    
  });

  assessmentSchema.methods.calculateScores = function () {
    let otherScore = 0;
    let totalScore = 0;
  
    this.categoryScores.forEach(category => {
      if (category.name !== 'Other' && category.name !== 'Total') {
        if (category.name !== 'Final Exam') {
          otherScore += category.score;
        }
        totalScore += category.score;
      }
    });
  
    // Find existing 'Other' and 'Total' categories
    const otherCategory = this.categoryScores.find(category => category.name === 'Other');
    const totalCategory = this.categoryScores.find(category => category.name === 'Total');
  
    // Update or add 'Other' category
    if (otherCategory) {
      otherCategory.score = otherScore;
    } else {
      this.categoryScores.push({ name: 'Other', score: otherScore });
    }
  
    // Update or add 'Total' category
    if (totalCategory) {
      totalCategory.score = totalScore;
    } else {
      this.categoryScores.push({ name: 'Total', score: totalScore });
    }
  
    // Update the totalScore field
    this.totalScore = totalScore;
  };

// const AssessmentStructure = model<IAssessmentStructure>('AssessmentStructure', assessmentStructureSchema);
const Assessment = model<IAssessment>('Assessment', assessmentSchema);


export { Assessment };
