"use client";
import React from "react";
import { Modal } from "reactstrap";
import CloseIcon from "@mui/icons-material/Close";

import "bootstrap/dist/css/bootstrap.min.css";

export default function AdminDetails({ open, toggleModal, selectedAdmin }) {
  if (!selectedAdmin) return null;

  const {
    firstName,
    middleName,
    lastName,
    userName,
    status,
    email,
    phone,
    age,
    gender,
    isHomeRoom,
    hasChangedPassword,
    role,
    adminGrades = [],
  } = selectedAdmin;

  return (
    <Modal
      centered
      size="lg"
      isOpen={open}
      toggle={toggleModal}
      className=""
    >
      <div className="flex flex-col p-6 font-Poppins bg-white rounded shadow-md">
        {/* Header */}
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-semibold">Admin Details</h2>
          <CloseIcon
            className="w-8 h-8 text-gray-600 hover:text-red-500 cursor-pointer"
            onClick={()=>toggleModal()}
          />
        </div>

        {/* Admin Info Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-base">
          <Detail label="First Name" value={firstName} />
          <Detail label="Middle Name" value={middleName} />
          <Detail label="Last Name" value={lastName} />
          <Detail label="Username" value={userName} />
          <Detail label="Status" value={status} />
          <Detail label="Email" value={email} />
          <Detail label="Phone" value={phone} />
          <Detail label="Age" value={age} />
          <Detail label="Gender" value={gender} />
          <Detail label="Role" value={role} />
          <Detail label="Homeroom" value={isHomeRoom ? "Yes" : "No"} />
          <Detail label="Changed Password" value={hasChangedPassword ? "Yes" : "No"} />
          <Detail
            label="Admin Grades"
            value={adminGrades.length > 0 ? adminGrades.join(", ") : "None"}
            span={2}
          />
        </div>
      </div>
    </Modal>
  );
}

function Detail({ label, value, span = 1 }) {
  return (
    <div className={`col-span-${span}`}>
      <p className="text-gray-500 text-sm">{label}</p>
      <p className="text-gray-800 font-medium">{value}</p>
    </div>
  );
}
