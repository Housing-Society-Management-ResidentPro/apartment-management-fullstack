import React, { createContext, useContext, useState } from 'react';

const BillingContext = createContext();

export const BillingProvider = ({ children }) => {
    const [bills, setBills] = useState([
        { id: 1, name: "December 2024", type: "Maintenance Bill", date: "2024-12-10", amount: 5000, status: "pending", category: "maintenance", paidDate: "" },
        { id: 2, name: "November 2024", type: "Maintenance Bill", date: "2024-11-05", amount: 5000, status: "paid", category: "maintenance", paidDate: "2024-11-05" },
        { id: 3, name: "Nov-Dec 2024", type: "Water Bill", date: "2024-12-15", amount: 1200, status: "pending", category: "water", paidDate: "" },
        { id: 4, name: "Nov-Dec 2024", type: "Electricity Bill", date: "2024-12-15", amount: 2800, status: "pending", category: "electricity", paidDate: "" },
        { id: 5, name: "October 2024", type: "Maintenance Bill", date: "2024-10-07", amount: 5000, status: "paid", category: "maintenance", paidDate: "2024-10-07" }
    ]);

    const markAsPaid = (id) => {
        const today = new Date().toISOString().split('T')[0];
        setBills(prevBills =>
            prevBills.map(bill =>
                bill.id === parseInt(id) ? { ...bill, status: 'paid', paidDate: today } : bill
            )
        );
    };

    const getBill = (id) => {
        return bills.find(bill => bill.id === parseInt(id));
    };

    return (
        <BillingContext.Provider value={{ bills, markAsPaid, getBill }}>
            {children}
        </BillingContext.Provider>
    );
};

export const useBilling = () => {
    const context = useContext(BillingContext);
    if (!context) {
        throw new Error('useBilling must be used within a BillingProvider');
    }
    return context;
};
