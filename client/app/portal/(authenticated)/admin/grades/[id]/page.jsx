"use client";
import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import {
  LayoutDashboard,
  BookOpen,
  Users,
  UserPlus,
  Home,
} from "lucide-react";



import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";


import GradeDetailsCard from "@/components/grades/GradeDetailCard";
import GradeAssesments from "@/components/grades/GradeAssesments";
import GradeStudents from "@/components/grades/GradeStudents";
import GradeCourses from "@/components/grades/GradeCourses";
import { CardTitle } from "@/components/ui/card";

const GradesDashboard = () => {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState("assesments");
  const [grades, setGrades] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [isAddGradeOpen, setIsAddGradeOpen] = useState(false);
  const [isAddCourseOpen, setIsAddCourseOpen] = useState(false);
  const [selectedGrade, setSelectedGrade] = useState( {
    name: "Grade 2",
    level: "G2",
    passingScore: 75,
    homeroomTeacher: "Lisa Wong",
    studentCount: 32,
    averageScore: 85.5,
    promotionRate: 92,
    topCourse: "Mathematics",
    topCourseScore: 91.2,
    assessments: [
      { id: "1", name: "Midterm", weight: 40 },
      { id: "2", name: "Final", weight: 60 },
    ],
    courses: [
        { id: "c1", name: "Basic Math", teacher: "Michael Chen" },
        { id: "c2", name: "Language Arts", teacher: "Emily Rodriguez" },
      ],
  });

  // Sample data - replace with your API calls
  useEffect(() => {
    // Fetch grades data
    const sampleGrades = [
      {
        id: "1",
        name: "Kindergarten",
        level: "KG-1",
        passingScore: 70,
        studentCount: 24,
        homeroomTeacher: "Sarah Johnson",
        courses: [
          { id: "c1", name: "Basic Math", teacher: "Michael Chen" },
          { id: "c2", name: "Language Arts", teacher: "Emily Rodriguez" },
        ],
        assessments: [
          { id: "a1", name: "Midterm Exam", weight: 30 },
          { id: "a2", name: "Final Exam", weight: 40 },
        ],
      },
      {
        id: "2",
        name: "Grade 1",
        level: "G1",
        passingScore: 75,
        studentCount: 28,
        homeroomTeacher: "David Kim",
        courses: [
          { id: "c3", name: "Mathematics", teacher: "Michael Chen" },
          { id: "c4", name: "English", teacher: "Lisa Wong" },
        ],
        assessments: [
          { id: "a3", name: "Quarterly Test", weight: 25 },
          { id: "a4", name: "Final Project", weight: 35 },
        ],
      },
    ];
    setGrades(sampleGrades);
  }, []);

  const filteredGrades = grades.filter((grade) =>
    grade.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    grade.level.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleGradeSelect = (grade) => {
    setSelectedGrade(grade);
    setActiveTab("details");
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4">
         <div className="flex flex-col space-y-2">
          <div className="flex items-center gap-2">
            <Home className="h-6 w-6 text-blue-600" />
            <CardTitle className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-blue-800">
            Grades Management
            </CardTitle>
          </div>
          <p className="text-sm text-gray-500">
            Manage and view gades
          </p>
        </div>
     

      <GradeDetailsCard
  grade={selectedGrade}
  onEdit={() => console.log("Edit Grade")}
  onAddAssessment={() => console.log("Add Assessment")}
  readOnly={false}
/>


      {/* Main Content */}
      <main className=" px-4 py-6 sm:px-6 lg:px-8">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            
            <TabsTrigger value="assesments" >
              <BookOpen className="h-4 w-4 mr-2" />
              Assesments
            </TabsTrigger>
            <TabsTrigger value="courses" >
              <UserPlus className="h-4 w-4 mr-2" />
              Courses
            </TabsTrigger>
            <TabsTrigger value="students" >
              <Users className="h-4 w-4 mr-2" />
              Students
            </TabsTrigger>
           
          </TabsList>

        

          <TabsContent value="assesments">
            <GradeAssesments />
          </TabsContent>
         
          <TabsContent value="courses">
            <GradeCourses />
          </TabsContent>

          {/* Students Tab */}
          <TabsContent value="students">
            <GradeStudents />
          </TabsContent>
        

         
        </Tabs>
      </main>
    </div>
  );
};

export default GradesDashboard;