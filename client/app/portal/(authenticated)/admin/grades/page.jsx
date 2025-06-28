"use client";
import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import {
  Search,
  Users,
  BookOpen,
  GraduationCap,
  Gauge,
  ChevronRight,
  Home,
} from "lucide-react";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import GradeCard from "@/components/grades/GradeCard";

const AllGradesDashboard = () => {
  const router = useRouter();
  const [grades, setGrades] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  // Simulated data (replace with your actual API call)
  useEffect(() => {
    const sampleGrades = [
      {
        id: "1",
        name: "Kindergarten",
        level: "KG-1",
        studentCount: 24,
        homeroomTeacher: "Sarah Johnson",
        courses: 4,
        averageScore: undefined,
        attendanceRate: undefined,
        color: "bg-blue-100 text-blue-800",
      },
      {
        id: "2",
        name: "Grade 1",
        level: "G1",
        studentCount: 28,
        homeroomTeacher: "David Kim",
        courses: 5,
        averageScore: 82,
        attendanceRate: 96,
        color: "bg-green-100 text-green-800",
      },
      {
        id: "3",
        name: "Grade 2",
        level: "G2",
        studentCount: 32,
        homeroomTeacher: "Lisa Wong",
        courses: 6,
        averageScore: 85,
        attendanceRate: 95,
        color: "bg-purple-100 text-purple-800",
      },
    ];
    setGrades(sampleGrades);
  }, []);

  const filteredGrades = grades.filter((grade) =>
    grade.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    grade.level.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleGradeSelect = (grade) => {
    router.push(`/grades/${grade.id}`);
  };

  return (
    <div className="space-y-6 p-4">
      {/* Header */}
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

      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {filteredGrades.map((grade) => (
  <GradeCard
    key={grade.id}
    grade={grade}
    onClick={() => router.push(`grades/${grade.id}`)}
  />
))}
      </div>

      {/* Empty State */}
      {filteredGrades.length === 0 && (
        <div className="flex flex-col items-center justify-center py-16 space-y-4 text-center">
          <Gauge className="h-12 w-12 text-gray-400" />
          <h3 className="text-xl font-semibold">No grades found</h3>
          <p className="text-sm text-gray-500">Try a different search term.</p>
        </div>
      )}
    </div>
  );
};

export default AllGradesDashboard;
