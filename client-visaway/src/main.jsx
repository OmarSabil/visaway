import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import Root from "./Root.jsx";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Home from "./components/Main/Home.jsx";
import AllVisas from "./components/Main/AllVisas.jsx";
import AddVisa from "./components/Main/AddVisa.jsx";
import MyAddedVisas from "./components/Main/MyAddedVisas.jsx";
import MyVisaApplication from "./components/Main/MyVisaApplication.jsx";
import Login from "./components/User/LogIn.jsx";
import Register from "./components/User/Register.jsx";
import AuthProvider from "./Firebase/AuthProvider.jsx";
import UpdateForm from "./components/Main/parts/MyAddedVisas/UpdateForm.jsx";
import ApprovedVisaCards from "./components/Main/parts/MyAddedVisas/ApprovedVisaCards.jsx";
import axiosInstance from "./lib/axiosInstance.js";
import VisaTable from "./components/Main/parts/AllVisas/VisaTable.jsx";
import ViewDetails from "./components/Main/parts/AllVisas/ViewDetails.jsx"
import PrivateRouts from "./components/PrivateRouts.jsx";
// import axios from "axios";
// const loaderData = process.env.VITE_DATABASE_URL

const router = createBrowserRouter([
  {
    path: "/",
    element: <Root/>,
    children: [
      {
        path: "/",
        element: <Home/>
      },
      {
        path: "/all_visas",
        element: <AllVisas/>,
        children:[
          {
            path:"",
            element: <VisaTable/>
          },
          {
            path:":id",
            loader: async({params}) => axiosInstance(`/singlePost/${params.id}`),
            element: <PrivateRouts><ViewDetails/></PrivateRouts>,
          },
        ]
      },
      {
        path: "/add_visa",
        element: <PrivateRouts><AddVisa/></PrivateRouts>,
      },
      {
        path: "/my_added_visas",
        element: <PrivateRouts><MyAddedVisas/></PrivateRouts>,
        children: [
          {
            path:"",
            element: <ApprovedVisaCards/>
          },
          {
            path:":id",
            loader: async({params}) => axiosInstance(`/singlePost/${params.id}`),
            element: <UpdateForm/>,
          },
        ]
      },
      {
        path: "/my_visa_application",
        element: <PrivateRouts><MyVisaApplication/></PrivateRouts>
      },
    ]
  },
  {
    path: "/login",
    element: <Login/>
  },
  {
    path: "/register",
    element: <Register/>
  }
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  </StrictMode>
);
