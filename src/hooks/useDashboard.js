import { useState } from 'react';

export const useDashboard = () => {
    // Initial State
    const [family, setFamily] = useState([
        { id: 1, name: 'Sarah Johnson', role: 'Spouse', age: '32 years' },
        { id: 2, name: 'Mike Johnson', role: 'Son', age: '8 years' }
    ]);
    const [vehicles, setVehicles] = useState([
        { id: 1, name: 'MH-12-AB-1234', role: 'Honda City' },
        { id: 2, name: 'MH-12-CD-5678', role: 'Royal Enfield' }
    ]);

    // Professional Logic Handlers
    const addItem = (setter, newItem, resetter) => {
        if (!newItem.name && !newItem.number) return;
        setter(prev => [...prev, { ...newItem, id: Date.now() }]);
        resetter();
    };

    const deleteItem = (setter, id) => {
        setter(prev => prev.filter(item => item.id !== id));
    };

    return { family, setFamily, vehicles, setVehicles, addItem, deleteItem };
};