import axios from 'axios';

const api = axios.create({
    baseURL: 'http://localhost:8083',
    headers: { 'Content-Type': 'application/json' }
});

api.interceptors.request.use((config) => {
    const token = localStorage.getItem('authToken');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

const complaintService = {
    getAllComplaints: async () => {
        const response = await api.get('/complaints/all');
        return response.data;
    },

    createComplaint: async (complaintData) => {
        try {
            const payload = {
                title: complaintData.title,
                description: complaintData.description,
                category: complaintData.category || "Maintenance",
                raisedBy: complaintData.resident || "General User",
                status: "OPEN"
            };

            const response = await api.post('/complaints', payload);

            // IF YOU SEE THIS LOG, IT IS IN MONGODB
            console.log("✅ DATABASE SYNC SUCCESSFUL:", response.data);
            return response.data;

        } catch (error) {
            // IF YOU SEE THIS, IT IS ONLY STORED LOCALLY (BROWSER)
            console.error("❌ DATABASE SYNC FAILED. Check if Backend (Port 8083) is running.");
            throw error;
        }
    },

    updateStatus: async (id, status, feedbackScore = 5) => {
        const response = await api.put(`/complaints/${id}/resolve?score=${feedbackScore}`);
        return response.data;
    }
};

export default complaintService;