import React, { useContext, useState } from "react";
import { useDropzone } from "react-dropzone";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../../Firebase/AuthProvider";
import axios from "axios";

const Register = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [errorMessage, setErrorMessage] = useState(null)

  const { createUser } = useContext(AuthContext);

  const navigate = useNavigate();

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

  // Hangle Registration
  const handleRegistration = async (e) => {
    e.preventDefault();

    const name = e.target.name.value;
    const email = e.target.email.value;
    const password = e.target.password.value;
    let imgUrl;

    // Password Validation
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&#])[A-Za-z\d@$!%*?&#]{8,}$/;

    if (!passwordRegex.test(password)) {
      setErrorMessage(
        "Password must include 8 characters including uppercase,lowercase, number and special character."
      );
      return;
    }
    // ----

    try {
      if (selectedImage) {
        const formData = new FormData();
        formData.append("image", selectedImage);
        const response = await axios.post(
          `https://api.imgbb.com/1/upload?key=672b2e05253f9827f8d4a0e38485673e`,
          formData
        );
        // console.log(response.data.data.url);
        if (response.data) {
          imgUrl = response.data.data.url;
        }
        // console.log(imgUrl);
        const registerUser = await createUser(name, email, password, imgUrl);
        if (registerUser) {
          // console.log(registerUser.name);
          navigate("/");
        }
      }
    } catch (error) {
      console.log("Error", error);
    }
  };

  return (
    <div className="bg-base-200 min-h-screen flex justify-center items-center border">
      <div className="flex-col max-w-md w-full lg:flex-row-reverse">
        <div className="card bg-base-100 w-full shadow-2xl p-5">
          <div className="flex justify-center items-center">
            <h3 className="text-2xl font-bold">Register</h3>
          </div>

          {/* Form */}
          <form onSubmit={handleRegistration} className="card-body">
            {/* Drag and Drop Image Input */}
            <div className="form-control">
              <label className="label">
                <span className="label-text">Upload Profile Picture</span>
              </label>
              <div
                {...getRootProps()}
                className={`border-dashed border-2 p-4 text-center ${
                  isDragActive
                    ? "border-gray-800 bg-gray-100"
                    : "border-gray-300"
                }`}
              >
                <input name="image" type="file" {...getInputProps()} />
                {isDragActive ? (
                  <p className="py-3 text-2xl font-bold text-gray-600">
                    Drop the file here...
                  </p>
                ) : (
                  <p>
                    <span className="font-bold text-2xl text-gray-600">
                      Drag & drop
                    </span>
                    <br />
                    <span className="text-sm text-gray-400">
                      or click to select one
                    </span>
                  </p>
                )}
                {selectedImage && (
                  <div className="mt-3">
                    <img
                      src={selectedImage.preview}
                      alt="Preview"
                      className="max-w-full max-h-40 mx-auto rounded"
                    />
                  </div>
                )}
              </div>
            </div>
            {/* Name */}
            <div className="form-control">
              <label className="label">
                <span className="label-text">Name</span>
              </label>
              <input
                type="text"
                name="name"
                placeholder="name"
                className="input input-bordered"
                required
              />
            </div>
            {/* Email */}
            <div className="form-control">
              <label className="label">
                <span className="label-text">Email</span>
              </label>
              <input
                type="email"
                name="email"
                placeholder="email"
                className="input input-bordered"
                required
              />
            </div>
            {/* Password */}
            <div className="form-control">
              <label className="label">
                <span className="label-text">Password</span>
              </label>
              <input
                type="password"
                name="password"
                placeholder="password"
                className="input input-bordered"
                required
              />
              <p className="text-xs text-red-500">{errorMessage}</p>
            </div>

            {/* Submit */}
            <div className="form-control mt-6">
              <button className="btn btn-primary">Register</button>
            </div>
            {/* Reg page */}
            <p className="text-sm text-gray-500">
              Don't have an account?
              <span className="font-bold ml-1 hover:underline">
                <Link to={"/login"}>Log in</Link>
              </span>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Register;
