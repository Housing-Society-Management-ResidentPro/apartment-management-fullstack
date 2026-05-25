import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:8082/api",
  headers: {
    "Content-Type": "application/json"
  }
});

// Attach JWT token automatically
api.interceptors.request.use(
  (config) => {

    const token = localStorage.getItem("token");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },

  (error) => Promise.reject(error)
);

const visitorService = {

  // Get visitors inside
  getInsideVisitors: async () => {
    const response = await api.get("/visitors/inside");
    return response.data;
  },

  // Visitor entry
  checkIn: async (visitorData) => {
    const response = await api.post(
      "/visitors/entry",
      visitorData
    );

    return response.data;
  },

  // Visitor exit
  checkOut: async (id) => {
    const response = await api.put(
      `/visitors/exit/${id}`
    );

    return response.data;
  }
};

export default visitorService;