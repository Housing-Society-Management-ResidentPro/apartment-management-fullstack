import axios from 'axios';

const api = axios.create({
    baseURL: 'http://localhost:8086',
    headers: { 'Content-Type': 'application/json' }
});

const notificationService = {

    getAll: async () => {
        try {
            const response = await api.get('/api/notifications');
            const data = response.data || [];
            // Decode targetRole from the title if it was encoded there
            return data.map(n => {
                if (n.title && n.title.startsWith('[ROLE:')) {
                    const match = n.title.match(/^\[ROLE:(.*?)\]\s*(.*)$/);
                    if (match) {
                        return { ...n, targetRole: match[1], title: match[2] };
                    }
                }
                // default if no role prefixed
                return { ...n, targetRole: 'Global' };
            });
        } catch (error) {
            console.error("Error fetching notifications:", error.response?.data || error.message);
            return []; // Always return array
        }
    },

    // ✅ SAFE ADD FUNCTION (NO ENUM ERROR)
    add: async (notification) => {
        try {
            const role = notification?.targetRole || "Global";
            const formattedNotification = {
                // Encode the target role into the title so the backend stores it without needing schema changes
                title: `[ROLE:${role}] ${notification?.title?.trim() || "Notification Alert"}`,
                message: notification?.message?.trim() || "New activity detected",
                type: notification?.type || "ANNOUNCEMENT",
                priority: notification?.priority || "MEDIUM"
            };

            const response = await api.post(
                '/api/notifications',
                formattedNotification
            );

            let saved = response.data;
            // Decode it back after saving so the current frontend session instantly displays it correctly
            if (saved && saved.title && saved.title.startsWith('[ROLE:')) {
                const match = saved.title.match(/^\[ROLE:(.*?)\]\s*(.*)$/);
                if (match) {
                    saved = { ...saved, targetRole: match[1], title: match[2] };
                }
            } else if (saved) {
                saved.targetRole = 'Global';
            }

            return saved;
        } catch (error) {
            console.error("Notification creation failed:", error.response?.data || error.message);
            throw error; // Throw so Context can catch for local fallback
        }
    },

    getUnreadCount: async () => {
        try {
            const response = await api.get('/api/notifications/unread-count');
            return response.data || 0;
        } catch (error) {
            console.error("Unread count error:", error.response?.data || error.message);
            return 0;
        }
    },

    markRead: async (id) => {
        try {
            await api.put(`/api/notifications/${id}/read`);
        } catch (error) {
            console.error("Mark read failed:", error.response?.data || error.message);
        }
    },

    delete: async (id) => {
        try {
            await api.delete(`/api/notifications/${id}`);
        } catch (error) {
            console.error("Delete failed:", error.response?.data || error.message);
        }
    }
};

export default notificationService;