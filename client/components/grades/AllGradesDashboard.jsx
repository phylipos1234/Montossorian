"use client";
import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import {
  LayoutDashboard,
  BookOpen,
  Users,
  Settings,
  FileText,
  ChevronDown,
  Plus,
  Search,
  Filter,
  MoreVertical,
  Pencil,
  Trash2,
  UserPlus,
  ClipboardList
} from "lucide-react";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const AllGradesDashboard = () => {

    const router = useRouter();
    const [activeTab, setActiveTab] = useState("grades");
    const [grades, setGrades] = useState([]);
    const [searchTerm, setSearchTerm] = useState("");
    const [isAddGradeOpen, setIsAddGradeOpen] = useState(false);
    const [isAddCourseOpen, setIsAddCourseOpen] = useState(false);
    const [selectedGrade, setSelectedGrade] = useState(null);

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
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-lg font-medium">All Grade Levels</CardTitle>
        <div className="flex items-center space-x-2">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
            <Input
              placeholder="Search grades..."
              className="pl-10 w-[300px]"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <Dialog open={isAddGradeOpen} onOpenChange={setIsAddGradeOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                Add Grade
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Add New Grade Level</DialogTitle>
              </DialogHeader>
              {/* Add grade form would go here */}
              <div className="space-y-4 py-4">
                <div className="grid gap-2">
                  <label htmlFor="grade-name">Grade Name</label>
                  <Input id="grade-name" placeholder="e.g. Kindergarten" />
                </div>
                <div className="grid gap-2">
                  <label htmlFor="grade-level">Grade Level</label>
                  <Input id="grade-level" placeholder="e.g. KG-1" />
                </div>
                <div className="grid gap-2">
                  <label htmlFor="passing-score">Passing Score</label>
                  <Input id="passing-score" type="number" placeholder="e.g. 70" />
                </div>
              </div>
              <div className="flex justify-end space-x-2">
                <Button variant="outline" onClick={() => setIsAddGradeOpen(false)}>
                  Cancel
                </Button>
                <Button>Save Grade</Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Grade Name</TableHead>
              <TableHead>Level</TableHead>
              <TableHead>Passing Score</TableHead>
              <TableHead>Students</TableHead>
              <TableHead>Homeroom Teacher</TableHead>
              <TableHead>Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredGrades.map((grade) => (
              <TableRow key={grade.id} className="hover:bg-gray-50 cursor-pointer" onClick={() => handleGradeSelect(grade)}>
                <TableCell className="font-medium">{grade.name}</TableCell>
                <TableCell>
                  <Badge variant="outline">{grade.level}</Badge>
                </TableCell>
                <TableCell>{grade.passingScore}%</TableCell>
                <TableCell>{grade.studentCount}</TableCell>
                <TableCell>{grade.homeroomTeacher}</TableCell>
                <TableCell>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" className="h-8 w-8 p-0">
                        <MoreVertical className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem>
                        <Pencil className="h-4 w-4 mr-2" />
                        Edit
                      </DropdownMenuItem>
                      <DropdownMenuItem className="text-red-600">
                        <Trash2 className="h-4 w-4 mr-2" />
                        Delete
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}

export default AllGradesDashboard