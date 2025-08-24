import axios from "axios";

const API = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
}
);
console.log("API base URL:", import.meta.env.VITE_API_BASE_URL)

// ✅ Users API
export const getUsers = () => API.get("/users");
export const addUser = (data) => API.post("/users", data);
export const updateUser = (id, data) => API.patch(`/users/${id}`, data);
export const softDeleteUser = (id) => API.patch(`/users/${id}`, { deleted: true });

export default API;
