/* eslint-disable react-refresh/only-export-components */
/* eslint-disable no-unused-vars */
import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import complaintService from '../services/complaintService';
import { useNotifications } from './NotificationContext';

const ComplaintContext = createContext();

export function useComplaints() {
    const context = useContext(ComplaintContext);
    if (!context) {
        throw new Error('useComplaints must be used within a ComplaintProvider');
    }
    return context;
}

export const ComplaintProvider = ({ children }) => {
    const { addNotification } = useNotifications();
    const [complaints, setComplaints] = useState([]);
    const [loading, setLoading] = useState(false);

    const fetchComplaints = useCallback(async () => {
        try {
            setLoading(true);
            const data = await complaintService.getAllComplaints();
            if (data) {
                const mappedData = data.map(c => ({
                    id: c.id,
                    resident: c.raisedBy || "General Resident",
                    title: c.title,
                    description: c.description,
                    category: c.category || "Maintenance",
                    status: c.status === 'OPEN' ? 'Open' : (c.status === 'RESOLVED' ? 'Resolved' : c.status),
                    date: c.createdAt ? c.createdAt.split('T')[0] : 'Today',
                    remarks: c.remarks || ""
                }));
                setComplaints(mappedData);
            }
        } catch (_err) {
            console.warn("⚠️ Complaint service offline - switching to Local Fallback");
            const saved = localStorage.getItem('global_complaints');
            if (saved) setComplaints(JSON.parse(saved));
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => { fetchComplaints(); }, [fetchComplaints]);

    useEffect(() => {
        localStorage.setItem('global_complaints', JSON.stringify(complaints));
    }, [complaints]);

    // ── Submit a new complaint → notify Admin ──────────────────────────────────
    const addComplaint = async (complaint) => {
        try {
            const savedComplaint = await complaintService.createComplaint(complaint);
            const uiComplaint = {
                id: savedComplaint.id,
                resident: savedComplaint.raisedBy,
                title: savedComplaint.title,
                description: savedComplaint.description,
                category: "Maintenance",
                status: "Open",
                date: savedComplaint.createdAt ? savedComplaint.createdAt.split('T')[0] : 'Today'
            };
            setComplaints(prev => [uiComplaint, ...prev]);

            // 🔔 Notify Admin about new complaint
            await addNotification({
                title: 'New Complaint',
                message: `From ${uiComplaint.resident}: "${uiComplaint.title}"`,
                type: 'MAINTENANCE',
                targetRole: 'Admin'
            });
        } catch (_err) {
            // Offline fallback: add locally
            const localComplaint = {
                ...complaint,
                id: Date.now().toString(),
                status: 'Open',
                date: new Date().toISOString().split('T')[0],
                remarks: ''
            };
            setComplaints(prev => [localComplaint, ...prev]);

            // Still fire notification (will be stored locally)
            await addNotification({
                title: 'New Complaint (Local)',
                message: `From ${complaint.resident || 'Resident'}: "${complaint.title}"`,
                type: 'MAINTENANCE',
                targetRole: 'Admin'
            });
        }
    };

    // ── Admin updates complaint status → notify Resident ──────────────────────
    const updateComplaintStatus = async (id, status, remarks) => {
        try {
            await complaintService.updateStatus(id, status);
            await fetchComplaints();
        } catch (_err) {
            setComplaints(prev => prev.map(c =>
                c.id === id ? { ...c, status, remarks } : c
            ));
        }

        if (status === 'Resolved') {
            const complaint = complaints.find(c => c.id === id);
            await addNotification({
                title: 'Complaint Resolved',
                message: `Your complaint "${complaint?.title || `#${id}`}" has been Resolved by Admin.`,
                type: 'MAINTENANCE',
                targetRole: 'Resident'
            });
        } else if (status === 'In Progress') {
            const complaint = complaints.find(c => c.id === id);
            await addNotification({
                title: 'Status Update',
                message: `Your complaint "${complaint?.title || `#${id}`}" is now In Progress.`,
                type: 'MAINTENANCE',
                priority: 'LOW',
                targetRole: 'Resident'
            });
        }
    };

    // ── Admin sends a broadcast to all residents ───────────────────────────────
    const sendResidentNotification = async (payload) => {
        await addNotification({
            title: payload.title || 'Announcement',
            message: payload.description,
            type: 'ANNOUNCEMENT',
            targetRole: 'Resident'
        });
    };

    return (
        <ComplaintContext.Provider value={{
            complaints,
            loading,
            addComplaint,
            updateComplaintStatus,
            sendResidentNotification,
            refreshComplaints: fetchComplaints
        }}>
            {children}
        </ComplaintContext.Provider>
    );
};
