import axios from "axios";

const API_BASE_URL = "http://localhost:8090/api";

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Booking API
export const bookingAPI = {
  // Create
  createBooking: (booking) => api.post("/bookings", booking),

  // Read
  getAllBookings: () => api.get("/bookings"),
  getBookingById: (id) => api.get(`/bookings/${id}`),
  searchByFirstName: (firstName) =>
    api.get(`/bookings/search/firstname/${firstName}`),
  searchByLastName: (lastName) =>
    api.get(`/bookings/search/lastname/${lastName}`),
  searchByDate: (date) => api.get(`/bookings/search/date/${date}`),
  searchByRoute: (from, to) =>
    api.get(`/bookings/search/route?from=${from}&to=${to}`),

  // Update
  updateBooking: (id, booking) => api.put(`/bookings/${id}`, booking),

  // Delete
  deleteBooking: (id) => api.delete(`/bookings/${id}`),
  deleteAllBookings: () => api.delete("/bookings"),

  // Business Operations
  changeBooking: (id, booking) => api.post(`/bookings/${id}/change`, booking),
  cancelBooking: (id) => api.post(`/bookings/${id}/cancel`),

  // Utility
  existsById: (id) => api.get(`/bookings/exists/${id}`),
  count: () => api.get("/bookings/count"),
};

// Chat API
export const chatAPI = {
  sendMessage: (message) => api.post("/chat", { message }),
  healthCheck: () => api.get("/chat/health"),
};

// Document API
export const documentAPI = {
  ingestDocument: (file, metadata = {}) => {
    const formData = new FormData();
    formData.append("file", file);
    formData.append("metadata", JSON.stringify(metadata));

    return api.post("/documents/ingest", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
  },

  ingestBatch: (files, metadata = {}) => {
    const formData = new FormData();
    files.forEach((file) => {
      formData.append("files", file);
    });
    formData.append("metadata", JSON.stringify(metadata));

    return api.post("/documents/ingest/batch", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
  },

  healthCheck: () => api.get("/documents/health"),
  getSupportedFormats: () => api.get("/documents/supported-formats"),
};

export default api;
