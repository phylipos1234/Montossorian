"use client";
import React, { useState, useEffect, use } from "react";
import { useRouter } from "next/navigation";
import {
  BookOpen,
  Users,
  UserPlus,
  Home,
  ChevronLeft,
  ClipboardList,
  Bookmark,
  User,
  Settings,
  FileText
} from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import GradeDetailsCard from "@/components/grades/GradeDetailCard";
import GradeAssesments from "@/components/grades/GradeAssesments";
import GradeStudents from "@/components/grades/GradeStudents";
import GradeCourses from "@/components/grades/GradeCourses";
import { CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import axios from "axios";
import LoadingScreen from "@/components/LoadingScreen";

const GradesDashboard = ({ params }) => {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState("assessments");
  const [selectedGrade, setSelectedGrade] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(false);

  const { id } = use(params);

  const getGradeDetails = async () => {
    try {
      const response = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/courses/grades/grade/${id}`, {
        withCredentials: true
      });
      const data = response.data.data;
      setSelectedGrade(data);
      setIsLoading(false);
    } catch (error) {
      setIsLoading(false);
      setError(true);
    }
  };

  useEffect(() => {
    getGradeDetails();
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
            onClick={() => router.push('/portal/admin/grades')}
            className="flex items-center gap-2 text-blue-600 hover:text-blue-800"
          >
            <ChevronLeft className="h-5 w-5" />
            <span>Back to Grades</span>
          </Button>
          
          <Badge variant="outline" className="px-3 py-1 text-sm">
            {selectedGrade?.grade?.level || 'Grade Level'}
          </Badge>
        </div>

        <div className="flex flex-col space-y-2">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-blue-50">
              <Home className="h-6 w-6 text-blue-600" />
            </div>
            <CardTitle className="text-2xl md:text-3xl font-bold text-gray-800">
              {selectedGrade?.grade?.name || 'Grade Details'}
            </CardTitle>
          </div>
          <p className="text-sm text-gray-500 ml-[52px]">
            Manage assessments, courses, and students for this grade
          </p>
        </div>
      </div>

      {/* Grade Summary Card */}
      <div className="mb-6">
        <GradeDetailsCard
          grade={selectedGrade}
          onEdit={() => console.log("Edit Grade")}
          onAddAssessment={() => console.log("Add Assessment")}
          readOnly={false}
        />
      </div>

      {/* Main Content with Enhanced Tabs */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="w-full grid grid-cols-3 h-14 bg-gray-50 rounded-none border-b">
            <TabsTrigger 
              value="assessments"
              className="flex-col h-full py-2 data-[state=active]:shadow-none"
            >
              <div className={`flex items-center gap-2 ${activeTab === 'assessments' ? 'text-blue-600' : 'text-gray-500'}`}>
                <ClipboardList className="h-5 w-5" />
                <span>Assessments</span>
              </div>
              {activeTab === 'assessments' && (
                <div className="h-1 w-full bg-blue-600 mt-1 rounded-t-full" />
              )}
            </TabsTrigger>
            
            <TabsTrigger 
              value="courses"
              className="flex-col h-full py-2 data-[state=active]:shadow-none"
            >
              <div className={`flex items-center gap-2 ${activeTab === 'courses' ? 'text-blue-600' : 'text-gray-500'}`}>
                <Bookmark className="h-5 w-5" />
                <span>Courses</span>
              </div>
              {activeTab === 'courses' && (
                <div className="h-1 w-full bg-blue-600 mt-1 rounded-t-full" />
              )}
            </TabsTrigger>
            
            <TabsTrigger 
              value="students"
              className="flex-col h-full py-2 data-[state=active]:shadow-none"
            >
              <div className={`flex items-center gap-2 ${activeTab === 'students' ? 'text-blue-600' : 'text-gray-500'}`}>
                <User className="h-5 w-5" />
                <span>Students</span>
              </div>
              {activeTab === 'students' && (
                <div className="h-1 w-full bg-blue-600 mt-1 rounded-t-full" />
              )}
            </TabsTrigger>
            
            {/* <TabsTrigger 
              value="settings"
              className="flex-col h-full py-2 data-[state=active]:shadow-none"
            >
              <div className={`flex items-center gap-2 ${activeTab === 'settings' ? 'text-blue-600' : 'text-gray-500'}`}>
                <Settings className="h-5 w-5" />
                <span>Settings</span>
              </div>
              {activeTab === 'settings' && (
                <div className="h-1 w-full bg-blue-600 mt-1 rounded-t-full" />
              )}
            </TabsTrigger> */}
          </TabsList>

          {/* Tab Contents */}
          <div className="p-4 md:p-6">
            <TabsContent value="assessments">
              <GradeAssesments selectedGrade={selectedGrade?.grade} />
            </TabsContent>
            
            <TabsContent value="courses">
              <GradeCourses gradeSelected={selectedGrade?.grade} />
            </TabsContent>

            <TabsContent value="students">
              <GradeStudents gradeSelected={selectedGrade?.grade} />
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

export default GradesDashboard;