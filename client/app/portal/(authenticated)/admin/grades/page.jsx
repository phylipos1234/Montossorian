"use client";
import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import {
  Gauge,
  Home,
} from "lucide-react";
import {
  CardTitle,
} from "@/components/ui/card";
import GradeCard from "@/components/grades/GradeCard";
import axios from "axios";
import { usePortal } from '@/context/PortalContext'
import LoadingScreen from "@/components/LoadingScreen";


const filterGradeOptions = (grades,adminGrades)=>{
  const result  = grades.filter(item=>adminGrades.includes(item.grade))
  return result
}

const AllGradesDashboard = () => {
  const router = useRouter();
  const [grades, setGrades] = useState([]);
  const [isLoading,setIsLoading]=useState(true);
  const [error,setError]=useState(false);

  const {
      user,
      settings,
    } = usePortal()

  const getGradeOptions = async () => {
    const orderedGrades=[
      'kg-1','kg-2','kg-3','1','2','3','4','5','6','7','8','9','10','11','12'
    ]

    try {
    
      const response = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/courses/grades`,{
        withCredentials:true
      });

      const data = response.data.data;
      const gradesD = data.sort((a, b) => {
        const indexA = orderedGrades.indexOf(a.grade);
        const indexB = orderedGrades.indexOf(b.grade);
        return indexA - indexB;
      });
     
      const filteredGrades =  user.role === 'admin'?filterGradeOptions(gradesD,user.adminGrades):gradesD
    
      setGrades(filteredGrades);
      setIsLoading(false);
     
      
    } catch (error) {
      setIsLoading(false);
      setError(true);
      
    }
  };

  useEffect(() => {
    getGradeOptions();
  }, []);

 
if(isLoading){
  return (
    <LoadingScreen />
  );
}
if(error){
  return (
    <div className="flex items-center justify-center h-screen">
      <div className="text-red-500">Error fetching grades. Please try again later.</div>
    </div>
  );
}
 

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
      {grades.map((grade) => (
  <GradeCard
    key={grade.id}
    grade={grade}
    onClick={() => router.push(`grades/${grade._id}`)}
  />
))}
      </div>

      {/* Empty State */}
      {grades.length === 0 && (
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
