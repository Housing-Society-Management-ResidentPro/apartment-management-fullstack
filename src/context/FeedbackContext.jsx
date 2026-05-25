import React, { createContext, useContext, useState, useEffect } from 'react';
import { useComplaints } from './ComplaintContext';

const FeedbackContext = createContext();

export const useFeedback = () => {
    const context = useContext(FeedbackContext);
    if (!context) {
        throw new Error('useFeedback must be used within a FeedbackProvider');
    }
    return context;
};

export const FeedbackProvider = ({ children }) => {
    const { addNotification } = useComplaints();
    const [feedbacks, setFeedbacks] = useState(() => {
        const saved = localStorage.getItem('global_feedbacks');
        return saved ? JSON.parse(saved) : [
            {
                id: 1,
                name: "Parthiban",
                email: "resident@demo.com",
                phone: "+91 98765 43210",
                flat: "A-101",
                rating: 5,
                message: "Excellent community management and clean amenities!",
                date: "2024-01-15"
            }
        ];
    });

    useEffect(() => {
        localStorage.setItem('global_feedbacks', JSON.stringify(feedbacks));
    }, [feedbacks]);

    const addFeedback = (feedback) => {
        const newFeedback = {
            ...feedback,
            id: Date.now(),
            date: new Date().toISOString().split('T')[0]
        };
        setFeedbacks(prev => [newFeedback, ...prev]);

        // Send notification ONLY to Admin
        addNotification({
            type: 'system',
            message: `New Feedback from ${newFeedback.name}`,
            targetRole: 'Admin',
            data: {
                resident: newFeedback.name,
                description: `New ${newFeedback.rating}-star feedback received: ${newFeedback.message}`,
                category: 'Resident Feedback'
            }
        });
    };

    return (
        <FeedbackContext.Provider value={{ feedbacks, addFeedback }}>
            {children}
        </FeedbackContext.Provider>
    );
};
