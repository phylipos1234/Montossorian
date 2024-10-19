"use client";
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import LoadingScreen from './LoadingScreen';
function Userlist() {
  const [loading,setLoading] = useState(true)
    const [data, setData] = useState([]);

    useEffect(() => {
      axios.get(`${process.env.NEXT_PUBLIC_API_URL}/users/`)
           
           .then((data) => {
            console.log("the data is ", data)
                setData(data.data.data.users);
                setLoading(false);
            })
           .catch((error) => {
                console.error('Error:', error); // Handle errors
            });
    }, []);

    function formatDate(dateString) {
        const options = { year: 'numeric', month: 'long', day: 'numeric' };
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', options);
      }
if(loading){
  return(
     <LoadingScreen />
  )
}

  return (
    
    <div className="container mx-auto mt-10">
     
      <h1 className="text-2xl font-bold mb-5">Simple Data Table</h1>
      
      <div className="overflow-x-auto">
        <table className="min-w-full bg-white border border-gray-200">
          <thead className="bg-gray-100">
            <tr>
              <th className="py-2 px-4 border-b border-gray-200 text-left">fullName</th>
              <th className="py-2 px-4 border-b border-gray-200 text-left">gender</th>
              <th className="py-2 px-4 border-b border-gray-200 text-left">grade</th>
              <th className="py-2 px-4 border-b border-gray-200 text-left">birth age</th>
              <th className="py-2 px-4 border-b border-gray-200 text-left">email</th>
              <th className="py-2 px-4 border-b border-gray-200 text-left">phone</th>
            </tr>
          </thead>
          <tbody>
            {data.map((item) => (
              <tr key={item.id} className="hover:bg-gray-50">
                
                <td className="py-2 px-4 border-b border-gray-200">{item.firstName}</td>
                <td className="py-2 px-4 border-b border-gray-200">{item.gender}</td>
                <td className="py-2 px-4 border-b border-gray-200">{item.grade}</td>
                <td className="py-2 px-4 border-b border-gray-200">{formatDate(item.birthDate)}</td>
                <td className="py-2 px-4 border-b border-gray-200">{item.email}</td>
                <td className="py-2 px-4 border-b border-gray-200">{item.phone}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default Userlist