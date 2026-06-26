import { Link, useNavigate } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import toast from "react-hot-toast";

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav
      className="fixed top-0 left-0 w-full z-50 flex justify-between items-center px-8 py-4 shadow-lg"
      style={{ background: "linear-gradient(90deg, #0f2027, #203a43, #2c5364)" }}
    >
      {/* LOGO */}
      <Link to="/" className="flex items-center gap-3 ">
        <img
          src="https://img.freepik.com/premium-vector/vector-car-logo-design-illus_714931-352.jpg"
          alt="Vehicle Logo"
          className="w-10 h-10 rounded-full"
        />
        <span
          className="text-white text-3xl font-bold"
          style={{
            fontFamily: "'Pacifico', cursive",
            letterSpacing: "1px",
            textShadow: "2px 2px 4px rgba(0,0,0,0.5)"
          }}
        >
          Vehicle Rental System
        </span>
      </Link>

      {/* NAV LINKS */}
      <div className="flex items-center gap-6">
        <Link className="text-white hover:text-yellow-400 transition" to="/vehicles">
          Vehicles
        </Link>

        {user?.role === "admin" && (
          <Link className="text-white hover:text-yellow-400 transition" to="/add-vehicle">
            Add Vehicle
          </Link>
        )}

        {user && (
          <Link className="text-white hover:text-yellow-400 transition" to="/my-bookings">
            My Bookings
          </Link>
        )}

        {/* AUTH */}
        {user ? (
          <div className="flex items-center gap-3">
            <div
              className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-white
                ${user.role === "admin" ? "bg-red-600" : "bg-green-600"}`}
            >
              {user.name.charAt(0).toUpperCase()}
            </div>
            <span className="text-white font-medium">{user.name}</span>
            <button
              onClick={handleLogout}
              className="bg-yellow-400 px-3 py-1 rounded hover:bg-yellow-500 font-semibold transition"
            >
              Logout
            </button>
          </div>
        ) : (
          <>
            <Link
              to="/login"
              className="bg-yellow-400 px-4 py-2 rounded hover:bg-yellow-500 font-semibold transition"
            >
              Login
            </Link>
            <Link
              to="/signup"
              className="border border-yellow-400 text-yellow-400 px-4 py-2 rounded hover:bg-yellow-400 hover:text-black font-semibold transition"
            >
              Signup
            </Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
