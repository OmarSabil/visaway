import { useContext } from "react";
import { AuthContext } from "../Firebase/AuthProvider";
import { Navigate } from "react-router-dom";

const PrivateRouts = ({ children }) => {
  const { user, isLoading } = useContext(AuthContext);
  if (user) {
    return children;
  }
  if (isLoading) {
    return (
        <div className="w-full h-screen flex flex-col items-center justify-center">
      <div className="flex items-center justify-center text-[#e6005c]">
        <span className="loading loading-ring loading-xs"></span>
      </div>

      <div className="flex items-center justify-center text-[#e6005c]">
        <span className="loading loading-ring loading-sm"></span>
        <span className="loading loading-ring loading-xs"></span>
        <span className="loading loading-ring loading-sm"></span>
      </div>

      <div className="flex items-center justify-center text-[#e6005c]">
        <span className="loading loading-ring loading-md"></span>
        <span className="loading loading-ring loading-sm"></span>
        <span className="loading loading-ring loading-xs"></span>
        <span className="loading loading-ring loading-lg"></span>
        <span className="loading loading-ring loading-xs"></span>
        <span className="loading loading-ring loading-sm"></span>
        <span className="loading loading-ring loading-md"></span>
      </div>

      <div className="flex items-center justify-center text-[#e6005c]">
        <span className="loading loading-ring loading-sm"></span>
        <span className="loading loading-ring loading-xs"></span>
        <span className="loading loading-ring loading-sm"></span>
      </div>

      <div className="flex items-center justify-center text-[#e6005c]">
        <span className="loading loading-ring loading-xs"></span>
      </div>
        </div>
    );
  }
  return <Navigate to={"/login"} />;
};

export default PrivateRouts;
