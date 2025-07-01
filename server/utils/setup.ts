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
      userName:'superadmin18',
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
        const grades = ['kg-1', 'kg-2', 'kg-3', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'];
        
        const allPromises = Promise.all(
            grades.map(async (grade) => {
                // Check if the grade already exists
                const existingGrade = await Grade.findOne({ grade, year });
                if (!existingGrade) {
                    // Different categories for kindergarten vs other grades
                    const categories = grade.startsWith('kg-') 
                        ? [
                            // Kindergarten categories
                            { name: 'Class Participation', percentage: 30, isFinal: false },
                            { name: 'Activities', percentage: 30, isFinal: false },
                            { name: 'Projects', percentage: 20, isFinal: false },
                            { name: 'Final Assessment', percentage: 20, isFinal: true }
                        ]
                        : [
                            // Regular grades categories
                            { name: 'Class Activity', percentage: 20, isFinal: false },
                            { name: 'Homework', percentage: 10, isFinal: false },
                            { name: 'Quizzes', percentage: 15, isFinal: false },
                            { name: 'Midterm Exam', percentage: 15, isFinal: false },
                            { name: 'Final Exam', percentage: 40, isFinal: true }
                        ];

                    const newGrade = new Grade({
                        grade,
                        year: year,
                        categories: categories,
                        courses: []
                    });
                    
                    await newGrade.save();
                    console.log(`Grade ${grade} for year ${year} created successfully with default categories.`);
                } else {
                    console.log(`Grade ${grade} for year ${year} already exists.`);
                }
            })
        );
        
        await allPromises;
        console.log('All grades initialization completed.');
    } catch (error) {
        console.error('Error creating grades:', error);
        throw error; // Re-throw the error so it can be handled by the caller
    }
}