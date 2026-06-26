import { useState, useEffect, useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import toast from "react-hot-toast";

const Vehicles = () => {
  const { user } = useContext(AuthContext);

  // ---------------- STATE ----------------
  const [vehicles, setVehicles] = useState([]);
  const [searchType, setSearchType] = useState("");

  // ---------------- BOOKING STATES ----------------
  const [bookingVehicleId, setBookingVehicleId] = useState(null);
  const [bookerName, setBookerName] = useState("");
  const [unit, setUnit] = useState("");
  const [duration, setDuration] = useState("");
  const [vehicleCount, setVehicleCount] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");

  // ---------------- ADMIN EDIT STATES ----------------
  const [editVehicleId, setEditVehicleId] = useState(null);
  const [editName, setEditName] = useState("");
  const [editPrice, setEditPrice] = useState("");
  const [editImage, setEditImage] = useState("");

  // ---------------- FETCH VEHICLES ----------------
  useEffect(() => {
    fetch("http://localhost:3000/vehicles")
      .then(res => res.json())
      .then(data => setVehicles(data))
      .catch(() => toast.error("Failed to load vehicles"));
  }, []);

  // ---------------- FILTER ----------------
  const filteredVehicles = vehicles.filter(v =>
    v.type.toLowerCase().includes(searchType.toLowerCase())
  );

  // ---------------- BOOK VEHICLE ----------------
  const handleBook = (vehicle) => {
    if (!user) return toast.error("Login first");
    if (!bookerName.trim()) return toast.error("Enter booker name");
    if (!phoneNumber.trim()) return toast.error("Enter phone number");
    if (!unit) return toast.error("Select unit");
    if (!duration || duration <= 0) return toast.error("Enter valid duration");
    if (!vehicleCount || vehicleCount <= 0)
      return toast.error("Enter valid number of vehicles");

    let totalPrice;
    switch (unit) {
      case "hours":
        totalPrice = (vehicle.price / 24) * duration;
        break;
      case "days":
        totalPrice = vehicle.price * duration;
        break;
      case "weeks":
        totalPrice = vehicle.price * 7 * duration;
        break;
      case "months":
        totalPrice = vehicle.price * 30 * duration;
        break;
      default:
        totalPrice = vehicle.price * duration;
    }

    totalPrice = Number((totalPrice * vehicleCount).toFixed(2));

    fetch("http://localhost:3000/bookings", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        userId: user.id,
        bookerName,
        phoneNumber,
        vehicleId: vehicle.id,
        vehicleName: vehicle.name,
        duration,
        unit,
        totalPrice,
        status: "BOOKED"
      })
    })
      .then(() =>
        fetch(`http://localhost:3000/vehicles/${vehicle.id}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ available: false })
        })
      )
      .then(() => {
        fetch("http://localhost:3000/vehicles")
          .then(res => res.json())
          .then(data => setVehicles(data));

        toast.success("Booking successful");
        setBookingVehicleId(null);
        setBookerName("");
        setPhoneNumber("");
        setUnit("");
        setDuration("");
        setVehicleCount("");
      })
      .catch(() => toast.error("Booking failed"));
  };

  // ---------------- CANCEL ----------------
  const handleCancel = () => {
    setBookingVehicleId(null);
    setBookerName("");
    setUnit("");
    setDuration("");
    setVehicleCount("");
    toast("Booking cancelled");
  };

  // ---------------- REMOVE VEHICLE ----------------
  const removeVehicle = (id) => {
    fetch(`http://localhost:3000/vehicles/${id}`, { method: "DELETE" })
      .then(() => {
        setVehicles(prev => prev.filter(v => v.id !== id));
        toast.success("Vehicle removed");
      })
      .catch(() => toast.error("Remove failed"));
  };

  // ---------------- UPDATE VEHICLE ----------------
  const updateVehicleDetails = (id) => {
    if (!editName || !editPrice || !editImage)
      return toast.error("Fill all fields");

    fetch(`http://localhost:3000/vehicles/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },

      body: JSON.stringify({
        name: editName,
        price: Number(editPrice),
        image: editImage
      })
    })
      .then(() => {
        setVehicles(prev =>
          prev.map(v =>
            v.id === id
              ? { ...v, name: editName, price: Number(editPrice), image: editImage }
              : v
          )
        );

        toast.success("Vehicle updated");

        setEditVehicleId(null);
        setEditName("");
        setEditPrice("");
        setEditImage("");
      })
      .catch(() => toast.error("Update failed"));
  };

  // ---------------- UI ----------------
  return (
    <div
      className="min-h-screen pt-24 px-6 bg-black/40 backdrop-blur-sm"
      style={{
        backgroundImage: `url("https://www.zilliondesigns.com/blog/wp-content/uploads/Car-Logo-Designs.jpg")`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat"
      }}
    >
      {/* TITLE + SEARCH */}
      <div className="flex flex-col sm:flex-row items-center justify-center gap-8 mb-12">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-500 drop-shadow-lg">
          Available Vehicles
        </h1>

        <input
          type="text"
          placeholder="Search by type (Car / Bike)"
          value={searchType}
          onChange={(e) => setSearchType(e.target.value)}
          className="w-80 px-5 py-3 rounded-full bg-white/90 text-gray-800 shadow-lg focus:ring-4 focus:ring-indigo-400 outline-none"
        />
      </div>

      {/* VEHICLE LIST */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {filteredVehicles.map(v => (
          <div
            key={v.id}
            className="bg-white/80 backdrop-blur-xl p-5 rounded-3xl shadow-2xl hover:scale-105 transition"
          >
            <img
              src={v.image}
              alt={v.name}
              className="h-44 w-full object-cover rounded-2xl shadow mb-4"
            />

            <h2 className="text-xl font-bold text-indigo-900">{v.name}</h2>
            <p className="text-gray-700">Type: {v.type}</p>
            <p className="text-gray-700">₹{v.price} / day</p>

            <p
              className={`inline-block mt-2 px-3 py-1 rounded-full text-sm font-semibold ${v.available
                  ? "bg-green-100 text-green-700"
                  : "bg-red-100 text-red-700"
                }`}
            >
              {v.available ? "Available" : "Booked"}
            </p>

            {/* ADMIN */}
            {user?.role === "admin" && (
              <div className="mt-3">

                {editVehicleId === v.id ? (
                  <>
                    {/* EDIT INPUTS */}
                    <input
                      className="border p-2 w-full rounded-xl mb-2"
                      value={editName}
                      onChange={e => setEditName(e.target.value)}
                      placeholder="Vehicle Name"
                    />

                    <input
                      type="number"
                      className="border p-2 w-full rounded-xl mb-2"
                      value={editPrice}
                      onChange={e => setEditPrice(e.target.value)}
                      placeholder="Price"
                    />

                    <input
                      className="border p-2 w-full rounded-xl mb-2"
                      value={editImage}
                      onChange={e => setEditImage(e.target.value)}
                      placeholder="Image URL"
                    />

                    {/* SAVE BUTTON */}
                    <button
                      onClick={() => updateVehicleDetails(v.id)}
                      className="bg-blue-600 text-white w-full py-2 rounded-xl"
                    >
                      Save Changes
                    </button>
                  </>
                ) : (
                  <>
                    {/* UPDATE BUTTON */}
                    <button
                      onClick={() => {
                        setEditVehicleId(v.id);
                        setEditName(v.name);
                        setEditPrice(v.price);
                        setEditImage(v.image);
                      }}
                      className="bg-yellow-500 text-white w-full py-2 rounded-xl mt-2"
                    >
                      Update
                    </button>

                    {/* REMOVE BUTTON */}
                    <button
                      onClick={() => removeVehicle(v.id)}
                      className="bg-red-600 text-white w-full py-2 rounded-xl mt-2"
                    >
                      Remove
                    </button>
                  </>
                )}

              </div>
            )}

            {/* USER BOOKING */}
            {user?.role !== "admin" && v.available && bookingVehicleId !== v.id && (
              <button
                onClick={() => setBookingVehicleId(v.id)}
                className="bg-green-600 text-white w-full mt-4 py-2 rounded-xl font-semibold"
              >
                Book Now
              </button>
            )}


            {bookingVehicleId === v.id && (
              <div className="mt-4">
                <input
                  placeholder="Booker Name"
                  className="border p-2 w-full rounded-xl mb-2"
                  value={bookerName}
                  onChange={e => setBookerName(e.target.value)}
                />

                <input
  type="tel"
  maxLength={10}
  placeholder="Phone Number"
  className="border p-2 w-full rounded-xl mb-2"
  value={phoneNumber}
  onChange={e => setPhoneNumber(e.target.value)}
/>

                <input
                  type="number"
                  placeholder="No of Vehicles"
                  className="border p-2 w-full rounded-xl mb-2"
                  value={vehicleCount}
                  onChange={e => setVehicleCount(e.target.value)}
                />

                <select
                  className="border p-2 w-full rounded-xl mb-2"
                  value={unit}
                  onChange={e => setUnit(e.target.value)}
                >
                  <option value="">Select Unit</option>
                  <option value="hours">Hours</option>
                  <option value="days">Days</option>
                  <option value="weeks">Weeks</option>
                  <option value="months">Months</option>
                </select>

                <input
                  type="number"
                  placeholder="Duration"
                  className="border p-2 w-full rounded-xl mb-2"
                  onChange={e => setDuration(e.target.value)}
                />

                <button
                  onClick={() => handleBook(v)}
                  className="bg-indigo-600 text-white w-full py-2 rounded-xl font-semibold"
                >
                  Confirm Booking
                </button>

                <button
                  onClick={handleCancel}
                  className="bg-red-500 text-white w-full py-2 mt-2 rounded-xl"
                >
                  Cancel
                </button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Vehicles;
