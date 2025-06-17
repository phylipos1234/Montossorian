'use client'
import React, { useState } from 'react'
import {  Modal} from 'reactstrap';
import CloseIcon from '@mui/icons-material/Close';
// import profilePic from '/Images/profile-2.jpg'
import pp from '../../public/Images/profile-2.jpg'
import 'bootstrap/dist/css/bootstrap.min.css';



const StudentProfile = ({open,toggleModal,student}) => {
    console.log("student in detail modal: ",student)
 const [image, setImage] = useState('/Images/profile-2.jpg');
  return (
    <Modal centered size='xl' isOpen={open} toggleModal={toggleModal} className=" "  >

    <div className="flex flex-col h-full text-2xl  font-Poppins p-4 ">
            <div className='flex justify-end items-center '>
                <CloseIcon className="w-10 h-10 hover:cursor-pointer" onClick={()=>toggleModal()} />
            </div>



    <div class="bg-white  overflow-hidden sm:rounded-lg mt-2">

    <div class="px-4 sm:px-6">
        <h3 class="text-lg leading-6 font-medium text-gray-900">
            Student Information
        </h3>
        <p class="mt-1 max-w-2xl text-sm text-gray-500">
            Details and informations about student.
        </p>
    </div>

    {/* profile pic */}
    <div class="px-4 py-5 sm:px-6">
        <div class="flex items-center">
            <img class="h-24 w-24 rounded-full" src={image} alt="" />
            <div class="ml-4">
                <h3 class="text-lg leading-6 font-medium text-gray-900">{student.firstName} {student.middleName} {student.lastName}</h3>
                </div>


        </div>
        </div>



    <div class="border-t border-gray-200">
        <dl>
            
            <InfoCard title="Full Name" info={`${student.firstName} ${student.middleName} ${student.lastName}`} />
            <InfoCard title="Age" info={`${student.age}`} />
            <InfoCard title="Gender" info={`${student.gender}`} />
            <InfoCard title="Email" info={`${student.email}`} />
            <InfoCard title="Phone" info={`${student.phone}`} />
            <InfoCard title="Section" info={`${student.section}`} />
            <InfoCard title="Mother's Name" info={`${student.firstName} ${student.middleName} ${student.lastName}`} />
            <h1 className=' border-b font-Space font-semibold text-lg' >Address</h1>
            <InfoCard title="Country" info={`${student.address.country}`} />
            <InfoCard title="City" info={`${student.address.city}`} />
            <InfoCard title="Subcity" info={`${student.address.subCity}`} />
            <InfoCard title="Woreda" info={`${student.address.woreda}`} />
            <h1 className=' border-b font-Space font-semibold text-lg' >Guardian Info</h1>
            <InfoCard title="Full Name" info={`${student.parentInfo.parentFirstName} ${student.parentInfo.parentMiddleName} ${student.parentInfo.parentLastName}`} />
            <InfoCard title="Email" info={`${student.parentInfo.parentEmail}`} />
            <InfoCard title="Phone" info={`${student.parentInfo.parentEmail}`} />
            <InfoCard title="Email" info={`${student.parentInfo.parentPhone}`} />
            <InfoCard title="City" info={`${student.parentInfo.parentCity}`} />
            <InfoCard title="Subcity" info={`${student.parentInfo.parentSubCity}`} />
            <InfoCard title="Woreda" info={`${student.parentInfo.parentWoreda}`} />
            <InfoCard title="Marital Status" info={`${student.parentInfo.maritalStatus}`} />


            
           
        </dl>
    </div>
</div>
</div>

    </Modal>
  )
}

export default StudentProfile


const InfoCard = ({title,info}) => {
    return (<div class="bg-gray-50 px-4 py-1 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
        <dt class="text-sm font-medium text-gray-500">
           {title}
        </dt>
        <dd class="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">
            {info}
        </dd>
    </div>)
}