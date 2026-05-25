/* eslint-disable react-refresh/only-export-components */
import React, { createContext, useContext, useState, useEffect } from 'react';
import { useNotifications } from './NotificationContext';

const AmenityContext = createContext();

export const useAmenities = () => {
    const context = useContext(AmenityContext);
    if (!context) {
        throw new Error('useAmenities must be used within an AmenityProvider');
    }
    return context;
};

export const AmenityProvider = ({ children }) => {
    const { addNotification } = useNotifications();

    const [facilities] = useState(() => {
        const saved = localStorage.getItem('facilities');
        return saved ? JSON.parse(saved) : [
            {
                id: 1,
                name: "Clubhouse",
                image: "https://images.unsplash.com/photo-1517457373958-b7bdd4587205?q=80&w=800",
                capacity: "50 people",
                time: "9:00 AM - 10:00 PM",
                heatmap: [
                    [10, 15, 20, 45, 70, 30], [11, 15, 20, 45, 70, 30],
                    [18, 25, 50, 75, 35, 12], [30, 48, 72, 32, 18, 15],
                    [55, 80, 40, 20, 25, 20], [85, 45, 25, 30, 50, 35],
                    [50, 20, 28, 45, 55, 60]
                ]
            },
            {
                id: 2,
                name: "Tennis Court",
                image: "https://images.unsplash.com/photo-1599586120429-48281b6f0ece?q=80&w=800",
                capacity: "4 people",
                time: "6:00 AM - 10:00 PM",
                heatmap: [
                    [80, 70, 30, 25, 85, 60], [75, 32, 28, 88, 65, 85],
                    [28, 22, 82, 58, 82, 78], [30, 90, 70, 88, 80, 76],
                    [92, 75, 90, 85, 45, 40], [80, 75, 70, 35, 30, 40],
                    [85, 72, 35, 35, 95, 65]
                ]
            },
            {
                id: 3,
                name: "Swimming Pool",
                image: "https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?q=80&w=800",
                capacity: "20 people",
                time: "6:00 AM - 8:00 PM",
                heatmap: [
                    [70, 50, 40, 35, 65, 45], [55, 42, 38, 68, 48, 75],
                    [38, 35, 66, 46, 76, 72], [40, 70, 50, 80, 60, 58],
                    [75, 55, 85, 65, 55, 48], [60, 65, 45, 40, 35, 50],
                    [75, 52, 45, 42, 80, 40]
                ]
            },
            {
                id: 4,
                name: "Gym",
                image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=600",
                capacity: "15 people",
                time: "5:00 AM - 11:00 PM",
                heatmap: [
                    [90, 60, 50, 45, 95, 55], [62, 52, 48, 98, 58, 92],
                    [48, 42, 92, 52, 94, 88], [50, 96, 60, 96, 68, 65],
                    [98, 62, 75, 50, 45, 58], [45, 60, 40, 35, 30, 52],
                    [92, 58, 55, 52, 70, 35]
                ]
            }
        ];
    });

    const [bookings, setBookings] = useState(() => {
        const saved = localStorage.getItem('adminBookings');
        return saved ? JSON.parse(saved) : [
            { id: 101, resident: 'Parthiban', facility: 'Clubhouse', date: '2024-12-22', slot: '10:00 AM - 12:00 PM', status: 'confirmed', time: '2 days ago' },
            { id: 102, resident: 'Parthiban', facility: 'Tennis Court', date: '2024-12-25', slot: '06:00 PM - 08:00 PM', status: 'pending', time: '1 day ago' }
        ];
    });

    useEffect(() => {
        localStorage.setItem('facilities', JSON.stringify(facilities));
    }, [facilities]);

    useEffect(() => {
        localStorage.setItem('adminBookings', JSON.stringify(bookings));
    }, [bookings]);

    // ── Resident books an amenity → notify Admin ───────────────────────────────
    const addBooking = async (booking) => {
        const newBooking = {
            ...booking,
            id: Date.now(),
            status: 'pending',
            time: 'Just now'
        };
        setBookings(prev => [newBooking, ...prev]);

        // 🔔 Notify Admin about the new booking request
        await addNotification({
            message: `📅 Amenity Booking Request: ${booking.resident} wants to book ${booking.facility} on ${booking.date} (${booking.slot})`,
            type: 'ANNOUNCEMENT',
            targetRole: 'Admin'
        });
    };

    // ── Admin approves or rejects a booking → notify Resident ─────────────────
    const updateBookingStatus = async (id, status) => {
        const booking = bookings.find(b => b.id === id);
        setBookings(prev => prev.map(b => b.id === id ? { ...b, status } : b));

        if (booking) {
            if (status === 'confirmed') {
                // 🔔 Notify Resident: booking confirmed
                await addNotification({
                    message: `✅ Your ${booking.facility} booking for ${booking.date} (${booking.slot}) has been CONFIRMED!`,
                    type: 'ANNOUNCEMENT',
                    targetRole: 'Resident'
                });
            } else if (status === 'rejected') {
                // 🔔 Notify Resident: booking rejected
                await addNotification({
                    message: `❌ Your ${booking.facility} booking for ${booking.date} (${booking.slot}) was REJECTED. Please try another slot.`,
                    type: 'ANNOUNCEMENT',
                    targetRole: 'Resident'
                });
            }
        }
    };

    const deleteBooking = (id) => {
        setBookings(prev => prev.filter(b => b.id !== id));
    };

    return (
        <AmenityContext.Provider value={{
            facilities,
            bookings,
            addBooking,
            updateBookingStatus,
            deleteBooking
        }}>
            {children}
        </AmenityContext.Provider>
    );
};
