import { useEffect, useState, useContext } from "react";
import axios from "axios";
import { AuthContext } from "../context/AuthContext";
import toast from "react-hot-toast";

const MyBookings = () => {
  const { user } = useContext(AuthContext);

  // ---------------- STATE ----------------
  const [bookings, setBookings] = useState([]);
  const [vehicles, setVehicles] = useState([]);
  const [users, setUsers] = useState([]);

  // ---------------- FETCH DATA ----------------
  const loadData = async () => {
    try {
      const [bRes, vRes, uRes] = await Promise.all([
        axios.get("http://localhost:3000/bookings"),
        axios.get("http://localhost:3000/vehicles"),
        axios.get("http://localhost:3000/users"),
      ]);

      setVehicles(vRes.data);
      setUsers(uRes.data);

      if (user.role === "admin") {
        setBookings(bRes.data);
      } else {
        setBookings(bRes.data.filter(b => b.userId === user.id));
      }
    } catch {
      toast.error("Failed to load bookings");
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  // ---------------- CANCEL BOOKING ----------------
  const cancelBooking = async (bookingId) => {
    try {
      const booking = bookings.find(b => b.id === bookingId);
      if (!booking) return;

      await axios.delete(`http://localhost:3000/bookings/${bookingId}`);
      await axios.patch(`http://localhost:3000/vehicles/${booking.vehicleId}`, {
        available: true,
      });

      toast.success("Booking cancelled successfully");
      loadData();
    } catch {
      toast.error("Failed to cancel booking");
    }
  };

  // ---------------- MERGE DATA ----------------
  const merged = bookings
    .map(b => {
      const vehicle = vehicles.find(v => v.id === b.vehicleId);
      if (!vehicle) return null;

      return {
        ...b,
        vehicleName: vehicle.name,
        vehicleType: vehicle.type,
        vehicleImage: vehicle.image,
      };
    })
    .filter(Boolean);

  return (
    <div
      className="pt-28 min-h-screen px-6"
      style={{
        backgroundImage:
          "url('https://www.procycles.com.au/cdn/shop/collections/img-header-ktm.jpg?v=1688522193')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      {/* ---------------- TITLE ---------------- */}
      <h1 className="text-3xl md:text-4xl font-bold text-center mb-10 text-black drop-shadow-lg">
        {user.role === "admin" ? "All Bookings" : "My Bookings"}
      </h1>

      {/* ---------------- NO BOOKINGS ---------------- */}
      {merged.length === 0 ? (
        <div className="flex justify-center items-center mt-20">
          <p
            className="text-3xl md:text-4xl text-white text-center"
            style={{ fontFamily: "'Pacifico', cursive" }}
          >
            {user.role === "admin"
              ? "No bookings found."
              : "Still not booked? Book now and enjoy your ride!"}
          </p>
        </div>
      ) : (
        <div className="flex flex-wrap justify-center gap-8 pb-12">
          {merged.map(b => (
            <div
              key={b.id}
              className="w-80 bg-white bg-opacity-80 backdrop-blur-xl rounded-3xl shadow-2xl p-5 flex flex-col transform hover:scale-105 transition-all duration-300"
            >
              {/* VEHICLE IMAGE */}
              <img
                src={b.vehicleImage}
                alt={b.vehicleName}
                className="h-40 w-full object-cover rounded-2xl shadow-md border"
              />

              {/* DETAILS */}
              <div className="mt-4 space-y-1">
                <h2 className="text-xl font-bold text-indigo-900">
                  {b.vehicleName}
                </h2>
                <p className="text-gray-700">
                  <b>Booked By:</b> {b.bookerName}
                </p>
                <p className="text-gray-700">
                  <b>Phone:</b> {b.phoneNumber}
                </p>
                <p className="text-gray-700">
                  <b>Type:</b> {b.vehicleType}
                </p>
                <p className="text-gray-700">
                  <b>Duration:</b> {b.duration} {b.unit}
                </p>
                <p className="text-lg font-semibold text-green-700">
                  Total: ₹{b.totalPrice}
                </p>
              </div>

              {/* ACTION */}
              {user.role === "customer" && (
                <button
                  onClick={() => cancelBooking(b.id)}
                  className="mt-4 bg-gradient-to-r from-red-500 to-red-700 text-white py-2 rounded-xl font-bold shadow-lg hover:scale-105 transition-all"
                >
                  Cancel Booking
                </button>
              )}

              {user.role === "admin" && (
                <p className="mt-4 text-center text-sm text-gray-500 italic">
                  Admin view only
                </p>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyBookings;
