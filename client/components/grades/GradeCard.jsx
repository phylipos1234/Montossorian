"use client";
import {
  Users,
  BookOpen,
  GraduationCap,
  ChevronRight,
  Home,
} from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";



const GradeCard= ({ grade, onClick }) => {
  return (
    <Card
      onClick={onClick}
      className="hover:shadow-xl transition-all duration-200 rounded-2xl border border-gray-200 cursor-pointer group"
    >
      <CardHeader className="pb-2">
        <div className="flex justify-between items-start">
          <div>
            <CardTitle className="text-xl font-semibold">{grade.grade}</CardTitle>
            <Badge className={`mt-2 ${grade.color}`}> Grade -{grade.grade}</Badge>
          </div>
          <ChevronRight className="h-5 w-5 text-gray-400 group-hover:text-primary" />
        </div>
      </CardHeader>

      <CardContent className="space-y-3 pt-1">
        <div className="flex items-center gap-3 text-sm text-gray-600">
          <Users className="h-5 w-5 text-blue-500" />
          <span>{grade.categories.length} Assessments</span>
        </div>
        <div className="flex items-center gap-3 text-sm text-gray-600">
          <BookOpen className="h-5 w-5 text-green-500" />
          <span>{grade.courses.length} Courses</span>
        </div>
        <div className="flex items-center gap-3 text-sm text-gray-600">
          <Home className="h-5 w-5 text-green-500" />
          <span>6 Sections</span>
        </div>

        <div>
          {/* <div className="flex justify-between text-sm text-gray-500 mb-1">
            <span>Average Score</span>
            <span className="font-medium">{grade.averageScore}%</span>
          </div> */}
          <Progress value={grade.averageScore} className="h-2" />
        </div>

        <div>
          {/* <div className="flex justify-between text-sm text-gray-500 mb-1">
            <span>Attendance</span>
            <span className="font-medium">{grade.attendanceRate}%</span>
          </div> */}
          {/* <Progress value={grade.attendanceRate} className="h-2" /> */}
        </div>
      </CardContent>

      <CardFooter className="border-t mt-3 pt-3 flex justify-between text-sm text-gray-500">
        <div className="flex items-center gap-2">
          <GraduationCap className="h-4 w-4 text-gray-400" />
          <span>{grade.year}</span>
        </div>
        <span className="text-primary font-medium">View Details</span>
      </CardFooter>
    </Card>
  );
};

export default GradeCard;
