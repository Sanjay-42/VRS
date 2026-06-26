import { useState, useEffect, useContext } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import { AuthContext, AuthProvider } from "./context/AuthContext";
import MainLayout from "./layouts/MainLayout"; // Using MainLayout
import Login from "./pages/Login";
import SignUp from "./pages/SignUp";
import Vehicles from "./pages/Vehicles";
import MyBookings from "./pages/MyBookings";
import AddVehicle from "./pages/AddVehicle";
import './App.css'

function App() {
  const [users, setUsers] = useState([]);

  // ---------------- FETCH USERS ----------------
  // Purpose: Load all users from db for login/signup
  useEffect(() => {
    fetch("http://localhost:3000/users")
      .then(res => res.json())
      .then(data => setUsers(data));
  }, []);

  // ---------------- ROUTE PROTECTION ----------------
  // Purpose: Ensure only logged-in users can access protected pages
  const RequireAuth = ({ children, role }) => {
    const { user } = useContext(AuthContext);

    if (user === undefined) return null; // Waiting for user info

    if (!user) return <Navigate to="/login" />; // Redirect if not logged in
    if (role && user.role !== role) return <Navigate to="/vehicles" />; // Role-based redirect

    return children;
  };

  return (
    <AuthProvider>
      <Router>
        {/* ---------------- MAIN LAYOUT ---------------- */}
        {/* Purpose: Wrap all pages to show Navbar + Footer */}
        <MainLayout>
          <Routes>
            {/* ---------------- PUBLIC PAGES ---------------- */}
            <Route path="/login" element={<Login users={users} />} />
            <Route path="/signup" element={<SignUp users={users} setUsers={setUsers} />} />

            {/* ---------------- PROTECTED PAGES ---------------- */}
            <Route
              path="/vehicles"
              element={<RequireAuth><Vehicles users={users} /></RequireAuth>}
            />
            <Route
              path="/my-bookings"
              element={<RequireAuth><MyBookings /></RequireAuth>}
            />
            <Route
              path="/add-vehicle"
              element={<RequireAuth role="admin"><AddVehicle /></RequireAuth>}
            />

            {/* ---------------- DEFAULT ROUTE ---------------- */}
            <Route path="*" element={<Navigate to="/login" />} />
          </Routes>
        </MainLayout>

        {/* ---------------- TOASTER ---------------- */}
        {/* Purpose: Show notifications globally */}
        <Toaster />
      </Router>
    </AuthProvider>
  );
}

export default App;
