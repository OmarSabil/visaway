import axios from "axios";
import { useContext, useState } from "react";
import { useDropzone } from "react-dropzone";
import { AuthContext } from "../../../../Firebase/AuthProvider";
import axiosInstance from "../../../../lib/axiosInstance";

const AddForm = () => {
  const [selectedImage, setSelectedImage] = useState(null);

  const { user } = useContext(AuthContext);
  console.log(user.uid)

  // Image Drag&Drop
  const onDrop = (acceptedFiles) => {
    // Handle the file drop
    const file = acceptedFiles[0];
    setSelectedImage(
      Object.assign(file, { preview: URL.createObjectURL(file) })
    );
  };
  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { "image/*": [] },
    multiple: false,
  });

  const handleAddVisaForm = async (e) => {
    e.preventDefault();
    const form = e.target;

    const userId = user.uid
    // let countryImage;
    const countryName = form.countryName.value;
    const visaType = form.visaType.value;
    const processingTime = form.processingTime.value;

    const validPassport = form.validPassport.checked;
    const visaApplicationForm = form.visaApplicationForm.checked;
    const passportSizePhoto = form.passportSizePhoto.checked;
    const requiredDocuments = {
      validPassport,
      visaApplicationForm,
      passportSizePhoto,
    };

    const description = form.description.value;
    const ageRestriction = form.ageRestriction.value;
    const fee = form.fee.value;
    const validity = form.validity.value;
    const applicationMethod = form.applicationMethod.value;
    // const userId

    // const allFormData = {
    //   countryImage,
    //   countryName,
    //   visaType,
    //   processingTime,
    //   description,
    //   requiredDocuments,
    //   ageRestriction,
    //   fee,
    //   validity,
    //   applicationMethod,
    // };

    try {
      let countryImage = null;

      if (selectedImage) {
        const formData = new FormData();
        formData.append("image", selectedImage);

        const response = await axios.post(
          `https://api.imgbb.com/1/upload?key=672b2e05253f9827f8d4a0e38485673e`,
          formData
        );
        countryImage = response.data.data.url;
      }

      const allFormData = {
        userId,
        countryImage,
        countryName,
        visaType,
        processingTime,
        description,
        requiredDocuments,
        ageRestriction,
        fee,
        validity,
        applicationMethod,
      };

      console.log(allFormData);

      const pushAllFormData = await axiosInstance.post("/", allFormData);
      console.log(pushAllFormData);
    } catch (error) {
      console.log("Error", error);
    }
  };

  return (
    <div className="max-w-5xl mx-auto p-6 bg-gray-100 rounded-lg shadow-md">
      <h1 className="text-2xl font-bold mb-6 text-center">
        Visa Information Form
      </h1>
      <form onSubmit={handleAddVisaForm} className="space-y-4">
        {/* countryImage */}
        <div className="form-control">
          <div
            {...getRootProps()}
            className={`border-dashed border-2 p-4 text-center place-content-center max-w-xs h-[200px] relative ${
              isDragActive ? "border-gray-800 bg-gray-100" : "border-gray-300"
            }`}
          >
            <input name="countryImage" type="file" {...getInputProps()} />
            {isDragActive ? (
              <p className="py-3 text-2xl font-bold text-gray-600">
                Drop the file here...
              </p>
            ) : (
              <p>
                <span className="font-medium text-gray-400">Country Image</span>
                <br />
                <span className="font-bold text-4xl text-gray-500">Upload</span>
                <br />
                <span className="text-xs font-medium text-gray-400">
                  Drag & Drop or Click to select
                </span>
              </p>
            )}
            {selectedImage && (
              <div className="absolute top-0 left-0 w-full h-[200px]">
                <img
                  src={selectedImage.preview}
                  alt="Preview"
                  className="w-full h-full  object-cover mx-auto rounded"
                />
              </div>
            )}
          </div>
        </div>

        {/* countryName */}
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Country Name
          </label>
          <input
            type="text"
            id="country"
            name="countryName"
            className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
            placeholder="Enter country name"
          />
        </div>

        {/* visaType */}
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Visa Type
          </label>
          <select
            id="visaType"
            name="visaType"
            className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
          >
            <option value="tourist">Tourist Visa</option>
            <option value="student">Student Visa</option>
            <option value="official">Official Visa</option>
          </select>
        </div>

        {/* processingTime */}
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Processing Time
          </label>
          <input
            type="text"
            id="processingTime"
            name="processingTime"
            className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
            placeholder="Enter processing time"
          />
        </div>

        {/* requiredDocuments */}
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Required Documents
          </label>
          <div className="flex flex-col space-y-2">
            <div>
              <input
                type="checkbox"
                id="passport"
                name="validPassport"
                value="passport"
              />
              <label className="ml-2 text-sm">Valid Passport</label>
            </div>
            <div>
              <input
                type="checkbox"
                id="applicationForm"
                name="visaApplicationForm"
                value="applicationForm"
              />
              <label className="ml-2 text-sm">Visa Application Form</label>
            </div>
            <div>
              <input
                type="checkbox"
                id="photo"
                name="passportSizePhoto"
                value="photo"
              />
              <label className="ml-2 text-sm">
                Recent Passport-Sized Photograph
              </label>
            </div>
          </div>
        </div>

        {/* description */}
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Description
          </label>
          <textarea
            id="description"
            name="description"
            rows="3"
            className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
            placeholder="Enter description"
          ></textarea>
        </div>

        {/* ageRestriction */}
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Age Restriction
          </label>
          <input
            min={0}
            type="number"
            id="ageRestriction"
            name="ageRestriction"
            className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
            placeholder="Enter age restriction"
          />
        </div>

        {/* fee */}
        <div>
          <label className="block text-sm font-medium text-gray-700">Fee</label>
          <input
            min={0}
            type="number"
            id="fee"
            name="fee"
            className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
            placeholder="Enter fee"
          />
        </div>

        {/* validity */}
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Validity
          </label>
          <input
            type="text"
            id="validity"
            name="validity"
            className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
            placeholder="Enter validity period"
          />
        </div>

        {/* applicationMethod */}
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Application Method
          </label>
          <input
            type="text"
            id="applicationMethod"
            name="applicationMethod"
            className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
            placeholder="Enter application method"
          />
        </div>

        {/* Add Visa Button */}
        <div className="text-center">
          <button
            type="submit"
            className="btn px-20 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700"
          >
            Add Visa
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddForm;
