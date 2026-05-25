import React from 'react';
import {
    TrendingUp, ArrowUpRight, ArrowDownRight,
    DollarSign, Calendar, Zap, Rocket,
    PieChart as PieIcon, LineChart as LineIcon, BarChart3, Target
} from 'lucide-react';
import {
    LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend,
    ResponsiveContainer, PieChart, Pie, Cell, BarChart, Bar
} from 'recharts';

export default function AdminExpenseTrendsPage() {
    // Summary Data
    const summaryMetrics = [
        { label: "Total Expenses (2025)", value: "₹56.0L", sub: "Across all categories", icon: DollarSign, color: "text-red-500", bg: "bg-red-50" },
        { label: "Avg Monthly Expense", value: "₹467K", sub: "Per month average", icon: Calendar, color: "text-purple-500", bg: "bg-purple-50" },
        { label: "YoY Savings", value: "₹212K", sub: "3.6% reduction", icon: TrendingUp, color: "text-emerald-500", bg: "bg-emerald-50", trend: "down" },
        { label: "Highest Expense", value: "Maintenance", sub: "45.6% of total", icon: BarChart3, color: "text-pink-500", bg: "bg-pink-50" }
    ];

    // Chart Data
    const monthlyTrendData = [
        { month: 'Jan', Amenities: 45000, Maintenance: 185000, Staff: 115000, Utilities: 95000 },
        { month: 'Feb', Amenities: 38000, Maintenance: 165000, Staff: 115000, Utilities: 88000 },
        { month: 'Mar', Amenities: 52000, Maintenance: 205000, Staff: 122000, Utilities: 92000 },
        { month: 'Apr', Amenities: 48000, Maintenance: 175000, Staff: 122000, Utilities: 98000 },
        { month: 'May', Amenities: 55000, Maintenance: 215000, Staff: 128000, Utilities: 105000 },
        { month: 'Jun', Amenities: 50000, Maintenance: 185000, Staff: 128000, Utilities: 102000 },
        { month: 'Jul', Amenities: 58000, Maintenance: 195000, Staff: 132000, Utilities: 108000 },
        { month: 'Aug', Amenities: 52000, Maintenance: 188000, Staff: 132000, Utilities: 98000 },
        { month: 'Sep', Amenities: 48000, Maintenance: 178000, Staff: 138000, Utilities: 95000 },
        { month: 'Oct', Amenities: 54000, Maintenance: 202000, Staff: 138000, Utilities: 92000 },
        { month: 'Nov', Amenities: 50000, Maintenance: 192000, Staff: 142000, Utilities: 90000 },
        { month: 'Dec', Amenities: 60000, Maintenance: 205000, Staff: 148000, Utilities: 95000 }
    ];

    const breakdownData = [
        { name: 'Staff Salaries', value: 32.5, color: '#8b5cf6', amount: '₹15.9L' },
        { name: 'Maintenance & Repairs', value: 45.6, color: '#ec4899', amount: '₹22.4L' },
        { name: 'Utilities', value: 23.6, color: '#ef4444', amount: '₹11.6L' },
        { name: 'Amenities', value: 12.5, color: '#f59e0b', amount: '₹6.1L' }
    ];

    const yoyData = [
        { month: 'Jan', '2025': 480000, '2026': 450000 },
        { month: 'Feb', '2025': 430000, '2026': 420000 },
        { month: 'Mar', '2025': 520000, '2026': 500000 },
        { month: 'Apr', '2025': 490000, '2026': 480000 },
        { month: 'May', '2025': 550000, '2026': 530000 },
        { month: 'Jun', '2025': 510000, '2026': 490000 },
        { month: 'Jul', '2025': 540000, '2026': 520000 },
        { month: 'Aug', '2025': 500000, '2026': 485000 },
        { month: 'Sep', '2025': 515000, '2026': 495000 },
        { month: 'Oct', '2025': 530000, '2026': 510000 },
        { month: 'Nov', '2025': 525000, '2026': 515000 },
        { month: 'Dec', '2025': 560000, '2026': 540000 }
    ];

    const detailedAnalysis = [
        { label: "Staff Salaries", total: "₹1,595,000", avg: "₹132,917", share: 32.5, color: "bg-[#8b5cf6]" },
        { label: "Maintenance & Repairs", total: "₹2,236,000", avg: "₹186,333", share: 45.6, color: "bg-[#ec4899]" },
        { label: "Utilities", total: "₹1,159,000", avg: "₹96,583", share: 23.6, color: "bg-[#ef4444]" },
        { label: "Amenities", total: "₹611,000", avg: "₹50,917", share: 12.5, color: "bg-[#f59e0b]" }
    ];

    const quarterlyData = [
        { q: "Q1 2024", total: "₹13.2L", months: [{ m: "Jan", v: "445K" }, { m: "Feb", v: "411K" }, { m: "Mar", v: "464K" }] },
        { q: "Q2 2024", total: "₹14.0L", months: [{ m: "Apr", v: "446K" }, { m: "May", v: "495K" }, { m: "Jun", v: "462K" }] },
        { q: "Q3 2024", total: "₹14.2L", months: [{ m: "Jul", v: "491K" }, { m: "Aug", v: "470K" }, { m: "Sep", v: "458K" }] },
        { q: "Q4 2024", total: "₹14.6L", months: [{ m: "Oct", v: "482K" }, { m: "Nov", v: "473K" }, { m: "Dec", v: "504K" }] }
    ];

    return (
        <div className="space-y-10 animate-in fade-in duration-700 pb-20">
            {/* Summary Metrics Row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {summaryMetrics.map((item, i) => (
                    <div key={i} className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm space-y-4">
                        <div className="flex justify-between items-start">
                            <div>
                                <p className="text-[10px] font-black text-gray-400 border-b border-gray-50 pb-2 mb-2 uppercase tracking-widest">{item.label}</p>
                                <h3 className="text-2xl font-black text-gray-900">{item.value}</h3>
                            </div>
                            <div className={`p-4 ${item.bg} ${item.color} rounded-2xl`}>
                                <item.icon className="h-5 w-5" />
                            </div>
                        </div>
                        <div className="flex items-center gap-2">
                            {item.trend && <span className="text-[10px] font-black text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full flex items-center gap-1"><ArrowDownRight className="h-3 w-3" /> 3.6% reduction</span>}
                            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{item.sub}</p>
                        </div>
                    </div>
                ))}
            </div>

            {/* Monthly Trend Chart */}
            <div className="bg-white rounded-[2.5rem] border border-gray-100 shadow-sm p-10 space-y-8">
                <h2 className="text-sm font-black text-gray-900 uppercase tracking-widest">Monthly Expense Trend (2025)</h2>
                <div className="h-[350px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={monthlyTrendData}>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                            <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 10, fontWeight: 900, fill: '#64748b' }} />
                            <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fontWeight: 900, fill: '#64748b' }} />
                            <Tooltip contentStyle={{ borderRadius: '1rem', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }} />
                            <Legend iconType="circle" wrapperStyle={{ paddingTop: '20px', fontSize: '10px', fontWeight: '900', textTransform: 'uppercase' }} />
                            <Line type="monotone" dataKey="Amenities" stroke="#f59e0b" strokeWidth={2} dot={{ r: 4, strokeWidth: 2 }} activeDot={{ r: 6 }} />
                            <Line type="monotone" dataKey="Maintenance" stroke="#ec4899" strokeWidth={2} dot={{ r: 4, strokeWidth: 2 }} activeDot={{ r: 6 }} />
                            <Line type="monotone" dataKey="Staff" stroke="#8b5cf6" strokeWidth={2} dot={{ r: 4, strokeWidth: 2 }} activeDot={{ r: 6 }} />
                            <Line type="monotone" dataKey="Utilities" stroke="#ef4444" strokeWidth={2} dot={{ r: 4, strokeWidth: 2 }} activeDot={{ r: 6 }} />
                        </LineChart>
                    </ResponsiveContainer>
                </div>
            </div>

            {/* Breakdown row: Pie Chart + YoY Comparison */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Expense Breakdown Pie */}
                <div className="bg-white rounded-[2.5rem] border border-gray-100 shadow-sm p-10 space-y-8">
                    <h2 className="text-sm font-black text-gray-900 uppercase tracking-widest">Expense Breakdown (2025)</h2>
                    <div className="flex flex-col sm:flex-row items-center gap-10">
                        <div className="h-[250px] w-[250px] relative flex-shrink-0">
                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                    <Pie
                                        data={breakdownData}
                                        cx="50%"
                                        cy="50%"
                                        innerRadius={0}
                                        outerRadius={100}
                                        paddingAngle={2}
                                        dataKey="value"
                                    >
                                        {breakdownData.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={entry.color} stroke="none" />
                                        ))}
                                    </Pie>
                                    <Tooltip />
                                </PieChart>
                            </ResponsiveContainer>
                        </div>
                        <div className="space-y-6 flex-1">
                            {breakdownData.map((item, i) => (
                                <div key={i} className="flex justify-between items-center group">
                                    <div className="flex items-center gap-3">
                                        <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }}></div>
                                        <span className="text-[11px] font-black text-gray-600 uppercase tracking-tight">{item.name}</span>
                                    </div>
                                    <span className="text-sm font-black text-gray-900">{item.amount}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* YoY YoY Comparison Chart */}
                <div className="bg-white rounded-[2.5rem] border border-gray-100 shadow-sm p-10 space-y-8">
                    <h2 className="text-sm font-black text-gray-900 uppercase tracking-widest">Year-over-Year Comparison</h2>
                    <div className="h-[250px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={yoyData}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 10, fontWeight: 900, fill: '#64748b' }} />
                                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fontWeight: 900, fill: '#64748b' }} />
                                <Tooltip contentStyle={{ borderRadius: '1rem', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }} />
                                <Legend iconType="square" wrapperStyle={{ paddingTop: '10px', fontSize: '10px', textTransform: 'uppercase' }} />
                                <Bar dataKey="2025" fill="#94a3b8" radius={[4, 4, 0, 0]} barSize={15} />
                                <Bar dataKey="2026" fill="#818cf8" radius={[4, 4, 0, 0]} barSize={15} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                    <div className="bg-emerald-50 p-4 rounded-2xl">
                        <p className="text-[10px] font-black text-emerald-700 uppercase tracking-widest text-center">Great job! Total expenses reduced by ₹212K compared to 2023</p>
                    </div>
                </div>
            </div>

            {/* Detailed Category Analysis Progress bars */}
            <div className="bg-white rounded-[2.5rem] border border-gray-100 shadow-sm p-10 space-y-10">
                <h2 className="text-sm font-black text-gray-900 uppercase tracking-widest">Detailed Category Analysis</h2>
                <div className="space-y-8">
                    {detailedAnalysis.map((item, i) => (
                        <div key={i} className="space-y-4">
                            <div className="flex justify-between items-end">
                                <div>
                                    <h4 className="text-lg font-black text-gray-900">{item.label}</h4>
                                    <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">Total: {item.total} | Avg/month: {item.avg}</p>
                                </div>
                                <div className="text-right">
                                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Share</p>
                                    <p className="text-xl font-black text-gray-900">{item.share}%</p>
                                </div>
                            </div>
                            <div className="h-2.5 bg-gray-50 rounded-full overflow-hidden">
                                <div className={`${item.color} h-full transition-all duration-1000`} style={{ width: `${item.share}%` }}></div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Quarterly Breakdown Row */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {quarterlyData.map((q, i) => (
                    <div key={i} className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm space-y-6">
                        <div className="flex justify-between items-center border-b border-gray-50 pb-4">
                            <h4 className="text-[11px] font-black text-gray-400 uppercase tracking-widest text-center">{q.q}</h4>
                            <span className="text-lg font-black text-gray-900">{q.total}</span>
                        </div>
                        <div className="space-y-4">
                            {q.months.map((m, idx) => (
                                <div key={idx} className="flex justify-between items-center">
                                    <span className="text-[10px] font-bold text-gray-400 uppercase">{m.m}</span>
                                    <span className="text-xs font-black text-gray-700">₹{m.v}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>

            {/* Financial Insights Section */}
            <div className="bg-red-50/30 border border-red-100 p-12 rounded-[3.5rem] space-y-8">
                <div className="flex items-center gap-3">
                    <Target className="h-6 w-6 text-red-600" />
                    <h2 className="text-sm font-black text-gray-900 uppercase tracking-widest">Financial Insights</h2>
                </div>
                <ul className="space-y-6">
                    {[
                        "Maintenance costs show seasonal variation - highest in May (₹2.05L), plan preventive maintenance during low months",
                        "Utilities expenses increased in summer months - consider energy-efficient solutions like solar panels",
                        "Overall expenses are 3.2% lower than 2023 - cost optimization strategies are working",
                        "Staff costs are stable at ₹1.3L/month - no unexpected variations",
                        "December shows highest amenities expense due to holiday season - expected pattern"
                    ].map((insight, i) => (
                        <li key={i} className="flex gap-4 items-start">
                            <div className="w-1.5 h-1.5 rounded-full bg-red-400 mt-2 shrink-0"></div>
                            <p className="text-xs font-bold text-gray-700/80 leading-relaxed uppercase tracking-wide italic leading-7 border-l-2 border-red-100 pl-6">"{insight}"</p>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
}
