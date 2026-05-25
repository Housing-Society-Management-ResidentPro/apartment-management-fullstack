import React, { createContext, useContext, useState, useEffect } from 'react';

const UserContext = createContext();

export const UserProvider = ({ children }) => {
    // Initial user state with defaults (for different roles)
    const defaultData = {
        Resident: {
            fullName: 'Parthiban',
            sub: 'A-101',
            role: 'Elite Resident',
            email: 'parthiban@prestige.com',
            phone: '+91 98765 43210',
            profileImage: null
        },
        Admin: {
            fullName: 'Admin Hub',
            sub: 'Admin',
            role: 'System Admin',
            email: 'admin@prestige.com',
            profileImage: null
        },
        Security: {
            fullName: 'Security Chief',
            sub: 'GT-01',
            role: 'Chief Marshal',
            email: 'security@prestige.com',
            profileImage: null
        }
    };

    const [userData, setUserData] = useState(() => {
        const saved = localStorage.getItem('user_profile_data');
        return saved ? JSON.parse(saved) : defaultData;
    });

    const updateUserData = (role, newData) => {
        setUserData(prev => {
            const updated = {
                ...prev,
                [role]: { ...prev[role], ...newData }
            };
            localStorage.setItem('user_profile_data', JSON.stringify(updated));
            return updated;
        });
    };

    return (
        <UserContext.Provider value={{
            userData,
            updateUserData
        }}>
            {children}
        </UserContext.Provider>
    );
};

export const useUser = () => {
    const context = useContext(UserContext);
    if (!context) throw new Error('useUser must be used within a UserProvider');
    return context;
};
