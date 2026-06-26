import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

// Purpose: Provides consistent layout for all pages
// Navbar at top, Footer at bottom, and content in between
const MainLayout = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col bg-gray-100">
      
      {/* ---------------- NAVBAR ---------------- */}
      <Navbar />

      {/* ---------------- MAIN CONTENT ---------------- */}
      {/* flex-1 ensures main grows to fill available space */}
      <main className="flex-1">
        {children}
      </main>

      {/* ---------------- FOOTER ---------------- */}
      {/* Always visible at bottom of page */}
      
      <Footer />
    </div>
  );
};

export default MainLayout;
