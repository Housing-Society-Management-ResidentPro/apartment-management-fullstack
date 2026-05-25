import React, { createContext, useContext, useState, useEffect } from 'react';

const ComplaintContext = createContext();

export const useComplaints = () => {
    const context = useContext(ComplaintContext);
    if (!context) {
        throw new Error('useComplaints must be used within a ComplaintProvider');
    }
    return context;
};

export const ComplaintProvider = ({ children }) => {
    const [complaints, setComplaints] = useState(() => {
        const saved = localStorage.getItem('global_complaints');
        return saved ? JSON.parse(saved) : [
            { id: 1, resident: 'Parthiban', category: 'Plumbing', title: 'Leaking Tap', description: 'Kitchen tap is leaking continuously', status: 'Resolved', date: '2024-12-15', remarks: 'Washer replaced' },
            { id: 2, resident: 'Parthiban', category: 'Electrical', title: 'Power Outage', description: 'Bedroom power socket not working', status: 'In Progress', date: '2024-12-18', remarks: '' }
        ];
    });

    const [notifications, setNotifications] = useState(() => {
        const saved = localStorage.getItem('global_notifications');
        return saved ? JSON.parse(saved) : [];
    });

    useEffect(() => {
        localStorage.setItem('global_complaints', JSON.stringify(complaints));
    }, [complaints]);

    useEffect(() => {
        localStorage.setItem('global_notifications', JSON.stringify(notifications));
    }, [notifications]);

    const addComplaint = (complaint) => {
        const newComplaint = {
            ...complaint,
            id: Date.now(),
            status: 'Open',
            date: new Date().toISOString().split('T')[0],
            remarks: ''
        };
        setComplaints(prev => [newComplaint, ...prev]);

        // Add to notifications - ONLY for Admin
        const newNotification = {
            id: Date.now(),
            type: 'complaint',
            message: `New Complaint from ${newComplaint.resident}: ${newComplaint.title}`,
            targetRole: 'Admin', // Notification ONLY for Admin
            data: newComplaint,
            isRead: false,
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };
        setNotifications(prev => [newNotification, ...prev]);
    };

    const updateComplaintStatus = (id, status, remarks) => {
        let updatedComplaint = null;
        setComplaints(prev => prev.map(c => {
            if (c.id === id) {
                updatedComplaint = { ...c, status, remarks };
                return updatedComplaint;
            }
            return c;
        }));

        // Send notification to Resident when Admin updates status
        if (updatedComplaint) {
            const newNotification = {
                id: Date.now(),
                type: 'status_update',
                message: `Complaint Update: ${updatedComplaint.title} is now ${status}`,
                targetRole: 'Resident',
                targetResidentId: updatedComplaint.resident, // Target specific resident
                targetPage: 'Helpdesk',
                data: updatedComplaint,
                isRead: false,
                timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
            };
            setNotifications(prev => [newNotification, ...prev]);
        }
    };

    const markNotificationAsRead = (id) => {
        setNotifications(prev => prev.map(n =>
            n.id === id ? { ...n, isRead: true } : n
        ));
    };

    const addNotification = (payload) => {
        const newNotification = {
            id: Date.now(),
            type: payload.type || 'system',
            message: payload.message || payload.title,
            targetRole: payload.targetRole || 'Global', // Global, Admin, Resident, Security
            targetResidentId: payload.targetResidentId || null,
            targetPage: payload.targetPage || null,
            data: payload.data || {
                resident: payload.resident || "System",
                category: payload.category || "Intel",
                title: payload.title || payload.message,
                description: payload.description || payload.message,
            },
            isRead: false,
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };
        setNotifications(prev => [newNotification, ...prev]);
    };

    const sendResidentNotification = (payload) => {
        addNotification({
            ...payload,
            targetRole: payload.isGlobal ? 'Global' : 'Resident',
            type: 'system'
        });
    };

    const clearNotifications = () => {
        setNotifications([]);
    };

    return (
        <ComplaintContext.Provider value={{
            complaints,
            notifications,
            addComplaint,
            updateComplaintStatus,
            markNotificationAsRead,
            addNotification,
            sendResidentNotification,
            clearNotifications
        }}>
            {children}
        </ComplaintContext.Provider>
    );
};
