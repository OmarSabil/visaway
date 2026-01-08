import React, { useState } from "react";
import { data, useLoaderData } from "react-router-dom";
import axiosInstance from "../../../../lib/axiosInstance";

const UpdateForm = () => {
  const dataLoader = useLoaderData();
  console.log(dataLoader);

  const handleSubmit = async(e) => {
    e.preventDefault();
    const form = e.target;

    const visaType = form.visaType.value;
    const processingTime = form.processingTime.value;
    const fee = form.fee.value;
    const validity = form.validity.value;
    const applicationMethod = form.applicationMethod.value;

    const allUpdatedData = {
      visaType,
      processingTime,
      fee,
      validity,
      applicationMethod,
    };
    
    console.log(allUpdatedData)
    try{
        const pushAllUpdatedData = await axiosInstance.put(`/singlePost/${dataLoader.data._id}`, allUpdatedData)
        console.log(pushAllUpdatedData)
    } catch (error){
        console.log("Error", error)
    }
  };

  return (
    <div className="max-w-6xl mx-auto bg-gray-200 p-10 rounded">
      <h3 className="text-2xl md:text-3xl lg:text-4xl font-bold w-fit mx-auto mb-10">
        Update Information ({dataLoader.data.countryName})
      </h3>
      <form className="flex flex-col gap-5" onSubmit={handleSubmit}>
        <div className="flex items-center justify-between">
          <label className="block text-sm font-medium text-gray-700">Visa Type:</label>
          <select
          defaultValue={dataLoader.data.visaType}
            id="visaType"
            name="visaType"
            className="w-[500px] py-2 border rounded pl-5"
          >
            <option value="tourist">Tourist Visa</option>
            <option value="student">Student Visa</option>
            <option value="official">Official Visa</option>
          </select>
        </div>
        <div className="flex items-center justify-between">
          <label className="block text-sm font-medium text-gray-700">Processing Time:</label>
          <input
            className="w-[500px] py-2 border rounded pl-5"
            defaultValue={dataLoader.data.processingTime}
            type="text"
            name="processingTime"
          />
        </div>
        <div className="flex items-center justify-between">
          <label className="block text-sm font-medium text-gray-700">Fee:</label>
          <input
            className="w-[500px] py-2 border rounded pl-5"
            defaultValue={dataLoader.data.fee}
            type="number"
            name="fee"
          />
        </div>
        <div className="flex items-center justify-between">
          <label className="block text-sm font-medium text-gray-700">Validity:</label>
          <input
            className="w-[500px] py-2 border rounded pl-5"
            defaultValue={dataLoader.data.validity}
            type="text"
            name="validity"
          />
        </div>
        <div className="flex items-center justify-between">
          <label className="block text-sm font-medium text-gray-700">Application Method:</label>
          <input
            className="w-[500px] py-2 border rounded pl-5"
            defaultValue={dataLoader.data.applicationMethod}
            type="text"
            name="applicationMethod"
          />
        </div>
        <button className="btn btn-primary" type="submit">
          Update
        </button>
      </form>
    </div>
  );
};

export default UpdateForm;
