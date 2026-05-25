/* eslint-disable react-refresh/only-export-components */
import React, { createContext, useContext, useState, useEffect, useCallback, useMemo } from 'react';
import notificationService from '../services/notificationService';

const NotificationContext = createContext();

// ── Read logged-in role from localStorage (set by LoginPage) ────────────
// Values in localStorage: 'ADMIN' | 'SECURITY' | 'RESIDENT'
const getCurrentRole = () => {
    return (localStorage.getItem('userRole') || 'RESIDENT').toUpperCase();
};

// Helper: check if a notification should be visible to a given role
const isVisibleToRole = (notification, role) => {
    if (!notification) return false;
    const target = (notification.targetRole || '').toUpperCase();
    const current = (role || '').toUpperCase();

    // No targetRole or Global → visible to everyone
    if (!target || target === 'GLOBAL') return true;

    // Otherwise only visible if targetRole matches current role
    return target === current;
};

export const NotificationProvider = ({ children }) => {
    const [allNotifications, setAllNotifications] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    // Re-render when role changes (login/logout navigates, triggering re-render)
    const currentRole = getCurrentRole();

    // Fetch all notifications from backend (port 8086)
    const fetchNotifications = useCallback(async () => {
        try {
            setLoading(true);
            setError(null);
            const response = await notificationService.getAll();
            setAllNotifications(Array.isArray(response) ? response : []);
        } catch (err) {
            console.warn('⚠️ Notification backend (port 8086) is offline. Using local state only.', err);
            setError('Backend offline');
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchNotifications();
    }, [fetchNotifications]);

    // ── Role-filtered notifications ─────────────────────────────────────────
    // Only notifications whose targetRole matches the current user's role (or Global)
    const notifications = useMemo(() => {
        return allNotifications.filter(n => isVisibleToRole(n, currentRole));
    }, [allNotifications, currentRole]);

    // Mark a single notification as read
    const markAsRead = useCallback(async (id) => {
        try {
            await notificationService.markRead(id);
        } catch {
            // offline fallback
        }
        setAllNotifications(prev =>
            prev.map(n => n?.id === id ? { ...n, isRead: true } : n)
        );
    }, []);

    // Add a new notification — always saves to backend, but only keeps in
    // local state if it targets the current user's role (so the sender
    // does NOT see their own outgoing notification).
    const addNotification = useCallback(async (notification) => {
        const role = getCurrentRole();
        try {
            const saved = await notificationService.add(notification);
            if (saved && isVisibleToRole(saved, role)) {
                setAllNotifications(prev => [saved, ...prev]);
            }
        } catch {
            // Backend offline: add locally with a fake id
            const local = {
                ...notification,
                id: Date.now(),
                timestamp: new Date().toLocaleString(),
                isRead: false
            };
            if (isVisibleToRole(local, role)) {
                setAllNotifications(prev => [local, ...prev]);
            }
        }
    }, []);

    // Clear all notifications (only clears visible ones)
    const clearNotifications = useCallback(async () => {
        const visibleIds = notifications.filter(n => n && n.id).map(n => n.id);
        try {
            await Promise.all(visibleIds.map(id => notificationService.delete(id)));
        } catch {
            console.warn('Could not clear notifications from backend, clearing locally.');
        }
        setAllNotifications(prev => prev.filter(n => !visibleIds.includes(n?.id)));
    }, [notifications]);

    // Unread count — only from role-filtered notifications
    const unreadCount = notifications.filter(n => n && !n.isRead).length;

    // Delete a single notification
    const deleteNotification = useCallback(async (id) => {
        try {
            await notificationService.delete(id);
        } catch {
            // Local fallback
        }
        setAllNotifications(prev => prev.filter(n => n?.id !== id));
    }, []);

    return (
        <NotificationContext.Provider value={{
            notifications,
            loading,
            error,
            unreadCount,
            markAsRead,
            addNotification,
            deleteNotification,
            clearNotifications,
            refreshNotifications: fetchNotifications,
        }}>
            {children}
        </NotificationContext.Provider>
    );
};

export const useNotifications = () => {
    const context = useContext(NotificationContext);
    if (!context) throw new Error('useNotifications must be used within a NotificationProvider');
    return context;
};
