import { useState, useEffect } from "react";
import { bookingAPI } from "../services/api";

function BookingManager() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    number: "",
    firstName: "",
    lastName: "",
    from: "",
    to: "",
    date: "",
  });

  useEffect(() => {
    loadBookings();
  }, []);

  const loadBookings = async () => {
    setLoading(true);
    setError("");
    try {
      const response = await bookingAPI.getAllBookings();
      setBookings(response.data);
    } catch (err) {
      setError("Failed to load bookings: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess("");

    try {
      if (editingId) {
        await bookingAPI.updateBooking(editingId, formData);
        setSuccess("✅ Booking updated successfully!");
      } else {
        await bookingAPI.createBooking(formData);
        setSuccess("✅ Booking created successfully!");
      }

      resetForm();
      loadBookings();
      setTimeout(() => setSuccess(""), 3000);
    } catch (err) {
      setError("❌ Failed to save booking: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (booking) => {
    setFormData({
      number: booking.number,
      firstName: booking.firstName,
      lastName: booking.lastName,
      from: booking.from,
      to: booking.to,
      date: booking.date,
    });
    setEditingId(booking.id);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (!confirm("Are you sure you want to delete this booking?")) return;

    setLoading(true);
    setError("");
    try {
      await bookingAPI.deleteBooking(id);
      setSuccess("✅ Booking deleted successfully!");
      loadBookings();
      setTimeout(() => setSuccess(""), 3000);
    } catch (err) {
      setError("❌ Failed to delete booking: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = async (id) => {
    if (!confirm("Are you sure you want to cancel this booking?")) return;

    setLoading(true);
    setError("");
    try {
      const response = await bookingAPI.cancelBooking(id);
      setSuccess(response.data);
      loadBookings();
      setTimeout(() => setSuccess(""), 3000);
    } catch (err) {
      setError("❌ Failed to cancel booking: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setFormData({
      number: "",
      firstName: "",
      lastName: "",
      from: "",
      to: "",
      date: "",
    });
    setEditingId(null);
    setShowForm(false);
  };

  return (
    <div className="h-full flex flex-col space-y-6">
      {/* Header with Stats */}
      <div className="bg-gradient-to-r from-blue-500 to-cyan-500 rounded-2xl p-8 shadow-2xl text-white">
        <div className="flex justify-between items-center">
          <div>
            <h2 className="text-4xl font-bold mb-2 flex items-center space-x-3">
              <span>✈️</span>
              <span>Booking Management</span>
            </h2>
            <p className="text-blue-100 text-lg">
              Manage your flight bookings with ease
            </p>
          </div>
          <div className="flex items-center space-x-6">
            <div className="text-center bg-white/20 backdrop-blur-sm rounded-xl px-8 py-4">
              <div className="text-5xl font-bold">{bookings.length}</div>
              <div className="text-blue-100 text-sm mt-1">Total Bookings</div>
            </div>
            <button
              onClick={() => setShowForm(!showForm)}
              className={`px-8 py-4 rounded-xl font-bold text-lg transition-all duration-300 shadow-xl transform hover:scale-105 ${
                showForm
                  ? "bg-white text-red-500 hover:bg-red-50"
                  : "bg-white text-blue-600 hover:bg-blue-50"
              }`}
            >
              {showForm ? "✕ Close Form" : "+ New Booking"}
            </button>
          </div>
        </div>
      </div>

      {/* Notifications */}
      {error && (
        <div className="p-5 bg-red-50 border-l-4 border-red-500 rounded-xl shadow-lg animate-slideIn">
          <p className="text-red-700 font-semibold text-lg">{error}</p>
        </div>
      )}

      {success && (
        <div className="p-5 bg-green-50 border-l-4 border-green-500 rounded-xl shadow-lg animate-slideIn">
          <p className="text-green-700 font-semibold text-lg">{success}</p>
        </div>
      )}

      {/* Form */}
      {showForm && (
        <div className="bg-white rounded-2xl shadow-2xl border-2 border-blue-200 p-8 animate-fadeIn">
          <h3 className="text-3xl font-bold mb-8 text-gray-800 flex items-center space-x-3">
            <span>{editingId ? "✏️" : "➕"}</span>
            <span>{editingId ? "Edit Booking" : "Create New Booking"}</span>
          </h3>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-700 uppercase tracking-wide">
                  Booking Number
                </label>
                <input
                  type="text"
                  name="number"
                  value={formData.number}
                  onChange={handleInputChange}
                  placeholder="e.g., BK001"
                  required
                  className="w-full px-5 py-4 text-lg border-2 border-gray-300 rounded-xl focus:ring-4 focus:ring-blue-500/50 focus:border-blue-500 focus:outline-none transition-all duration-200 hover:border-gray-400"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-700 uppercase tracking-wide">
                  First Name
                </label>
                <input
                  type="text"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleInputChange}
                  placeholder="John"
                  required
                  className="w-full px-5 py-4 text-lg border-2 border-gray-300 rounded-xl focus:ring-4 focus:ring-blue-500/50 focus:border-blue-500 focus:outline-none transition-all duration-200 hover:border-gray-400"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-700 uppercase tracking-wide">
                  Last Name
                </label>
                <input
                  type="text"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleInputChange}
                  placeholder="Doe"
                  required
                  className="w-full px-5 py-4 text-lg border-2 border-gray-300 rounded-xl focus:ring-4 focus:ring-blue-500/50 focus:border-blue-500 focus:outline-none transition-all duration-200 hover:border-gray-400"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-700 uppercase tracking-wide">
                  From
                </label>
                <input
                  type="text"
                  name="from"
                  value={formData.from}
                  onChange={handleInputChange}
                  placeholder="New York"
                  required
                  className="w-full px-5 py-4 text-lg border-2 border-gray-300 rounded-xl focus:ring-4 focus:ring-blue-500/50 focus:border-blue-500 focus:outline-none transition-all duration-200 hover:border-gray-400"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-700 uppercase tracking-wide">
                  To
                </label>
                <input
                  type="text"
                  name="to"
                  value={formData.to}
                  onChange={handleInputChange}
                  placeholder="Los Angeles"
                  required
                  className="w-full px-5 py-4 text-lg border-2 border-gray-300 rounded-xl focus:ring-4 focus:ring-blue-500/50 focus:border-blue-500 focus:outline-none transition-all duration-200 hover:border-gray-400"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-700 uppercase tracking-wide">
                  Date
                </label>
                <input
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={handleInputChange}
                  required
                  className="w-full px-5 py-4 text-lg border-2 border-gray-300 rounded-xl focus:ring-4 focus:ring-blue-500/50 focus:border-blue-500 focus:outline-none transition-all duration-200 hover:border-gray-400"
                />
              </div>
            </div>
            <div className="flex gap-4 pt-4">
              <button
                type="submit"
                disabled={loading}
                className="flex-1 px-8 py-5 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-xl font-bold text-lg hover:shadow-2xl hover:shadow-blue-500/50 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-105"
              >
                {loading
                  ? "⏳ Saving..."
                  : editingId
                  ? "💾 Update Booking"
                  : "✨ Create Booking"}
              </button>
              <button
                type="button"
                onClick={resetForm}
                className="px-8 py-5 bg-gray-200 text-gray-700 rounded-xl font-bold text-lg hover:bg-gray-300 transition-all duration-300 transform hover:scale-105"
              >
                ✕ Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Bookings Table */}
      <div className="flex-1 bg-white rounded-2xl shadow-2xl border-2 border-gray-200 overflow-hidden">
        {loading && !showForm ? (
          <div className="h-full flex items-center justify-center p-12">
            <div className="text-center">
              <div className="inline-block animate-spin rounded-full h-16 w-16 border-4 border-blue-500 border-t-transparent"></div>
              <p className="mt-4 text-gray-600 font-bold text-xl">
                Loading bookings...
              </p>
            </div>
          </div>
        ) : bookings.length === 0 ? (
          <div className="h-full flex items-center justify-center p-12">
            <div className="text-center">
              <div className="text-8xl mb-4">📭</div>
              <p className="text-gray-600 text-2xl font-bold">
                No bookings found
              </p>
              <p className="text-gray-500 text-lg mt-2">
                Create your first booking to get started
              </p>
            </div>
          </div>
        ) : (
          <div className="overflow-auto h-full">
            <table className="w-full">
              <thead className="bg-gradient-to-r from-blue-50 to-cyan-50 border-b-2 border-blue-300 sticky top-0">
                <tr>
                  <th className="px-8 py-5 text-left text-sm font-bold text-gray-700 uppercase tracking-wider">
                    Booking #
                  </th>
                  <th className="px-8 py-5 text-left text-sm font-bold text-gray-700 uppercase tracking-wider">
                    Passenger
                  </th>
                  <th className="px-8 py-5 text-left text-sm font-bold text-gray-700 uppercase tracking-wider">
                    Route
                  </th>
                  <th className="px-8 py-5 text-left text-sm font-bold text-gray-700 uppercase tracking-wider">
                    Date
                  </th>
                  <th className="px-8 py-5 text-left text-sm font-bold text-gray-700 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {bookings.map((booking, index) => (
                  <tr
                    key={booking.id}
                    className="hover:bg-blue-50 transition-all duration-150 animate-fadeIn"
                    style={{ animationDelay: `${index * 30}ms` }}
                  >
                    <td className="px-8 py-5 whitespace-nowrap">
                      <span className="px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-bold">
                        {booking.number}
                      </span>
                    </td>
                    <td className="px-8 py-5 whitespace-nowrap text-base text-gray-900 font-semibold">
                      👤 {booking.firstName} {booking.lastName}
                    </td>
                    <td className="px-8 py-5 whitespace-nowrap text-base text-gray-700">
                      <span className="font-semibold">{booking.from}</span>
                      <span className="mx-3 text-blue-500 text-xl">→</span>
                      <span className="font-semibold">{booking.to}</span>
                    </td>
                    <td className="px-8 py-5 whitespace-nowrap text-base text-gray-700 font-medium">
                      📅 {booking.date}
                    </td>
                    <td className="px-8 py-5 whitespace-nowrap text-base font-semibold space-x-4">
                      <button
                        onClick={() => handleEdit(booking)}
                        className="text-blue-600 hover:text-blue-800 hover:underline transition-colors"
                      >
                        ✏️ Edit
                      </button>
                      <button
                        onClick={() => handleCancel(booking.id)}
                        className="text-yellow-600 hover:text-yellow-800 hover:underline transition-colors"
                      >
                        🚫 Cancel
                      </button>
                      <button
                        onClick={() => handleDelete(booking.id)}
                        className="text-red-600 hover:text-red-800 hover:underline transition-colors"
                      >
                        🗑️ Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default BookingManager;
