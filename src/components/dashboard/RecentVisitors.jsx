export default function RecentVisitors() {
    const visitors = [
        { id: 1, name: 'Zomato Delivery', type: 'Delivery', time: '10:45 AM', status: 'Exited', vehicle: 'TN-01-AB-1234' },
        { id: 2, name: 'Ravi (Plumber)', type: 'Service', time: '11:30 AM', status: 'Inside', vehicle: 'None' },
        { id: 3, name: 'Priya s Friend', type: 'Guest', time: '12:15 PM', status: 'Inside', vehicle: 'TN-03-XY-5678' },
        { id: 4, name: 'Amazon Delivery', type: 'Delivery', time: '01:00 PM', status: 'Exited', vehicle: 'TN-02-ZZ-9999' },
    ];

    return (
        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center">
                <h3 className="font-semibold text-gray-900">Recent Visitors</h3>
                <button className="text-sm text-violet-600 hover:text-violet-800 font-medium">View All</button>
            </div>
            <div className="overflow-x-auto">
                <table className="w-full text-left text-sm text-gray-600">
                    <thead className="bg-gray-50 text-xs uppercase font-medium text-gray-500">
                        <tr>
                            <th className="px-6 py-3">Visitor Name</th>
                            <th className="px-6 py-3">Type</th>
                            <th className="px-6 py-3">Entry Time</th>
                            <th className="px-6 py-3">Vehicle</th>
                            <th className="px-6 py-3">Status</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                        {visitors.map((visitor) => (
                            <tr key={visitor.id} className="hover:bg-gray-50">
                                <td className="px-6 py-4 font-medium text-gray-900">{visitor.name}</td>
                                <td className="px-6 py-4">
                                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${visitor.type === 'Delivery' ? 'bg-orange-100 text-orange-700' :
                                        visitor.type === 'Service' ? 'bg-violet-100 text-violet-700' :
                                            'bg-pink-100 text-pink-700'
                                        }`}>
                                        {visitor.type}
                                    </span>
                                </td>
                                <td className="px-6 py-4">{visitor.time}</td>
                                <td className="px-6 py-4">{visitor.vehicle}</td>
                                <td className="px-6 py-4">
                                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${visitor.status === 'Inside' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                                        }`}>
                                        {visitor.status === 'Inside' && <span className="w-2 h-2 mr-1 bg-green-500 rounded-full animate-pulse"></span>}
                                        {visitor.status}
                                    </span>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
