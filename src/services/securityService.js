/**
 * Mock NoSQL-style service for Security Logging
 * Uses LocalStorage for persistence and provides high-speed query simulations.
 */

const STORAGE_KEY = 'harmony_security_logs';
const KNOWN_VEHICLES_KEY = 'harmony_known_vehicles';

const initialLogs = [
    { id: '1', name: 'Amit Kumar', phone: '9876543210', flat: 'A-101', purpose: 'Delivery', vehicleNumber: 'MH-12-AB-1234', entryTime: '2026-01-31T10:30:00', exitTime: null, status: 'In', photoUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100' },
    { id: '2', name: 'Suresh Singh', phone: '9123456780', flat: 'B-203', purpose: 'Guest', vehicleNumber: 'MH-12-CD-5678', entryTime: '2026-01-31T11:15:00', exitTime: null, status: 'In', photoUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100' }
];

const initialKnown = ['MH-12-AB-1234', 'MH-12-CD-5678', 'KA-01-EF-9012'];

export const securityService = {
    getLogs: () => {
        const stored = localStorage.getItem(STORAGE_KEY);
        if (!stored) {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(initialLogs));
            return initialLogs;
        }
        return JSON.parse(stored);
    },

    addEntry: (visitor) => {
        const logs = securityService.getLogs();
        const newEntry = {
            ...visitor,
            id: Date.now().toString(),
            entryTime: new Date().toISOString(),
            status: 'In',
            photoUrl: visitor.photoUrl || `https://i.pravatar.cc/150?u=${Date.now()}`
        };
        const updated = [newEntry, ...logs];
        localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
        return newEntry;
    },

    recordExit: (id) => {
        const logs = securityService.getLogs();
        const updated = logs.map(log =>
            log.id === id ? { ...log, status: 'Out', exitTime: new Date().toISOString() } : log
        );
        localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
        return updated;
    },

    searchLogs: (query) => {
        const logs = securityService.getLogs();
        const q = query.toLowerCase();
        return logs.filter(log =>
            log.name.toLowerCase().includes(q) ||
            log.flat.toLowerCase().includes(q) ||
            log.vehicleNumber?.toLowerCase().includes(q)
        );
    },

    detectPatterns: () => {
        const logs = securityService.getLogs();
        const vehicleCounts = {};
        const abnormalPatterns = [];

        logs.forEach(log => {
            if (log.vehicleNumber) {
                vehicleCounts[log.vehicleNumber] = (vehicleCounts[log.vehicleNumber] || 0) + 1;
            }
        });

        Object.keys(vehicleCounts).forEach(v => {
            if (vehicleCounts[v] >= 3 && !securityService.isKnownVehicle(v)) {
                abnormalPatterns.push({
                    type: 'Frequent Unknown Vehicle',
                    vehicleNumber: v,
                    count: vehicleCounts[v],
                    severity: 'High'
                });
            }
        });

        return abnormalPatterns;
    },

    isKnownVehicle: (v) => {
        const known = JSON.parse(localStorage.getItem(KNOWN_VEHICLES_KEY) || JSON.stringify(initialKnown));
        return known.includes(v);
    }
};
