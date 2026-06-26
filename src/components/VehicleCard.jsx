const VehicleCard = ({ vehicle, onBook, onCancel, onDelete }) => {
  return (
    <div className="bg-white bg-opacity-70 backdrop-blur-lg shadow-2xl rounded-3xl p-5 m-4 w-64 flex flex-col justify-between transform hover:scale-105 transition-transform duration-300">
      
      {/* Vehicle Image */}
      <img
        src={vehicle.image}
        alt={vehicle.name}
        className="h-40 w-full object-cover rounded-2xl border border-gray-200 shadow-md"
      />

      {/* Vehicle Info */}
      <div className="mt-3">
        <h2 className="font-extrabold text-xl text-indigo-900">
          {vehicle.name}
        </h2>

        <p className="text-gray-700 mt-1">
          Type: <span className="font-medium">{vehicle.type}</span>
        </p>

        <p className="text-gray-700 mt-1">
          Price: <span className="font-medium">${vehicle.price}/day</span>
        </p>

        {/* Availability Badge */}
        <p
          className={`mt-2 font-semibold text-sm inline-block px-3 py-1 rounded-full ${
            vehicle.available
              ? "bg-green-100 text-green-800"
              : "bg-rose-100 text-rose-800"
          }`}
        >
          {vehicle.available ? "Available" : "Booked"}
        </p>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col gap-2 mt-5">
        {/* BOOK BUTTON */}
        {onBook && vehicle.available && (
          <button
            onClick={() => onBook(vehicle)}
            className="w-full bg-cyan-600 text-white py-2 rounded-xl hover:bg-cyan-700 shadow-md transition duration-300 font-semibold"
          >
            Book Now
          </button>
        )}

        {/* CANCEL BUTTON (below Book) */}
        {onCancel && !vehicle.available && (
          <button
            onClick={() => onCancel(vehicle.id)}
            className="w-full bg-yellow-500 text-white py-2 rounded-xl hover:bg-yellow-600 shadow-md transition duration-300 font-semibold"
          >
            Cancel Booking
          </button>
        )}

        {/* DELETE BUTTON (Admin) */}
        {onDelete && (
          <button
            onClick={() => onDelete(vehicle.id)}
            className="w-full bg-rose-600 text-white py-2 rounded-xl hover:bg-rose-700 shadow-md transition duration-300 font-semibold"
          >
            Delete
          </button>
        )}
      </div>
    </div>
  );
};

export default VehicleCard;
