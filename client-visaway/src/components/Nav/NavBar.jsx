import NavCenter from "./NavCenter";
import NavEnd from "./NavEnd";
import NavStart from "./NavStart";

const NavBar = () => {
  return (
    <div className="navbar bg-base-100">
        {/* Nav Start */}
      <div className="navbar-start">
        <NavStart/>
      </div>
      {/* Nav Center */}
      <div className="navbar-center hidden lg:flex">
        <NavCenter/>
      </div>
      {/* Nav End */}
      <div className="navbar-end">
        <NavEnd/>
      </div>
    </div>
  );
};

export default NavBar;
