import { Bird } from "lucide-react";
import { NavLink } from "react-router-dom";

const NavStart = () => {
  return (
    <div className="flex items-center">
      {/* Nav Start */}
      <div className="dropdown z-50">
        <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M4 6h16M4 12h8m-8 6h16"
            />
          </svg>
        </div>
        <ul
          tabIndex={0}
          className="menu menu-sm dropdown-content bg-base-100 rounded-box z-[1] mt-3 w-52 p-2 shadow "
        >
          <li>
            <NavLink to={"/"}>Home</NavLink>
          </li>
          <li>
            <NavLink to={"/all_visas"}>All Visas</NavLink>
          </li>
          <li>
            <NavLink to={"/add_visa"}>Add Visa</NavLink>
          </li>
          <li>
            <NavLink to={"/my_added_visas"}>My Added Visas</NavLink>
          </li>
          <li>
            <NavLink to={"/my_visa_application"}>My Visa Application</NavLink>
          </li>
        </ul>
      </div>
      <a className="text-xl text-[#e6005c] flex items-center font-bold italic"><span className="text-2xl">Visaway</span><Bird size={30} color="#e6005c" /></a>
    </div>
  );
};

export default NavStart;
