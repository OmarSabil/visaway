import { useContext } from "react";
import { NavLink } from "react-router-dom";
import { AuthContext } from "../../Firebase/AuthProvider";

const NavCenter = () => {
  const { user } = useContext(AuthContext);
  return (
    <div>
      {/* Nav Center */}
      <ul className="menu menu-horizontal px-1">
        <li>
          <NavLink to={"/"}>Home</NavLink>
        </li>
        <li>
          <NavLink to={"/all_visas"}>All Visas</NavLink>
        </li>

        <li>{user && <NavLink to={"/add_visa"}>Add Visa</NavLink>}</li>
        <li>
          {user && <NavLink to={"/my_added_visas"}>My Added Visas</NavLink>}
        </li>
        <li>
          {user && (
            <NavLink to={"/my_visa_application"}>My Visa Application</NavLink>
          )}
        </li>
      </ul>
    </div>
  );
};

export default NavCenter;
