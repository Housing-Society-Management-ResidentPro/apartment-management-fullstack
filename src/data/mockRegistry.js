export const MOCK_REGISTRY = [
    { unitNumber: "A-101", ownerName: "Rahul Sharma", status: "Occupied" },
    { unitNumber: "A-102", ownerName: "Priya Patel", status: "Occupied" },
    { unitNumber: "B-201", ownerName: "Amit Kumar", status: "Vacant" },
    { unitNumber: "B-202", ownerName: "Sneha Gupta", status: "Occupied" },
    { unitNumber: "C-301", ownerName: "Vikram Singh", status: "Occupied" },
];

export const checkUnitOwnership = (unit, name) => {
    const record = MOCK_REGISTRY.find(
        (r) => r.unitNumber === unit && r.ownerName.toLowerCase() === name.toLowerCase()
    );
    return !!record;
};
