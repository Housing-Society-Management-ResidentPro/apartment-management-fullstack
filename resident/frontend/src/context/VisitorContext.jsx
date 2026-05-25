/* eslint-disable react-refresh/only-export-components */

import React, {
    createContext,
    useContext,
    useState,
    useEffect,
    useCallback
} from 'react';

import { useNotifications } from './NotificationContext';
import visitorService from '../services/visitorService';

export const VisitorContext = createContext();

export const useVisitors = () => {

    const context = useContext(VisitorContext);

    if (!context) {
        throw new Error('useVisitors must be used within a VisitorProvider');
    }

    return context;
};

const MOCK_VISITORS = [];

export const VisitorProvider = ({ children }) => {

    const { addNotification } = useNotifications();

    const [visitors, setVisitors] = useState(MOCK_VISITORS);

    const [loading, setLoading] = useState(true);

    const [backendOnline, setBackendOnline] = useState(false);

    // =====================================================
    // FETCH VISITORS
    // =====================================================

    const fetchVisitors = useCallback(async () => {

        try {

            setLoading(true);

            const data = await visitorService.getInsideVisitors();

            const formattedVisitors = Array.isArray(data)
                ? data.map((visitor) => ({

                    ...visitor,

                    id: visitor.id || visitor._id || Date.now(),

                    status:
                        visitor.status === 'CHECKED OUT'
                            ? 'CHECKED_OUT'
                            : visitor.status || 'ACTIVE'
                }))
                : [];

            setVisitors(formattedVisitors);

            setBackendOnline(true);

            console.log('✅ Visitors loaded:', formattedVisitors);

        } catch (err) {

            console.warn('⚠️ Backend offline:', err.message);

            setBackendOnline(false);

            setVisitors([]);

        } finally {

            setLoading(false);
        }

    }, []);

    useEffect(() => {

        fetchVisitors();

    }, [fetchVisitors]);

    // =====================================================
    // CHECK IN
    // =====================================================

    const checkIn = useCallback(async (newVisitorData) => {

        try {

            const payload = {

                ...newVisitorData,

                id: Date.now(),

                status: 'ACTIVE',

                approvalStatus: 'PENDING',

                checkInTime: new Date().toLocaleTimeString(),

                checkOutTime: null
            };

            let savedVisitor;

            try {

                const response = await visitorService.checkIn(payload);

                savedVisitor = {

                    ...payload,

                    ...response
                };

            } catch {

                console.log('⚠️ Backend offline. Saving locally.');

                savedVisitor = payload;
            }

            // IMPORTANT FIX
            setVisitors((prevVisitors) => [

                savedVisitor,

                ...prevVisitors
            ]);

            addNotification({

                type: 'SECURITY',

                message: `Visitor Check-in: ${savedVisitor.visitorName}`,

                targetRole: 'Security',

                data: {

                    resident: savedVisitor.residentName,

                    description: `Visitor ${savedVisitor.visitorName} checked in for Flat ${savedVisitor.flatNumber}`,

                    category: 'Gate Entry'
                }
            });

            console.log('✅ Visitor checked in');

        } catch (err) {

            console.error('❌ Check-in failed:', err.message);
        }

    }, [addNotification]);

    // =====================================================
    // CHECK OUT
    // =====================================================

    const checkOut = useCallback(async (id) => {

        try {

            try {

                await visitorService.checkOut(id);

            } catch {

                console.log('⚠️ Backend checkout failed. Updating locally.');
            }

            // IMPORTANT FIX
            setVisitors((prevVisitors) =>

                prevVisitors.map((visitor) => {

                    if (visitor.id === id) {

                        return {

                            ...visitor,

                            status: 'CHECKED_OUT',

                            checkOutTime: new Date().toLocaleTimeString()
                        };
                    }

                    return visitor;
                })
            );

            addNotification({

                type: 'SECURITY',

                message: 'Visitor Checked Out',

                targetRole: 'Security',

                data: {

                    resident: 'Gate Control',

                    description: 'Visitor exited premises',

                    category: 'Gate Exit'
                }
            });

            console.log('✅ Visitor checked out:', id);

        } catch (err) {

            console.error('❌ Check-out failed:', err.message);
        }

    }, [addNotification]);

    // =====================================================
    // APPROVAL STATUS
    // =====================================================

    const updateApprovalStatus = useCallback((id, newStatus) => {

        setVisitors((prevVisitors) =>

            prevVisitors.map((visitor) =>

                visitor.id === id

                    ? {

                        ...visitor,

                        approvalStatus: newStatus
                    }

                    : visitor
            )
        );

    }, []);

    // =====================================================
    // DYNAMIC STATS
    // =====================================================

    const stats = {

        activeVisitors: visitors.filter(
            (v) => v.status === 'ACTIVE'
        ).length,

        totalToday: visitors.length,

        checkedOut: visitors.filter(
            (v) => v.status === 'CHECKED_OUT'
        ).length,

        allowedToday: visitors.filter(
            (v) => v.approvalStatus === 'ALLOWED'
        ).length
    };

    // =====================================================
    // PROVIDER
    // =====================================================

    return (

        <VisitorContext.Provider
            value={{

                visitors,

                loading,

                backendOnline,

                checkIn,

                checkOut,

                updateApprovalStatus,

                stats,

                refreshVisitors: fetchVisitors
            }}
        >

            {children}

        </VisitorContext.Provider>
    );
};