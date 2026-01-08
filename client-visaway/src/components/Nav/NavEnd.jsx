import React, { useContext } from "react";
import { Link } from "react-router-dom";
import NavEndLoggedIn from "./NavEndLoggedIn";
import NavEndLoggedOut from "./NavEndLoggedOut";
import { AuthContext } from "../../Firebase/AuthProvider";

const NavEnd = () => {
  const {user} = useContext(AuthContext)
  
  return (
    <div className="flex gap-1">
      {/* Nav End */}
      {
        user ? <NavEndLoggedIn/> : <NavEndLoggedOut/>
      }
    </div>
  );
};

export default NavEnd;
