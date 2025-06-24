import Setting from "../models/settingModel";
/**
 * Retrieves the current settings from the database.
 * @returns {Promise<{currentYear: number, currentSemester: string}>} An object containing the current year and semester.
 * @throws {Error} If settings are not found.
 */

export const accessSettings = async (): Promise<any> => {
    const settings = await Setting.findOne();
    
    if (!settings) {
        throw new Error('Settings not found');
    }
    const currentYear = settings.calendarYear;
    const currentSemester = settings.semester;

   return {currentYear, currentSemester};
}