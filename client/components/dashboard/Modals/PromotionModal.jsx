"use client";
import React, { useEffect, useState } from "react";
import { Modal } from "reactstrap";
import swal from "sweetalert2";
import CloseIcon from "@mui/icons-material/Close";
import "bootstrap/dist/css/bootstrap.min.css";
import { ToastContainer } from "react-toastify";
import { usePortal } from '@/context/PortalContext';
import { CircularProgressbar, buildStyles } from 'react-circular-progressbar';
import 'react-circular-progressbar/dist/styles.css';
import PersonIcon from '@mui/icons-material/Person';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import SchoolIcon from '@mui/icons-material/School';
import AssessmentIcon from '@mui/icons-material/Assessment';
import EventAvailableIcon from '@mui/icons-material/EventAvailable';
import axios from "axios";

const PromotionModal = ({
  open,
  toggleModal,
  selectedStudent,
}) => {
  const [promotionStatus, setPromotionStatus] = useState("checking");
  const { user, settings } = usePortal();

  useEffect(() => {
    if (!selectedStudent) return;

    const submitting = settings?.resultAddStatus === "Open";
    const eligibility = selectedStudent?.eligibility || 'Undetermined';
    
    if (submitting) {
      setPromotionStatus("incomplete");
      return;
    } else if (eligibility === "Eligible") {
      setPromotionStatus("eligible");
    } else if (eligibility === "Not Eligible") {
      setPromotionStatus("not_eligible");
    } else {
      setPromotionStatus("Undetermined");
    }
  }, [selectedStudent, settings]);

  const handlePromotionAction = async (type) => {
    try {
      swal.fire({
        title: "Processing...",
        allowOutsideClick: false,
        showConfirmButton: false,
        iconHtml: '<i class="fa fa-spinner fa-spin font-Poppins"></i>',
      });

      await axios.put(`${process.env.NEXT_PUBLIC_API_URL}/students/enrollment/${selectedStudent._id}/promote`, {
        promotionType:type
      },{
        withCredentials: true,
      });
     
      const message = type === "Promoted" ? "Student has been promoted to the next grade." : "Student will repeat the current grade.";
      swal.close();
      swal.fire("Success", message, "success");
      toggleModal();
    } catch (err) {
      swal.fire("Error", "Something went wrong during the process", "error");
    }
  };

  const renderStatusBadge = () => {
    switch(promotionStatus) {
      case "eligible":
        return <span className="bg-green-100 text-green-800 text-sm font-medium px-2.5 py-0.5 rounded-full">Eligible</span>;
      case "not_eligible":
        return <span className="bg-red-100 text-red-800 text-sm font-medium px-2.5 py-0.5 rounded-full">Not Eligible</span>;
      case "incomplete":
        return <span className="bg-yellow-100 text-yellow-800 text-sm font-medium px-2.5 py-0.5 rounded-full">Incomplete</span>;
      default:
        return <span className="bg-gray-100 text-gray-800 text-sm font-medium px-2.5 py-0.5 rounded-full">Undetermined</span>;
    }
  };

  return (
    <Modal centered size="lg" isOpen={open} toggle={toggleModal} className="font-Poppins">
      <div className="flex flex-col p-6 space-y-4 bg-gray-50 rounded-lg">
        <ToastContainer />
        <div className="flex justify-between items-center mb-4">
          <h1 className="text-2xl font-bold text-gray-800">Student Promotion Review</h1>
          <button 
            onClick={() => {
              toggleModal();
              setPromotionStatus("checking");
            }}
            className="text-gray-500 hover:text-gray-700"
          >
            <CloseIcon className="w-6 h-6" />
          </button>
        </div>

        {/* Student Profile Section */}
        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center space-x-4">
            <div className="bg-blue-100 p-3 rounded-full">
              <PersonIcon className="text-blue-600 w-8 h-8" />
            </div>
            <div>
              <h2 className="text-xl font-semibold text-gray-800">
                {selectedStudent?.student?.firstName} {selectedStudent?.student?.middleName} {selectedStudent?.student?.lastName}
              </h2>
              <div className="flex flex-wrap gap-2 mt-1">
                <span className="flex items-center text-sm text-gray-600">
                  <CalendarTodayIcon className="w-4 h-4 mr-1" />
                  Age: {selectedStudent?.student?.age}
                </span>
                <span className="flex items-center text-sm text-gray-600">
                  <SchoolIcon className="w-4 h-4 mr-1" />
                  {selectedStudent?.grade} - Section {selectedStudent?.section}
                </span>
                <span className="flex items-center text-sm text-gray-600">
                  <EventAvailableIcon className="w-4 h-4 mr-1" />
                  Academic Year: {selectedStudent?.year}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Performance Summary */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Average Score */}
          <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
            <div className="flex justify-between items-center">
              <h3 className="text-sm font-medium text-gray-500">Average Score</h3>
              <AssessmentIcon className="text-blue-500 w-5 h-5" />
            </div>
            <div className="mt-2 flex items-center justify-center">
              <div className="w-20 h-20">
                <CircularProgressbar
                  value={selectedStudent?.average?.averageScore || 0}
                  maxValue={100}
                  text={`${selectedStudent?.average?.averageScore || 0}%`}
                  styles={buildStyles({
                    textColor: promotionStatus === "eligible" ? '#10B981' : promotionStatus === "not_eligible" ? '#EF4444' : '#6B7280',
                    pathColor: promotionStatus === "eligible" ? '#10B981' : promotionStatus === "not_eligible" ? '#EF4444' : '#6B7280',
                    trailColor: '#E5E7EB'
                  })}
                />
              </div>
            </div>
          </div>

          {/* Attendance */}
          <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
            <div className="flex justify-between items-center">
              <h3 className="text-sm font-medium text-gray-500">Attendance</h3>
              <CalendarTodayIcon className="text-green-500 w-5 h-5" />
            </div>
            <div className="mt-4">
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-600">1st Semester:</span>
                <span className="font-medium">{selectedStudent?.firstSemester?.absentDays || 0} days absent</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">2nd Semester:</span>
                <span className="font-medium">{selectedStudent?.secondSemester?.absentDays || 0} days absent</span>
              </div>
            </div>
          </div>

          {/* Promotion Status */}
          <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
            <div className="flex justify-between items-center">
              <h3 className="text-sm font-medium text-gray-500">Promotion Status</h3>
              {renderStatusBadge()}
            </div>
            <div className="mt-4">
              {promotionStatus === "checking" && (
                <p className="text-sm text-gray-600">Checking eligibility...</p>
              )}
              {promotionStatus === "Undetermined" && (
                <p className="text-sm text-gray-600">Promotion status is not determined at this time.</p>
              )}
              {promotionStatus === "eligible" && (
                <p className="text-sm text-green-600">Student meets all criteria for promotion to the next grade.</p>
              )}
              {promotionStatus === "not_eligible" && (
                <p className="text-sm text-red-600">Student does not meet the required criteria for promotion.</p>
              )}
              {promotionStatus === "incomplete" && (
                <p className="text-sm text-yellow-600">Results submission is still in progress. Cannot determine status yet.</p>
              )}
            </div>
          </div>
        </div>

      

        {/* Action Buttons */}
        <div className="flex justify-end gap-4 mt-6">
          <button
            onClick={() => {
              toggleModal();
              setPromotionStatus("checking");
            }}
            className="px-5 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
          >
            Cancel
          </button>

          {promotionStatus === "eligible" && (
            <button
              onClick={() => handlePromotionAction("Promoted")}
              className="px-5 py-2 text-sm font-medium text-white bg-green-600 rounded-lg hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
            >
              Promote to Next Grade
            </button>
          )}

          {promotionStatus === "not_eligible" && (
            <button
              onClick={() => handlePromotionAction("Not Promoted")}
              className="px-5 py-2 text-sm font-medium text-white bg-yellow-600 rounded-lg hover:bg-yellow-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-yellow-500"
            >
              Repeat Current Grade
            </button>
          )}
        </div>
      </div>
    </Modal>
  );
};

export default PromotionModal;