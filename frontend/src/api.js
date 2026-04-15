import axios from "axios";

const API_BASE = "http://localhost:5000/api";

export const authApi = {
  signup: (payload) => axios.post(`${API_BASE}/auth/signup`, payload),
  login: (payload) => axios.post(`${API_BASE}/auth/login`, payload)
};

export const createEntryApi = (token) => {
  const client = axios.create({
    baseURL: `${API_BASE}/entries`,
    headers: { Authorization: `Bearer ${token}` }
  });

  return {
    getEntries: () => client.get("/"),
    getSummary: () => client.get("/summary"),
    createEntry: (payload) => client.post("/", payload),
    updateEntry: (id, payload) => client.put(`/${id}`, payload),
    deleteEntry: (id) => client.delete(`/${id}`)
  };
};

export const createFarmApi = (token) => {
  const client = axios.create({
    baseURL: `${API_BASE}/farm`,
    headers: { Authorization: `Bearer ${token}` }
  });

  return {
    getProfile: () => client.get("/profile"),
    updateProfile: (payload) => client.put("/profile", payload)
  };
};
