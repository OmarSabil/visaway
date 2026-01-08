import axios from "axios";
import React, { useContext, useEffect, useState } from "react";
import axiosInstance from "../../../../lib/axiosInstance";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../../../../Firebase/AuthProvider";
import Filter from "./Filter";

const VisaTable = () => {
  const navigate =  useNavigate()
  const [tableData, setTableData] = useState();
  const {user} =useContext(AuthContext)
  useEffect(() => {
    axiosInstance
      .get("/visas")
      .then((response) => {
        setTableData(response.data.visas);
        console.log(response)
      })
      .catch((error) => {
        console.log("Error fetching visa data:", error);
      });

  }, []);
 if(!tableData){
  return null
 }

 const handleViewDetails = (id) => {
  navigate(`${id}`)
};

const handleLogIn = () => {
  navigate("/login")
}
  return (
    <div>
      <div className="w-full flex justify-end"><Filter/></div>
      
    <div className="p-4">
      <table className="min-w-full border-collapse border border-gray-300 text-left">
        <thead>
          <tr className="bg-gray-200">
            <th className="border border-gray-300 px-4 py-2 w-16">Serial</th>
            <th className="border border-gray-300 px-4 py-2">Country Name</th>
            <th className="border border-gray-300 px-4 py-2">Visa Type</th>
            <th className="border border-gray-300 px-4 py-2">Fee</th>
            <th className="border border-gray-300 px-4 py-2">View Details</th>
          </tr>
        </thead>
        <tbody>
          {tableData.map((item, index) => (
            <tr key={item._id} className="even:bg-gray-50">
              <td className="border border-gray-300 px-4 py-2 w-16">
                {index+1}
              </td>
              <td className="border border-gray-300 px-4 py-2">
                {item.countryName}
              </td>
              <td className="border border-gray-300 px-4 py-2">
                {item.visaType}
              </td>
              <td className="border border-gray-300 px-4 py-2">{item.fee}</td>
              <td className="border border-gray-300 px-4 py-2">
                {
                  user ? (                <button
                    onClick={() => handleViewDetails(item._id)}
                      className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600"
                    >
                      View Details
                    </button>) : (<button
                    onClick={() => handleLogIn()}
                      className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600"
                    >
                      Log in
                    </button>)
                }

              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
    </div>
  );
};

export default VisaTable;
