import axios from 'axios';

const api = axios.create({
    baseURL: 'http://localhost:8085', // Your Auth-Service Port
    headers: {
        'Content-Type': 'application/json',
    },
});

// This automatically adds the "Bearer Token" to every request
api.interceptors.request.use((config) => {
    const token = localStorage.getItem('authToken');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

export default api;