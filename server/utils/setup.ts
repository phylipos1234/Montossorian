import { User } from "../models/userModel";
import Setting from "../models/settingModel";
import { Grade } from "../models/courseModel";

export async function createDefaultSettings() {
    try {
      const defaultSettings = new Setting({
        calendarYear: 2017,
        semester: 'First',
        registrationStatus: 'Closed',
        registrationStartDate: new Date(),
        registrationEndDate: new Date(new Date().getTime() + 7 * 24 * 60 * 60 * 1000),
        resultAddStatus: 'Closed',
        resultAddStartDate: new Date(),
        resultAddEndDate: new Date(new Date().getTime() + 7 * 24 * 60 * 60 * 1000),
      });
        // Check if settings already exist
        const existingSettings = await Setting.findOne();
        if (existingSettings) {
            console.log('Default settings already exist');
            return;
            }
  
      await defaultSettings.save();
      console.log('Default settings created successfully');
    } catch (error) {
      console.error('Error creating default settings:', error);
    }
  }


  export async function createSuperAdmin()  {
    const existing = await User.findOne({ role: 'superAdmin' })
    if (existing) {
      console.log('👤 SuperAdmin already exists.')
      return
    }
  
  
    const superAdmin = new User({
      firstName: 'Super',
      middleName: 'Admin',
      userName:'admin',
      email: 'admin@example.com',
      password: 'admin1234',
      tempPassword:'admin1234',
      role: 'superAdmin',
      gender:'Male',
      phone:"+251974020202",
    })
  
    await superAdmin.save()
    console.log('✅ SuperAdmin user created.')
  }

  export async function createAllGrades(year = 2017) {
    try {

    const grades = ['kg-1','kg-2','kg-3', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'];
    // Loop through each grade and create it if it doesn't exist
    const allPromises = Promise.all(
        grades.map(async (grade) => {
        //    check if the grade already exists
        const existingGrade = await Grade.findOne({ grade,year });
        if (!existingGrade) {
            const newGrade = new Grade({
                 grade,
                 year:year,
                categories: [
                    {
                        name:'Final Exam',
                        percentage: 40,
                        isFinal: true,
                    }
                ],
                courses: [
                    
                ]
                
             });
            await newGrade.save();
            console.log(`Grade ${grade} created successfully.`);
        }
        })
    );
    await allPromises;
        
    } catch (error) {
        
    }

  }