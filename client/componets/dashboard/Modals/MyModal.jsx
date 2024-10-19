

import { FormControl, InputLabel, MenuItem, Select, TextField } from '@mui/material';
import { Button, Modal, ModalHeader, ModalBody, ModalFooter, Row, Col, Input } from 'reactstrap';
import { useState } from 'react';
import CloseIcon from '@mui/icons-material/Close';

const style = {
 
  transform: 'translate(-50%, -50%)',
  width:800,
  height: 500,
  bgcolor: 'background.paper',
  border: '1px solid #000',
 
  borderRadius: 6,
  boxShadow: 24,
  
  p: 4,
};

export default function MyModal({open,toggleModal}) {
  
    const [subject, setSubject] = useState("");
    const [gradeSelected,setGradeSelected]=useState(10);
    const [teacherSelected,setTeacherSelected]=useState('Teacher 1');

    const handleGradeChange = (event) => {
        console.log("The selected grade is: ",event.target.value);
        setGradeSelected(event.target.value);
      } 
        const handleTeacherChange = (event) => {
            console.log("The selected teacher is: ",event.target.value);
            setTeacherSelected(event.target.value);
            }



  return (
   
     
    <Modal centered size='lg' isOpen={open} toggleModal={toggleModal} className=" "  >
    <div className=" flex justify-end gap-14 w-[100%] px-3 pt-3 ">
    


    <CloseIcon className="w-10 h-10 hover:cursor-pointer" onClick={toggleModal} />
      </div>

     <div className="w-[100%] px-5 pb-5 text-[#0f1a2c]">
    <h1 className="text-[20px] sm:text-[28px]  font-Poppins "> Add New Course </h1>

    {/* dividing line */}
    <hr className="my-1 mb-4 border-[1px] border-[#e0e0e0]" ></hr>
   
    <div className="flex flex-col justify-between items-center gap-8  w-[100%]">
          
          <div className="flex-1  w-full" >
          <h1 className=" text-[14px] sm:text-[18px] font-Poppins mb-3 ">Subject</h1>
          <input
            type="text"
            placeholder="Biology for grade 10"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            className=" p-2 w-full  placeholder:text-sm text-[18px] font-Mont border-[2px]  border-opacity-50  focus:outline-none rounded-lg bg-[#f7ffd7]"
          />
          </div>
       
          <div className="flex-1 w-full " >
          <FormControl fullWidth sx={{
m: 1,
minWidth: 120,


}} >
<InputLabel id="demo-simple-select-label">Grade</InputLabel>
<Select
labelId="demo-simple-select-label"
id="demo-simple-select"
value={gradeSelected}
label="Age"
onChange={handleGradeChange}
sx={{
borderRadius: '25px',
height: '50px',
}}
>
<MenuItem value={10}>10</MenuItem>
<MenuItem value={11}>11</MenuItem>
<MenuItem value={12}>12</MenuItem>
</Select>
</FormControl>



      </div>
      <div className="flex-1 w-full " >
        
      <FormControl fullWidth sx={{
m: 1,
minWidth: 120,


}} >
<InputLabel id="demo-simple-select-label">Teacher</InputLabel>
<Select
labelId="demo-simple-select-label"
id="demo-simple-select"
value={teacherSelected}
label="Teacher"
onChange={handleTeacherChange}
sx={{
borderRadius: '25px',
height: '50px',
}}
>
<MenuItem value={"Teacher 1"}>Teacher 1 </MenuItem>
<MenuItem value={"Teacher 2"}>Teacher 2</MenuItem>
<MenuItem value={"Teacher 3"}>Teacher 3</MenuItem>
</Select>
</FormControl>
      </div>


      </div>

     

    



    <div className=" flex justify-between mt-4 gap-14 w-[100%]">
    <span
        onClick={toggleModal}
        role='button'
        className="flex justify-center items-center gap-x-4 text-red-500 text-[18px] font-Mont font-semibold px-4 sm:px-6 py-2 rounded-[10px]  transition duration-200 ease-in-out"
      >
        Cancel
      </span>

      


      <button
        onClick={toggleModal}
        className="flex justify-center items-center gap-x-4 bg-[#212121] text-white text-[18px] font-Mont font-semibold px-4 py-2 sm:px-6 rounded-[10px] hover:bg-[#424242] transition duration-200 ease-in-out"
      >
        Save
      </button>
      </div>
  </div>
    </Modal>
    
  );
}
