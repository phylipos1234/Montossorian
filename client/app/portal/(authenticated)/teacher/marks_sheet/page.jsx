'use client'
import React, { useState,useEffect, useMemo, useCallback, use } from 'react'
import axios from 'axios';
import {
  createColumnHelper,
  flexRender,
  getCoreRowModel,
  useReactTable,
} from '@tanstack/react-table'
import LoadingScreen from '@/components/LoadingScreen';
import { FormControl, InputLabel, MenuItem, Select } from '@mui/material';
import SearchItems from '@/components/dashboard/SearchItem';
import { usePortal } from '@/context/PortalContext'
import NoClassAssigned from '@/components/dashboard/marksheet/NoClassAssigned';



const columnHelper = createColumnHelper()

function MarkSheet() {


 const {
        user,
      
      } = usePortal()

    const classes =user.classes

    console.log("the classes for the teacher are  ",classes)

    const [grade,setGrade]=useState(10);
    const [loading,setLoading]=useState(false);
    const [showerror,setShowerror]=useState(false);
   
    const [subjects, setSubjects] = useState([]);
    const [subject, setSubject] = useState(null);
    const [gradeSelected,setGradeSelected]=useState(classes[0]? classes[0].grade:null);
    const [sectionSelected,setSectionSelected]=useState(classes[0]? classes[0].section:null);
    const [gradeOptions,setGradeOptions]=useState([...new Set(classes.map(item => item.grade))])
    const [sectionOptions,setSectionOptions]=useState([])
    const [assessmentCategories, setAssessmentCategories] = useState([])
    const [open, setOpen] = React.useState(false);
    const [isEditing, setIsEditing] = useState(JSON.parse(sessionStorage.getItem('isEditing')) || false);

    const [updatingData, setUpdatingData] = useState(JSON.parse(sessionStorage.getItem('updatingData')) || []);
  const toggleModal = () => setOpen(!open);

  const [open1, setOpen1] = React.useState(false);

  const [selectedStudent,setSelectedStudent]=useState(null);
  const [selectedResult,setSelectedResult]=useState(null);

    const [students, setStudents] = React.useState([])


    
    const handleInputChange = useCallback( async (studentId, name, value) => {
      const newValue = value ? value : '';
      
     
      const filterUpdatingData = updatingData.filter(item => item.studentId !== studentId || item.name !== name);

      const newData= newValue? [...filterUpdatingData, { studentId, name, value: newValue }]:filterUpdatingData;
      setUpdatingData(newData)

      
      if(newData.length>1){
        
        const firstData=newData.shift()
        postScores(firstData.studentId,firstData.name,firstData.value)
      }
      setUpdatingData(newData)
      sessionStorage.setItem('updatingData', JSON.stringify(newData));
      
      
    const updatedData = students.map(student => {
      if (student._id === studentId) {
       
        const hasSemesterAssessment=student.semesterAssessment ? true:false
        if (!hasSemesterAssessment) {
          
          const updatedCategories = [
            { name, score: newValue },
           
            
          ];
          return { ...student, semesterAssessment: { categoryScores: updatedCategories } };
        }


        const existingCategory = student.semesterAssessment.categoryScores.find(
          category => category.name === name
        );

       
        
        if (!existingCategory) {
          
         
       
          const updatedCategories = [
            ...student.semesterAssessment.categoryScores,
            { name, score: newValue },
           
            
          ];

          return { ...student, semesterAssessment: { categoryScores: updatedCategories } };
        } else {


         
          
          const updatedCategories = student.semesterAssessment.categoryScores.map(category => {
            if (category.name === name) {
              return { ...category, score: newValue };
            }
            return category;
          });
          return { ...student, semesterAssessment: { categoryScores: updatedCategories } };
      }
      }
      return student;
    });
    
   

    setStudents(updatedData);
    sessionStorage.setItem('students', JSON.stringify(updatedData));
     
        
      }, [students]);




      const postScores = async (studentId,name, score) => {
       
        
        if(!score){
          
          return
        }
        try {
         

          const updatedStudents =  await axios.post(`${process.env.NEXT_PUBLIC_API_URL}/assessments/score`,{
            enrollId:studentId,
            name,
            score,
            grade:gradeSelected,
            section:sectionSelected,
            course:subject._id,
          },{
            withCredentials:true
          })
         
          
        } catch (error) {
          const updatingDataCopy=[...updatingData]
          updatingDataCopy.unshift({ studentId, name, value: score })
          setUpdatingData(updatingDataCopy)
          sessionStorage.setItem('updatingData', JSON.stringify(updatingDataCopy));
        }
      }







    const getStudents = async ()=>{
        let sub=subject?subject:null
        if(sub && sub._id){
            sub=sub._id
        }
        
        axios.get(`${process.env.NEXT_PUBLIC_API_URL}/students/sections/assessment`,{
            
           params:{
            grade:gradeSelected,
            section:sectionSelected,
            course:sub
            

           },
            withCredentials:true
        })
             
        .then((response) => {
            const students = response.data.data;
           
          // const filteredStudents=students.map(student=>{
          //   return {
          //     ...student,
          //     _id:student.studentId
          //   }

          //   })


             setStudents(students);
             setLoading(false);
         })
        .catch((error) => {
             console.error('Error:', error); // Handle errors
             setShowerror(true);
             setLoading(false);
         });

    }

   
      useEffect(() => {
        if(updatingData.length===0 && !isEditing ){
         
          sessionStorage.removeItem('students');
         
        }
      }, [updatingData,isEditing]);

    useEffect(() => {
     
     
      
      return () => {
        
        const data = JSON.parse(sessionStorage.getItem("updatingData"));
        if(data && data.length===1){
        
          const copyOfUpdatingData=[...updatingData]
          const firstData=copyOfUpdatingData.shift()
          if(firstData){
          postScores(firstData.studentId,firstData.name,firstData.value)
          }
          setUpdatingData(copyOfUpdatingData)
          sessionStorage.setItem('updatingData', JSON.stringify(copyOfUpdatingData));
         
          
        }
        
       
      };
    }, []);


    useEffect(() =>{
      const subs=classes.filter(item=>item.grade===gradeSelected && item.section===sectionSelected).map(item=>item.subject)
      const secs=classes.filter(item=>item.grade===gradeSelected).map(item=>item.section)
      const uniqueSecs=[...new Set(secs)]
      setSectionOptions(uniqueSecs)

      setSubjects(subs)
      setSubject(subs[0])

    },[gradeSelected,sectionSelected])




    const getAssessmentStructure = async ()=>{
        try {
            setLoading(true);
         const response= await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/assessments/structure/${gradeSelected}`,{
                withCredentials:true
            })
           const data = response.data
           const finalExam =data.categories.find(cat=>cat.name==="Final Exam")
           const otherCategories=data.categories.filter(cat=>cat.name!=="Final Exam")
           const otherPercentage=otherCategories.reduce((acc,cat)=>acc+cat.percentage,0)
           const otherCategory ={
              name:"Other",
              percentage:otherPercentage
           }
           const totalCategory={
              name:"Total",
              percentage:100
           }
            setAssessmentCategories([...otherCategories,otherCategory,finalExam,totalCategory]);
            setLoading(false);
    
        } catch (error) {
            setLoading(false);
            setShowerror(true);
        }
      }
    

      const handleChange =(e)=>{
        setGrade(e.target.value)
      
      }


const handleSubjectChange =(e)=>{
  setSubject(e.target.value)

}




   

    useEffect(() => {
        if(classes.length>0){
            const grade=classes[0].grade
            const sec=classes[0].section
            setGradeSelected(grade)
            setSectionSelected(sec)
            }
        }
        ,[classes])

    useEffect(() => {
     const savedStudents = JSON.parse(sessionStorage.getItem('students'));
     if (savedStudents) {
        setStudents(savedStudents);
      }else if(subject){
        getStudents()
      }
         getAssessmentStructure()
      }, [gradeSelected,sectionSelected,subject]);

      useEffect(() => {
        sessionStorage.setItem('isEditing', JSON.stringify(isEditing));
      }, [isEditing]);

   const studentsColumn = useMemo(()=>[
    columnHelper.display({
        id: 'S/No',
        header: () => 'S/No',
        cell: info => info.row.index+1,
    }),
    columnHelper.accessor(row=>`${row.firstName} ${row.middleName} ${row.lastName}`, {
      id: 'name',
      header: () => 'Student Name',
      cell: info => info.getValue(),
      
    }),
    columnHelper.accessor('gender', {
        header: () => 'Sex',
        cell: info => info.getValue().slice(0,1),
        
      }),
      columnHelper.accessor('age', {
        header: () => 'Age',
        cell: info => info.getValue(),
        
      }),
      ...assessmentCategories.map(category => ({
        id: category.name,
        header: () => <div>
          <h6>{category.name==='Other'?null:category.name}</h6>
          <h6 className="text-xs text-gray-500">{category.percentage}%</h6>
        </div>,
        cell: ({ row }) => {
          const categoryData= row.original.semesterAssessment ? row.original.semesterAssessment.categoryScores.find(cat=>cat.name==category.name):null
          const notEditable=category.name==='Total' || category.name==='Other'
          return (
           ( !isEditing || notEditable)? <span>{row.original.semesterAssessment && categoryData ? categoryData.score : ''}</span> :<input
              type="number"
              value={row.original.semesterAssessment && categoryData ? categoryData.score : ''}
              onChange={(e) => {
                console.log("change ",row.original)
                handleInputChange(row.original._id, category.name, e.target.value)}}
              onBlur={(e) => console.log("blur ",e.target.value)}
              className=" w-16 border border-gray-300 rounded p-[2px] text-center"
            />
          );
        },
      })),

     
],[assessmentCategories,students,isEditing])
    
    
     





const table = useReactTable({
    data:students || [],
    columns:studentsColumn,
    getCoreRowModel: getCoreRowModel(),
  })
  
   
    
    
   
   
  
    const toggleEdit= useCallback(async()=>{
      if(isEditing){

        const data = JSON.parse(sessionStorage.getItem("updatingData"));
        if(data && data.length===1){
          setLoading(true)
          const copyOfUpdatingData=[...updatingData]
          const firstData=copyOfUpdatingData.shift()
          await postScores(firstData.studentId,firstData.name,firstData.value)
          setUpdatingData(copyOfUpdatingData)
          sessionStorage.setItem('updatingData', JSON.stringify(copyOfUpdatingData));
         setLoading(false)
        }else if(data && data.length>1){
          setLoading(true)
        const copyOfUpdatingData=[...updatingData]
       copyOfUpdatingData.map(item=>{
          postScores(item.studentId,item.name,item.value)
        }
        )
        setUpdatingData([])
        sessionStorage.setItem('updatingData', JSON.stringify([]));
       
        setLoading(false)
      }
      await getStudents()
    }

      setIsEditing(!isEditing)
    },[isEditing,updatingData])

   
    if (classes.length === 0) {
      return (
        <NoClassAssigned />
      )
    }
if(classes.length>0  && loading){
  return <LoadingScreen/>
} 
if(showerror){
  return null
}


return (
    <div className='p-4'>
      <div className="w-full md:px-6 font-Montserrat">
        <h1 className="text-3xl font-semibold font-Roboto">Mark Sheet Management</h1>
        {/* when there is no class show threre is no class yet  */}
       
        <div className="flex flex-col md:flex-row justify-between items-center">
       
        <h1 className="text-lg font-Space flex gap-3 items-center mt-4">
          <span>Home</span> <span> /</span> <span className="text-light-blue-900">Mark sheet</span>
        </h1>
        
        {isEditing ? (
         <LoadingButton clickHandler={toggleEdit} loading={loading} text="Save"/>
        ) : (
         <LoadingButton clickHandler={toggleEdit} loading={loading} text="Edit"/>
        )
          }
       </div>
       
        <div className="flex flex-col gap-3 md:flex-row items-center justify-end w-full mt-4 py-3">
       
       <FormControl sx={{ m: 1, minWidth: 120 }}>
        <InputLabel id="demo-simple-select-helper-label">Grade</InputLabel>
        <Select
          labelId="demo-simple-select-helper-label"
          id="demo-simple-select-helper"
          value={gradeSelected}
          label="Grade"
          onChange={handleChange}
          sx={{width:'150px',height:'40px',borderRadius:'5px',border:'1px solid #E0E0E0',paddingLeft:'10px',fontStyle:'Poppins',color:'#595959'}}
        >
                
                
          
         {
              gradeOptions.map((item,index)=>(
                <MenuItem value={item} key={index}>{item}</MenuItem>
              ))
         }
        </Select>
        </FormControl>

        

        <FormControl sx={{ m: 1, minWidth: 120 }}>
        <InputLabel id="demo-simple-select-helper-label">Section</InputLabel>
        <Select
          labelId="demo-simple-select-helper-label"
          id="demo-simple-select-helper"
          value={sectionSelected}
          label="Section"
          onChange={handleChange}
          sx={{width:'150px',height:'40px',borderRadius:'5px',border:'1px solid #E0E0E0',paddingLeft:'10px',fontStyle:'Poppins',color:'#595959'}}
        >
                
                
          
         {
              sectionOptions.map((item,index)=>(
                <MenuItem value={item} key={index}>{item}</MenuItem>
              ))
         }
        </Select>
        </FormControl>

        <FormControl sx={{ m: 1, minWidth: 120 }}>
        <InputLabel id="subject-label">Subject</InputLabel>
        <Select
          labelId="subject"
          id="subject"
          defaultValue={subject?subject._id:null}
          label="Subject"
          onChange={handleSubjectChange}
          sx={{width:'150px',height:'40px',borderRadius:'5px',border:'1px solid #E0E0E0',paddingLeft:'10px',fontStyle:'Poppins',color:'#595959'}}
        >
                
                
          
         {
              subjects.map((item,index)=>(
                <MenuItem value={item._id} key={index}>{item.name}</MenuItem>
              ))
         }
        </Select>
        </FormControl>

               <SearchItems />
            </div>
        
       
      </div>
      <div className='overflow-x-auto' >

       <table className="min-w-full divide-y divide-gray-200 font-Poppins">
  <thead className="bg-gray-50">
    {table.getHeaderGroups().map(headerGroup => (
      <tr key={headerGroup.id}>
        {headerGroup.headers.map(header => (
          <th
            key={header.id}
            className="px-6 py-1 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border"
          >
            {header.isPlaceholder
              ? null
              : flexRender(
                  header.column.columnDef.header,
                  header.getContext()
                )}
          </th>
        ))}
      </tr>
    ))}
  </thead>
  <tbody className="bg-white divide-y divide-gray-200">
    {table.getRowModel().rows.map(row => (
      <tr key={row.id}>
        {row.getVisibleCells().map(cell => (
          <td
            key={cell.id}
            className="px-6 py-2 whitespace-nowrap text-sm text-gray-500 border"
          >
            {flexRender(cell.column.columnDef.cell, cell.getContext())}
          </td>
        ))}
      </tr>
    ))}
  </tbody>
 
</table>
       </div>
    </div>
  );
}

export default MarkSheet


const LoadingButton = ({loading,text,clickHandler})=>{
  return <button onClick={clickHandler} type="button" className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center me-2 dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800 inline-flex items-center">
  {loading && <svg aria-hidden="true" role="status" className="inline w-4 h-4 me-3 text-white animate-spin" viewBox="0 0 100 101" fill="none" xmlns="http://www.w3.org/2000/svg">
  <path d="M100 50.5908C100 78.2051 77.6142 100.591 50 100.591C22.3858 100.591 0 78.2051 0 50.5908C0 22.9766 22.3858 0.59082 50 0.59082C77.6142 0.59082 100 22.9766 100 50.5908ZM9.08144 50.5908C9.08144 73.1895 27.4013 91.5094 50 91.5094C72.5987 91.5094 90.9186 73.1895 90.9186 50.5908C90.9186 27.9921 72.5987 9.67226 50 9.67226C27.4013 9.67226 9.08144 27.9921 9.08144 50.5908Z" fill="#E5E7EB"/>
  <path d="M93.9676 39.0409C96.393 38.4038 97.8624 35.9116 97.0079 33.5539C95.2932 28.8227 92.871 24.3692 89.8167 20.348C85.8452 15.1192 80.8826 10.7238 75.2124 7.41289C69.5422 4.10194 63.2754 1.94025 56.7698 1.05124C51.7666 0.367541 46.6976 0.446843 41.7345 1.27873C39.2613 1.69328 37.813 4.19778 38.4501 6.62326C39.0873 9.04874 41.5694 10.4717 44.0505 10.1071C47.8511 9.54855 51.7191 9.52689 55.5402 10.0491C60.8642 10.7766 65.9928 12.5457 70.6331 15.2552C75.2735 17.9648 79.3347 21.5619 82.5849 25.841C84.9175 28.9121 86.7997 32.2913 88.1811 35.8758C89.083 38.2158 91.5421 39.6781 93.9676 39.0409Z" fill="currentColor"/>
  </svg>}
  {text}
  </button>
}