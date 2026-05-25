import React, { createContext, useContext, useState, useEffect } from 'react';
import { useComplaints } from './ComplaintContext';

const VisitorContext = createContext();

export const useVisitors = () => {
    const context = useContext(VisitorContext);
    if (!context) {
        throw new Error('useVisitors must be used within a VisitorProvider');
    }
    return context;
};

export const VisitorProvider = ({ children }) => {
    const { addNotification } = useComplaints();
    const [visitors, setVisitors] = useState([
        {
            id: 1,
            visitorName: "Rajesh Kumar",
            phoneNumber: "9876543210",
            flatNumber: "A-101",
            residentName: "Amit Sharma",
            purposeOfVisit: "Family Visit",
            photoIdType: "Aadhaar Card",
            checkInTime: "2026-02-10 10:30",
            status: "ACTIVE",
            approvalStatus: "ALLOWED",
            checkOutTime: null
        },
        {
            id: 2,
            visitorName: "Priya Singh",
            phoneNumber: "9876543211",
            flatNumber: "B-205",
            residentName: "Neha Verma",
            purposeOfVisit: "Delivery",
            photoIdType: "Driving License",
            checkInTime: "2026-02-10 09:15",
            checkOutTime: "2026-02-10 09:30",
            status: "CHECKED OUT",
            approvalStatus: "ALLOWED"
        },
        {
            id: 3,
            visitorName: "Sunil Verma",
            phoneNumber: "9876543215",
            flatNumber: "C-302",
            residentName: "Karan Johar",
            purposeOfVisit: "Maintenance",
            photoIdType: "Voter ID",
            checkInTime: "2026-02-10 11:45",
            status: "ACTIVE",
            approvalStatus: "PENDING",
            checkOutTime: null
        }
    ]);

    const checkIn = (newVisitor) => {
        const visitor = {
            ...newVisitor,
            id: Date.now(),
            status: "ACTIVE",
            approvalStatus: "PENDING",
            checkInTime: new Date().toLocaleString('sv-SE').slice(0, 16).replace('T', ' '), // YYYY-MM-DD HH:mm
            checkOutTime: null
        };
        setVisitors(prev => [visitor, ...prev]);

        // Send notification to Admin for approval
        addNotification({
            type: 'system',
            message: `New Visitor Pending: ${visitor.visitorName}`,
            targetRole: 'Admin',
            data: {
                resident: 'Gate Security',
                description: `Visitor ${visitor.visitorName} is at the gate for Flat ${visitor.flatNumber}. Admin approval required.`,
                category: 'Gate Entry'
            }
        });

        // Send notification ONLY to Security
        addNotification({
            type: 'security',
            message: `Visitor Check-in: ${visitor.visitorName} (Pending Admin Approval)`,
            targetRole: 'Security',
            data: {
                resident: visitor.residentName,
                description: `Visitor ${visitor.visitorName} has checked in for flat ${visitor.flatNumber}. Purpose: ${visitor.purposeOfVisit}. Status: PENDING`,
                category: 'Gate Entry'
            }
        });
    };

    const updateApprovalStatus = (id, newStatus) => {
        setVisitors(prev => prev.map(visitor => {
            if (visitor.id === id) {
                const updatedVisitor = { ...visitor, approvalStatus: newStatus };

                // If allowed, notify security and resident
                if (newStatus === 'ALLOWED') {
                    addNotification({
                        type: 'security',
                        message: `Visitor Approved: ${visitor.visitorName}`,
                        targetRole: 'Security',
                        data: {
                            resident: 'System Admin',
                            description: `Admin has approved entry for ${visitor.visitorName} to Flat ${visitor.flatNumber}.`,
                            category: 'Gate Approval'
                        }
                    });
                } else if (newStatus === 'NOT_ALLOWED') {
                    addNotification({
                        type: 'security',
                        message: `Visitor Rejected: ${visitor.visitorName}`,
                        targetRole: 'Security',
                        data: {
                            resident: 'System Admin',
                            description: `Admin has REJECTED entry for ${visitor.visitorName} to Flat ${visitor.flatNumber}.`,
                            category: 'Gate Rejection'
                        }
                    });
                }

                return updatedVisitor;
            }
            return visitor;
        }));
    };

    const checkOut = (id) => {
        let visitorName = '';
        setVisitors(prev => prev.map(visitor => {
            if (visitor.id === id) {
                visitorName = visitor.visitorName;
                return {
                    ...visitor,
                    status: "CHECKED OUT",
                    checkOutTime: new Date().toLocaleString('sv-SE').slice(0, 16).replace('T', ' ')
                };
            }
            return visitor;
        }));

        // Send notification ONLY to Security
        addNotification({
            type: 'security',
            message: `Visitor Check-out: ${visitorName}`,
            targetRole: 'Security',
            data: {
                resident: 'Gate Control',
                description: `Visitor ${visitorName} has checked out from the premises.`,
                category: 'Gate Exit'
            }
        });
    };

    const stats = {
        activeVisitors: visitors.filter(v => v.status === "ACTIVE" && v.approvalStatus === "ALLOWED").length,
        totalToday: visitors.filter(v => {
            const today = new Date().toISOString().split('T')[0];
            return v.checkInTime.startsWith(today);
        }).length,
        checkedOut: visitors.filter(v => v.status === "CHECKED OUT").length,
        allowedToday: visitors.filter(v => {
            const today = new Date().toISOString().split('T')[0];
            return v.checkInTime.startsWith(today) && v.approvalStatus === "ALLOWED";
        }).length
    };

    return (
        <VisitorContext.Provider value={{ visitors, checkIn, checkOut, updateApprovalStatus, stats }}>
            {children}
        </VisitorContext.Provider>
    );
};
