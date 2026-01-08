import { Link } from "react-router-dom";

const NavEndLoggedOut = () => {
  return (
    <div>
      <Link to={"/login"} className="btn">
        Log in
      </Link>
      <Link to={"/register"} className="btn">
        Register
      </Link>
    </div>
  );
};

export default NavEndLoggedOut;
