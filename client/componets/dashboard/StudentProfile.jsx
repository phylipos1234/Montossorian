import React from 'react'
import {  Modal} from 'reactstrap';
import CloseIcon from '@mui/icons-material/Close';

import 'bootstrap/dist/css/bootstrap.min.css';



const StudentProfile = ({open,toggleModal,student}) => {
    console.log("student in detail modal: ",student)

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
            <img class="h-24 w-24 rounded-full" src={student.profilePicture} alt="" />
            <div class="ml-4">
                <h3 class="text-lg leading-6 font-medium text-gray-900">Mickael Poulaz</h3>
                </div>


        </div>
        </div>



    <div class="border-t border-gray-200">
        <dl>
            <div class="bg-gray-50 px-4 py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
                <dt class="text-sm font-medium text-gray-500">
                    Full name
                </dt>
                <dd class="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">
                    Mickael Poulaz
                </dd>
            </div>
            <div class="bg-white px-4 py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
                <dt class="text-sm font-medium text-gray-500">
                    Best techno
                </dt>
                <dd class="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">
                    React JS
                </dd>
            </div>
            <div class="bg-gray-50 px-4 py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
                <dt class="text-sm font-medium text-gray-500">
                    Email address
                </dt>
                <dd class="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">
                    m.poul@example.com
                </dd>
            </div>
            
           
        </dl>
    </div>
</div>
</div>

    </Modal>
  )
}

export default StudentProfile