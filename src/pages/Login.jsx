import { useState, useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

const Login = () => {
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  // ---------------- STATE ----------------
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("customer");
  const [errors, setErrors] = useState({});

  // ---------------- SUBMIT ----------------
  const handleSubmit = async (e) => {
    e.preventDefault();

    const newErrors = {};
    if (!email.trim()) newErrors.email = "Email is required";
    if (!password.trim()) newErrors.password = "Password is required";
    if (!role.trim()) newErrors.role = "Role is required";

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    setErrors({});

    const loggedInUser = await login(email, password, role);
    if (loggedInUser) {
      navigate(role === "admin" ? "/add-vehicle" : "/vehicles");
    } else {
      toast.error("Invalid credentials");
    }
  };

  // ---------------- UI ----------------
  return (
    <div
      className="min-h-screen flex items-center justify-center"
      style={{
        backgroundImage: `url("https://www.zilliondesigns.com/blog/wp-content/uploads/Car-Logo-Designs.jpg")`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/40"></div>

      {/* Login Card */}
      <form
        onSubmit={handleSubmit}
        className="relative z-10 bg-white/80 backdrop-blur-xl p-8 rounded-3xl shadow-2xl w-[380px] hover:scale-105 transition-all duration-300"
      >
        {/* Title */}
        <h2 className="text-2xl font-extrabold text-center text-indigo-900 mb-2 drop-shadow">
          Vehicle Rental System
        </h2>
        <p className="text-center text-gray-700 mb-6">
          Login to continue
        </p>

        {/* Email */}
        <label className="block text-gray-800 font-semibold mb-1">
          Email
        </label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter your email"
          className={`w-full px-4 py-2 rounded-xl border mb-1 focus:outline-none focus:ring-4 focus:ring-indigo-400 transition ${
            errors.email ? "border-red-500" : "border-gray-300"
          }`}
        />
        {errors.email && (
          <p className="text-red-500 text-sm mb-2">{errors.email}</p>
        )}

        {/* Password */}
        <label className="block text-gray-800 font-semibold mb-1">
          Password
        </label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Enter your password"
          className={`w-full px-4 py-2 rounded-xl border mb-1 focus:outline-none focus:ring-4 focus:ring-indigo-400 transition ${
            errors.password ? "border-red-500" : "border-gray-300"
          }`}
        />
        {errors.password && (
          <p className="text-red-500 text-sm mb-2">{errors.password}</p>
        )}

        {/* Role */}
        <label className="block text-gray-800 font-semibold mb-1">
          Role
        </label>
        <select
          value={role}
          onChange={(e) => setRole(e.target.value)}
          className={`w-full px-4 py-2 rounded-xl border mb-4 focus:outline-none focus:ring-4 focus:ring-indigo-400 transition ${
            errors.role ? "border-red-500" : "border-gray-300"
          }`}
        >
          <option value="customer">Customer</option>
          <option value="admin">Admin</option>
        </select>

        {/* Login Button */}
        <button
          type="submit"
          className="w-full bg-gradient-to-r from-green-500 to-green-600 text-white py-3 rounded-xl font-bold shadow-lg hover:from-green-600 hover:to-green-700 hover:scale-105 transition-all duration-300"
        >
          Login
        </button>

        {/* Signup */}
        <p className="mt-5 text-center text-gray-900">
          Don&apos;t have an account?{" "}
          <span
            className="text-indigo-700 font-semibold cursor-pointer hover:underline"
            onClick={() => navigate("/signup")}
          >
            Signup
          </span>
        </p>
      </form>
    </div>
  );
};

export default Login;
