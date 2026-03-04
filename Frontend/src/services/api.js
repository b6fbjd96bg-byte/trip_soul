import axios from "axios";

const API_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000/api";

const api = axios.create({
  baseURL: API_URL,
  withCredentials: true,
});

// ==============================
// Response Interceptor
// ==============================
api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error(
      "API Error:",
      error?.response?.data?.message || error.message
    );
    return Promise.reject(error);
  }
);

// ==============================
// Helper
// ==============================
const extractData = (res) => res?.data?.data ?? null;

// ==============================
// DESTINATIONS
// ==============================
export const getDestinations = async () => {
  const res = await api.get("/destinations");
  return extractData(res);
};

export const getDestination = async (id) => {
  const res = await api.get(`/destinations/${id}`);
  return extractData(res);
};

export const createDestination = async (data) => {
  const res = await api.post("/destinations", data);
  return extractData(res);
};

export const updateDestination = async (id, data) => {
  const res = await api.patch(`/destinations/${id}`, data);
  return extractData(res);
};

export const deleteDestination = async (id) => {
  await api.delete(`/destinations/${id}`);
};

// ==============================
// PACKAGES
// ==============================
export const getPackages = async (query = "") => {
  const res = await api.get(`/packages${query}`);
  return extractData(res);
};

export const getPackage = async (id) => {
  const res = await api.get(`/packages/${id}`);
  return extractData(res);
};

// 🔥 NEW: RELATED PACKAGES
export const getRelatedPackages = async (
  destinationAlias,
  currentAlias
) => {
  const res = await api.get(
    `/packages/related/${destinationAlias}/${currentAlias}`
  );
  return extractData(res);
};

export const createPackage = async (data) => {
  const res = await api.post("/packages", data);
  return extractData(res);
};

export const updatePackage = async (id, data) => {
  const res = await api.patch(`/packages/${id}`, data);
  return extractData(res);
};

export const deletePackage = async (id) => {
  await api.delete(`/packages/${id}`);
};

// ==============================
// FLIGHTS
// ==============================
export const getFlights = async (query = "") => {
  const res = await api.get(`/flights${query}`);
  return extractData(res);
};

export const getFlight = async (id) => {
  const res = await api.get(`/flights/${id}`);
  return extractData(res);
};

// ==============================
// HOTELS
// ==============================
export const getHotels = async (query = "") => {
  const res = await api.get(`/hotels${query}`);
  return extractData(res);
};

export const getHotel = async (id) => {
  const res = await api.get(`/hotels/${id}`);
  return extractData(res);
};

// ==============================
// BOOKINGS
// ==============================
export const createBooking = async (bookingData) => {
  const res = await api.post("/bookings", bookingData);
  return res?.data ?? null;
};

export const getBookings = async () => {
  const res = await api.get("/bookings");
  return extractData(res);
};

// ==============================
// AUTH
// ==============================
export const loginUser = async (credentials) => {
  const res = await api.post("/auth/login", credentials);
  return res?.data ?? null;
};

export const registerUser = async (userData) => {
  const res = await api.post("/auth/register", userData);
  return res?.data ?? null;
};

export const logoutUser = async () => {
  await api.post("/auth/logout");
};

export const getMe = async () => {
  const res = await api.get("/auth/me");
  return res?.data?.data?.user ?? null;
};

export default api;