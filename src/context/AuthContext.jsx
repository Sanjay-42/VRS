import { createContext, useState } from "react";
import toast from "react-hot-toast";

// ---------------- AUTH CONTEXT ----------------
// Purpose: Provide global authentication state and functions
export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  // ---------------- STATE ----------------
  const [user, setUser] = useState(null); // store logged-in user

  // ---------------- LOGIN FUNCTION ----------------
  // Purpose: Authenticate user based on email, password, and role
  const login = async (email, password, role) => {
    try {
      // Fetch all users from backend
      const res = await fetch("http://localhost:3000/users");
      const users = await res.json();

      // Find matching user
      const existingUser = users.find(
        u => u.email === email && u.password === password && u.role === role
      );

      if (existingUser) {
        setUser(existingUser); // update auth state
        toast.success(`Welcome ${existingUser.name}`);
        return existingUser;
      } else {
        return null;
      }
    } catch (err) {
      toast.error("Login failed");
      console.error(err);
    }
  };

  // ---------------- LOGOUT FUNCTION ----------------
  // Purpose: Clear user session
  const logout = () => {
    setUser(null); // reset auth state
  };

  // ---------------- CONTEXT PROVIDER ----------------
  return (
    <AuthContext.Provider value={{ user, setUser, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
