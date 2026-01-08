import { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../../Firebase/AuthProvider";

const Login = () => {
  const [email, setEmail] = useState()
  const [errorMessage, setErrorMessage] = useState()
  const { user, logInToUser, logInWithGoogle, resetPassword } = useContext(AuthContext);
  const navigate = useNavigate();

  // Handle Login
  const handleLogInWithEmail = async (e) => {
    e.preventDefault();

    const email = e.target.email.value;
    const password = e.target.password.value;

    const logIn = await logInToUser(email, password);

    navigate("/");
  };

  // Handle Google Login
  const handleGoogleLogIn = async (e) => {
    const logIn = await logInWithGoogle()
    if (user) {
      navigate("/")
    }
  };

  const handleForgotPassword = async (e) => {
    if(!email){
      setErrorMessage("Insert Email to get Reset Link in your Email")
    }
    resetPassword(email)
    .then(() => {
      alert("Check Email: Varification sent in you email")
    })
    .catch((error) => console.log("Error", error))
  };

  return (
    <div className="bg-base-200 min-h-screen flex justify-center items-center border">
      <div className="flex-col max-w-md w-full lg:flex-row-reverse">
        <div className="card bg-base-100 w-full shadow-2xl p-5">
          <div className="flex justify-center items-center">
            <h3 className="text-2xl font-bold">Log in</h3>
          </div>
          <form
          onSubmit={handleLogInWithEmail}
          className="card-body">
            {/* Email */}
            <div className="form-control">
              <label className="label">
                <span className="label-text">Email</span>
              </label>
              <input
              onChange={(e) => setEmail(e.target.value)}
                type="email"
                name="email"
                placeholder="email"
                className="input input-bordered"
                required
              />
              <p className="text-xs text-red-500">{errorMessage}</p>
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
              <label className="label">
                <a 
                onClick={handleForgotPassword}
                href="#"
                className="label-text-alt link link-hover">
                  Forgot password?
                </a>
              </label>
            </div>
            <div className="form-control mt-6">
              <button className="btn btn-primary">Login</button>
            </div>
            {/* Reg page */}
            <p className="text-sm text-gray-500">
              Don't have an account?
              <span className="font-bold ml-1 hover:underline">
                <Link to={"/register"}>Register</Link>
              </span>
            </p>
          </form>
          <p className="mx-auto text-gray-300 my-3">
            <span className="mx-2 font-bold text-gray-500 text-sm">or,</span>
          </p>

          {/* Google signin */}
          <button onClick={handleGoogleLogIn} className="btn">Log in with Google</button>
        </div>
      </div>
    </div>
  );
};

export default Login;
