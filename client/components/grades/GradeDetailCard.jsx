"use client";
import { Pencil, Plus } from "lucide-react";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";






const GradeDetailsCard= ({
  grade,
  onEdit,
  onAddAssessment,
  readOnly = false,
}) => {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-xl font-semibold">
            {grade.name} ({grade.level}) Details
          </CardTitle>
          {!readOnly && (
            <Button variant="outline" onClick={onEdit}>
              <Pencil className="h-4 w-4 mr-2" />
              Edit Grade
            </Button>
          )}
        </CardHeader>

        <CardContent className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-2 text-sm text-gray-800">
          {/* Basic Info */}
          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-gray-500">📘 Basic Information</h3>
            <div className="space-y-1">
              <p><span className="font-medium">Grade Level:</span> {grade.level}</p>
              <p><span className="font-medium">Passing Score:</span> {grade.passingScore}%</p>
              <p><span className="font-medium">Homeroom Teacher:</span> {grade.homeroomTeacher}</p>
              <p><span className="font-medium">Total Students:</span> {grade.studentCount}</p>
            </div>
          </div>

         
        
        </CardContent>
      </Card>
    </div>
  );
};

export default GradeDetailsCard;
