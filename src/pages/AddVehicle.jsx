import { useState } from "react";
import toast from "react-hot-toast";

const AddVehicle = () => {
  // ---------------- STATE ----------------
  const [name, setName] = useState("");
  const [type, setType] = useState("Car");
  const [price, setPrice] = useState("");
  const [image, setImage] = useState("");

  // ---------------- HANDLE ADD VEHICLE ----------------
  const handleAdd = (e) => {
    e.preventDefault();

    if (!name.trim() || !price || !image.trim()) {
      return toast.error("Please fill all fields!");
    }

    fetch("http://localhost:3000/vehicles", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name,
        type,
        price: Number(price),
        available: true,
        image
      })
    })
      .then(() => {
        toast.success("Vehicle added successfully!");
        setName("");
        setType("Car");
        setPrice("");
        setImage("");
      })
      .catch(() => toast.error("Failed to add vehicle"));
  };

  // ---------------- UI ----------------
  return (
    <div
      className="pt-24 min-h-screen flex items-center justify-center relative"
      style={{
        backgroundImage:
          "url('https://wallpapers.com/images/hd/nice-car-red-porsche-ahqos2n62xkistmj.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm"></div>

      {/* Form */}
      <form
        onSubmit={handleAdd}
        className="relative w-[420px] bg-white/90 backdrop-blur-xl
        p-8 rounded-3xl border border-white/40
        shadow-[0_25px_60px_rgba(0,0,0,0.35)]"
      >
        <h1
          className="text-3xl font-extrabold text-center mb-8
          bg-gradient-to-r from-emerald-700 via-teal-600 to-cyan-600
          bg-clip-text text-transparent"
        >
          Add New Vehicle
        </h1>

        {/* Vehicle Name */}
        <div className="mb-4">
          <label className="block text-sm font-semibold text-gray-700 mb-1">
            Vehicle Name
          </label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full px-4 py-2.5 rounded-xl border border-gray-300
            focus:outline-none focus:ring-4 focus:ring-emerald-400/40
            focus:border-emerald-500 transition"
          />
        </div>

        {/* Vehicle Type */}
        <div className="mb-4">
          <label className="block text-sm font-semibold text-gray-700 mb-1">
            Vehicle Type
          </label>
          <select
            value={type}
            onChange={(e) => setType(e.target.value)}
            className="w-full px-4 py-2.5 rounded-xl border border-gray-300
            focus:outline-none focus:ring-4 focus:ring-emerald-400/40
            focus:border-emerald-500 transition"
          >
            <option value="Car">Car</option>
            <option value="Bike">Bike</option>
          </select>
        </div>

        {/* Price */}
        <div className="mb-4">
          <label className="block text-sm font-semibold text-gray-700 mb-1">
            Price per Day (₹)
          </label>
          <input
            type="number"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            className="w-full px-4 py-2.5 rounded-xl border border-gray-300
            focus:outline-none focus:ring-4 focus:ring-emerald-400/40
            focus:border-emerald-500 transition"
          />
        </div>

        {/* Image URL */}
        <div className="mb-6">
          <label className="block text-sm font-semibold text-gray-700 mb-1">
            Image URL
          </label>
          <input
            type="text"
            value={image}
            onChange={(e) => setImage(e.target.value)}
            className="w-full px-4 py-2.5 rounded-xl border border-gray-300
            focus:outline-none focus:ring-4 focus:ring-emerald-400/40
            focus:border-emerald-500 transition"
          />
        </div>

        {/* Button */}
        <button
          type="submit"
          className="w-full py-3 rounded-2xl font-semibold text-white
          bg-gradient-to-r from-emerald-600 to-teal-600
          hover:from-emerald-700 hover:to-teal-700
          shadow-lg hover:shadow-xl hover:-translate-y-0.5
          transition-all duration-300"
        >
        Add Vehicle
        </button>
      </form>
    </div>
  );
};

export default AddVehicle;
