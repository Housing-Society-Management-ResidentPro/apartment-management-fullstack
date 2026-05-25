import { BarChart3, Users, Clock, AlertTriangle } from 'lucide-react';

export default function VisitorStats() {
    const stats = [
        { title: 'Total Visitors Today', value: '42', icon: Users, color: 'var(--primary)', className: 'card-violet' },
        { title: 'Peak Hours', value: '6PM - 8PM', icon: Clock, color: 'var(--secondary)', className: 'card-magenta' },
        { title: 'Active Passes', value: '12', icon: BarChart3, color: 'var(--vibrant-amber)', className: 'card-amber' },
        { title: 'Security Alerts', value: '0', icon: AlertTriangle, color: 'var(--highlight)', className: 'card-rose' },
    ];

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {stats.map((stat, index) => (
                <div key={index} className={`relative overflow-hidden group p-8 rounded-[2.5rem] border shadow-xl transition-all duration-500 ${stat.className} card-multi-glow`}>
                    <div className="card-glass-overlay" />
                    <div className="card-shimmer-overlay" />
                    <div className="relative z-10 flex flex-col h-full justify-between">
                        <div className="flex justify-between items-start mb-6">
                            <div className="p-3 bg-white/90 backdrop-blur-md rounded-2xl border border-white shadow-sm">
                                <stat.icon className="h-6 w-6" style={{ color: stat.color }} />
                            </div>
                        </div>
                        <div>
                            <p className="label-caps text-[10px] opacity-60 mb-2" style={{ color: 'var(--text-main)' }}>{stat.title}</p>
                            <p className="text-3xl heading-black" style={{ color: 'var(--text-main)' }}>{stat.value}</p>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
}
