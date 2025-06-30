"use client";
import React, { useState, useEffect, use } from "react";
import { useRouter } from "next/navigation";
import {
  Home,
  ChevronLeft,
  ClipboardList,
  Bookmark,
  User,
  FileText
} from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import StudentGradeReport from '@/components/grade_report/StudentGradeReport';
import { CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import axios from "axios";
import LoadingScreen from "@/components/LoadingScreen";
import StudentSemesterReport from "@/components/grade_report/StudentSemesterReport";
import StudentProfileInfo from "@/components/grade_report/StudentProfileInfo";
import { useMediaQuery } from "react-responsive";

const StudentDetailsPage = ({ params }) => {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState("profile");
  const [student, setStudent] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(false);

  const { id } = use(params);

  const isMobile = useMediaQuery({ maxWidth: 640 })

  const getStudentDetails = async () => {
    try {
      const response = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/students/${id}`, {
        withCredentials: true
      });
      const data = response.data;
      console.log("the student data: ", data);
      setStudent(data);
      setIsLoading(false);
    } catch (error) {
      // setIsLoading(false);
      // setError(true);
    }
  };

  useEffect(() => {
    getStudentDetails();
  }, []);

  if (isLoading) {
    return <LoadingScreen />;
  }

  if (error) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-red-500">Error fetching grades. Please try again later.</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-6">
      {/* Header with Back Navigation */}
      <div className="flex flex-col space-y-4 mb-6">
        <div className="flex items-center justify-between">
          <Button 
            variant="ghost" 
            onClick={() => router.back()}
            className="flex items-center gap-2 text-blue-600 hover:text-blue-800"
          >
            <ChevronLeft className="h-5 w-5" />
            <span>Back to Students</span>
          </Button>
          
        
        </div>

      <div className="flex items-center">
      
        <div className="ml-6">
          <h1 className="text-2xl font-bold ">
            {student?.firstName} {student?.middleName} {student?.lastName}
          </h1>
          <p className=" text-green-800 mt-1">
            {student?.grade} • Section {student?.section}
          </p>
        </div>
 
    </div>

        <div className="flex flex-col space-y-2">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-blue-50">
              <Home className="h-6 w-6 text-blue-600" />
            </div>
            <CardTitle className="text-2xl md:text-3xl font-bold text-gray-800">
              {/* {selectedGrade?.grade?.name || 'Grade Details'} */}
            </CardTitle>
          </div>
          <p className="text-sm text-gray-500 ml-[52px]">
           Student Profile
          </p>
        </div>
      </div>

    

      {/* Main Content with Enhanced Tabs */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="w-full grid grid-cols-3 h-14 bg-gray-50 rounded-none border-b overflow-x-auto">
          <TabsTrigger 
              value="profile"
              className="flex-col h-full py-2 data-[state=active]:shadow-none"
            >
              <div className={`flex items-center gap-2 ${activeTab === 'profile' ? 'text-blue-600' : 'text-gray-500'}`}>
                <User className="h-5 w-5" />
                {!isMobile && <span>Student Profile</span>}
              </div>
              {activeTab === 'profile' && (
                <div className="h-1 w-full bg-blue-600 mt-1 rounded-t-full" />
              )}
            </TabsTrigger>

            <TabsTrigger 
              value="grade-report"
              className="flex-col h-full py-2 data-[state=active]:shadow-none"
            >
              <div className={`flex items-center gap-2 ${activeTab === 'grade-report' ? 'text-blue-600' : 'text-gray-500'}`}>
                <ClipboardList className="h-5 w-5" />
                {!isMobile && <span>Grade Report</span>}
              </div>
              {activeTab === 'grade-report' && (
                <div className="h-1 w-full bg-blue-600 mt-1 rounded-t-full" />
              )}
            </TabsTrigger>
            
            <TabsTrigger 
              value="semester-assessement"
              className="flex-col h-full py-2 data-[state=active]:shadow-none"
            >
              <div className={`flex items-center gap-2 ${activeTab === 'semester-assessement' ? 'text-blue-600' : 'text-gray-500'}`}>
                <Bookmark className="h-5 w-5" />
               {!isMobile && <span>Semester Assessement</span>}
              </div>
              {activeTab === 'semester-assessement' && (
                <div className="h-1 w-full bg-blue-600 mt-1 rounded-t-full" />
              )}
            </TabsTrigger>
            
            
            
            
          </TabsList>

          {/* Tab Contents */}
          <div className="p-4 md:p-6">
            <TabsContent value="grade-report">
              <StudentGradeReport user={student} />
            </TabsContent>
            
            <TabsContent value="semester-assessement">
              <StudentSemesterReport user={student} />
            </TabsContent>

            <TabsContent value="profile">
              <StudentProfileInfo student={student} />
            </TabsContent>
            
            <TabsContent value="settings">
              <div className="flex flex-col items-center justify-center py-12 space-y-4">
                <FileText className="h-12 w-12 text-gray-400" />
                <h3 className="text-lg font-medium">Grade Settings</h3>
                <p className="text-sm text-gray-500">Configure grade-level settings and requirements</p>
                <Button variant="outline">
                  Configure Settings
                </Button>
              </div>
            </TabsContent>
          </div>
        </Tabs>
      </div>
    </div>
  );
};

export default StudentDetailsPage;