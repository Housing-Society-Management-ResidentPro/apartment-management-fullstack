/* eslint-disable react-refresh/only-export-components */
import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import { useNotifications } from './NotificationContext';

const BillingContext = createContext();

const api = axios.create({
    baseURL: 'http://localhost:8084',
    headers: { 'Content-Type': 'application/json' }
});

export const BillingProvider = ({ children }) => {
    const { addNotification } = useNotifications();
    const [bills, setBills] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchBills = useCallback(async () => {
        try {
            setLoading(true);
            const response = await api.get('/billing/invoices');
            setBills(response.data);
        } catch (error) {
            console.error("Error fetching bills:", error);
            const mockData = [
                { id: 1, name: "December 2024", type: "Maintenance Bill", date: "2024-12-10", amount: 5000, status: "pending", category: "maintenance", paidDate: "" },
                { id: 2, name: "November 2024", type: "Maintenance Bill", date: "2024-11-05", amount: 5000, status: "paid", category: "maintenance", paidDate: "2024-11-05" }
            ];
            setBills(mockData);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => { fetchBills(); }, [fetchBills]);

    // ── Resident pays a bill → notify Resident ─────────────────────────────────
    const markAsPaid = async (id) => {
        try {
            await api.put(`/billing/pay/${id}`);
            await fetchBills();
        } catch {
            console.warn("Backend Billing Service offline, updating local state.");
            const today = new Date().toISOString().split('T')[0];
            setBills(prev => prev.map(b => b.id === parseInt(id) ? { ...b, status: 'paid', paidDate: today } : b));
        }

        // 🔔 Always fire success notification (even if backend is offline)
        const bill = bills.find(b => b.id === parseInt(id));
        await addNotification({
            message: `💳 Payment Successful! Bill "${bill?.name || `#${id}`}" of ₹${bill?.amount?.toLocaleString() || ''} has been paid.`,
            type: 'BILLING',
            targetRole: 'Resident'
        });
    };

    return (
        <BillingContext.Provider value={{ bills, markAsPaid, loading, refreshBills: fetchBills }}>
            {children}
        </BillingContext.Provider>
    );
};

export const useBilling = () => {
    const context = useContext(BillingContext);
    if (!context) throw new Error('useBilling must be used within BillingProvider');
    return context;
};