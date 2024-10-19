import  { model, Schema } from "mongoose";


const oneWeekFromNow = new Date();
oneWeekFromNow.setDate(oneWeekFromNow.getDate() + 7);




const settingSchema=new Schema({
    calendarYear:{
        type: Number,
        default: 2016,
    },
    semester:{
        type: String,
        default: 'First',
        enum: ['First', 'Second'],
    },
    registrationStatus:{
        type: String,
        default: 'Closed',
        enum: ['Open', 'Closed'],
    },
    registrationStartDate:{
        type: Date,
        default: new Date(),
    },
    registrationEndDate:{
        type: Date,
        default: oneWeekFromNow,
    },
    resultAddStatus:{
        type: String,
        default: 'Closed',
        enum: ['Open', 'Closed'],
    },
   resultAddStartDate:{
        type: Date,
        default: new Date(),
    },
   resultAddEndDate:{
        type: Date,
        default: oneWeekFromNow,
    },
   
    
    
    
})


const Setting = model('Setting', settingSchema);

export async function updateCalendarYear() {
    try {
      const currentYear = new Date().getFullYear();
      const currentTime = new Date();
  
      // Check if today is after September 9th
      if (currentTime.getMonth() >= 8 && currentTime.getDate() >= 9) {
        // Update all documents
        await model('Setting').updateMany({}, { $set: { calendarYear: currentYear + 1 } });
        console.log(`Updated calendar year to ${currentYear + 1}`);
      } else {
        console.log(`Not updating yet. Current month/day: ${currentTime.getMonth()}/${currentTime.getDate()}`);
      }
    } catch (error) {
      console.error('Error updating calendar year:', error);
    }
  }





export default Setting;