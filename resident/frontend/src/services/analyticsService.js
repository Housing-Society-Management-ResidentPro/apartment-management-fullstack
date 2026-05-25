import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:8087",
  headers: {
    "Content-Type": "application/json"
  }
});

// 🔥 Automatically attach JWT token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("authToken");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

const analyticsService = {

  // 📊 Total visitors count
  getTotalVisitors: async () => {
    const response = await api.get("/analytics/total");
    return response.data;
  },

  // 📅 Today's visitors
  getTodayVisitors: async () => {
    const response = await api.get("/analytics/today");
    return response.data;
  },

  // 🏢 Visitors by flat number
  getVisitorsByFlat: async (flatNumber) => {
    const response = await api.get(`/analytics/flat/${flatNumber}`);
    return response.data;
  },

  // 📆 Monthly analytics
  getMonthlyStats: async () => {
    const response = await api.get("/analytics/monthly");
    return response.data;
  },

  // 📈 Check if analytics service is connected
  checkConnection: async () => {
    try {
      const response = await api.get("/analytics/db-status");
      // The response is a string "SUCCESS: Database Connected..."
      if (typeof response.data === 'string' && response.data.includes('SUCCESS')) {
        return { connected: true, data: response.data };
      }
      return { connected: true, data: response.data };
    } catch (error) {
      return { connected: false, error: error.message };
    }
  }
};

export default analyticsService;