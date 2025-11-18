import { Link, NavLink, useNavigate } from "react-router-dom";
import logoPng from "../assets/logo3.jpg";
import userIcon from "../assets/user.png";
import { useContext } from "react";
import { AuthContext } from "../provider/AuthProvider";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Navbar = () => {
  const { user, logOut } = useContext(AuthContext);
  const navigate = useNavigate();

  // 🔹 handle logout
  const handleLogout = () => {
    logOut()
      .then(() => {
        toast.success("Logout Successfully 👋");
        navigate("/auth/register");
      })
      .catch((error) => {
        toast.error(error.message);
      });
  };

  return (
    <div className="shadow-sm sticky top-0 z-50 bg-base-100">
      <div className="navbar container mx-auto">
        {/* 🔹 Left section */}
        <div className="navbar-start">
          <div className="dropdown">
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
              tabIndex={-1}
              className="menu menu-sm dropdown-content bg-base-100 rounded-box z-[1] mt-3 w-52 p-2 shadow"
            >
              <li className="font-bold">
                <NavLink to="/">Home</NavLink>
              </li>
              <li className="font-bold">
                <NavLink to="/service">Services</NavLink>
              </li>
              <li className="font-bold">
                <NavLink to="/profile">Profile</NavLink>
              </li>
            </ul>
          </div>

          <div className="flex items-center">
            <img className="w-20" src={logoPng} alt="Logo" />
            <h2 className="md:text-2xl font-bold">Warm Paws</h2>
          </div>
        </div>

        {/* 🔹 Center links */}
        <div className="navbar-center hidden lg:flex">
          <ul className="flex items-center gap-4">
            <li className="font-bold">
              <NavLink
                className={({ isActive }) =>
                  isActive ? "text-[#097A7D] underline" : ""
                }
                to="/"
              >
                Home
              </NavLink>
            </li>
            <li className="font-bold">
              <NavLink
                className={({ isActive }) =>
                  isActive ? "text-[#097A7D] underline" : ""
                }
                to="/service"
              >
                Services
              </NavLink>
            </li>
            <li className="font-bold">
              <NavLink
                className={({ isActive }) =>
                  isActive ? "text-[#097A7D] underline" : ""
                }
                to="/profile"
              >
                Profile
              </NavLink>
            </li>
          </ul>
        </div>

      
        <div className="navbar-end flex items-center gap-3">
          {user ? (
            <>
              {user.photoURL ? (
                <img
                  src={user.photoURL}
                  alt="User"
                  className="w-10 h-10 rounded-full border border-gray-300"
                />
              ) : ''}
              <span className="font-semibold">{user.displayName}</span>
              <button
                onClick={handleLogout}
                className="btn bg-gradient-to-r from-[#27B1D8] to-[#3DDF9A] text-white font-bold border-none"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                to="/auth/login"
                className="btn bg-gradient-to-r from-[#27B1D8] to-[#3DDF9A] text-white font-bold border-none"
              >
                Login
              </Link>
              <Link
                to="/auth/register"
                className="btn bg-gradient-to-r from-[#654FD8] to-[#832F94] text-white font-bold border-none"
              >
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Navbar;
