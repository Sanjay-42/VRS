import { useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

const SignUp = () => {
  const navigate = useNavigate();

  // ---------------- STATE ----------------
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});

  // ---------------- SUBMIT ----------------
  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validation
    const newErrors = {};
    if (!name.trim()) newErrors.name = "Name is required";
    if (!email.trim()) newErrors.email = "Email is required";
    if (!password.trim()) newErrors.password = "Password is required";

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});

    const newUser = {
      id: Date.now(),
      name,
      email,
      password,
      role: "customer",
    };

    try {
      await fetch("http://localhost:3000/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newUser),
      });

      toast.success("Signup successful! Login now.");
      navigate("/login");
    } catch {
      toast.error("Signup failed");
    }
  };

  // ---------------- UI ----------------
  return (
    <div
      className="min-h-screen flex items-center justify-center"
      style={{
        backgroundImage: `url("https://images4.alphacoders.com/655/thumb-1920-655605.jpg")`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/40"></div>

      {/* Signup Card */}
      <form
        onSubmit={handleSubmit}
        className="relative z-10 bg-white/80 backdrop-blur-xl p-10 rounded-3xl shadow-2xl w-[400px] hover:scale-105 transition-all duration-300"
      >
        {/* Title */}
        <h2 className="text-2xl font-extrabold mb-2 text-center text-indigo-900 drop-shadow">
          Create Account
        </h2>
        <p className="text-center text-gray-700 mb-6">
          Sign up to get started
        </p>

        {/* Name */}
        <label className="block text-gray-800 font-semibold mb-1">
          Name
        </label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter your name"
          className={`w-full px-4 py-2 rounded-xl border mb-1 focus:outline-none focus:ring-4 focus:ring-indigo-400 transition ${
            errors.name ? "border-red-500" : "border-gray-300"
          }`}
        />
        {errors.name && (
          <p className="text-red-500 text-sm mb-2">{errors.name}</p>
        )}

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
          className={`w-full px-4 py-2 rounded-xl border mb-3 focus:outline-none focus:ring-4 focus:ring-indigo-400 transition ${
            errors.password ? "border-red-500" : "border-gray-300"
          }`}
        />
        {errors.password && (
          <p className="text-red-500 text-sm mb-3">{errors.password}</p>
        )}

        {/* Signup Button */}
        <button
          type="submit"
          className="w-full bg-gradient-to-r from-green-500 to-green-600 text-white py-3 rounded-xl font-bold shadow-lg hover:from-green-600 hover:to-green-700 hover:scale-105 transition-all duration-300"
        >
          Sign Up
        </button>

        {/* Login Redirect */}
        <p className="mt-6 text-center text-gray-900">
          Already have an account?{" "}
          <span
            className="text-indigo-700 font-semibold cursor-pointer hover:underline"
            onClick={() => navigate("/login")}
          >
            Login
          </span>
        </p>
      </form>
    </div>
  );
};

export default SignUp;
