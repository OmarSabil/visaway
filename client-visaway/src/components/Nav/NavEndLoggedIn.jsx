import { useContext } from "react";
import { AuthContext } from "../../Firebase/AuthProvider";
import { useNavigate } from "react-router-dom";

const NavEndLoggedIn = () => {
    const {logOutFromUser} = useContext(AuthContext)

    const navigate = useNavigate()
    const handleLogOut = () =>{
        logOutFromUser()
        navigate("/")
    }
    return (
        <div>
            <button onClick={handleLogOut} className="btn">Log out</button>
        </div>
    );
};

export default NavEndLoggedIn;