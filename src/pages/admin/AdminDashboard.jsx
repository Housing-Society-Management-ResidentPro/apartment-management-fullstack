import React, { useState } from 'react';
import { Activity, Clock, TrendingUp, AlertCircle, Building2, Zap, Droplets, Target, Calendar, Check, X, MapPin } from 'lucide-react';
import { useAmenities } from '../../context/AmenityContext';

const intensityColors = (pct) => {
    if (pct < 20) return 'bg-rose-50 text-[var(--text-main)] border border-[var(--accent)]'; // Low
    if (pct < 40) return 'bg-[#FAE8FF] text-[var(--text-main)] border border-[var(--secondary)]'; // Medium
    if (pct < 60) return 'bg-[#D946EF] text-white'; // High
    if (pct < 80) return 'bg-[#8B5CF6] text-white shadow-lg'; // Very High
    return 'bg-[#E11D48] text-white shadow-xl animate-pulse'; // Peak
};

export default function AdminDashboard() {
    const { facilities, bookings, updateBookingStatus, deleteBooking } = useAmenities();
    const [view, setView] = useState('analytics'); // 'analytics' or 'management'

    const times = ["6 AM", "9 AM", "12 PM", "3 PM", "6 PM", "9 PM"];
    const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

    const analysisStats = facilities.map(f => {
        // Mocking some stats based on facility name - in real app, calculate from bookings
        const statuses = {
            "Clubhouse": { peak: "90%", avg: "41%", time: "6 PM - 9 PM" },
            "Tennis Court": { peak: "95%", avg: "63%", time: "6 PM - 9 PM" },
            "Swimming Pool": { peak: "85%", avg: "55%", time: "6 PM - 9 PM" },
            "Gym": { peak: "98%", avg: "62%", time: "6 PM - 9 PM" }
        };
        return { name: f.name, ...statuses[f.name] || { peak: "0%", avg: "0%", time: "N/A" } };
    });

    const pendingBookings = bookings.filter(b => b.status === 'pending');

    return (
        <div className="space-y-10 animate-in fade-in duration-700 pb-12">
            {/* Page Header */}
            <div className="flex justify-between items-end">
                <div className="space-y-2">
                    <h1 className="text-3xl font-black heading-black uppercase leading-none" style={{ color: 'var(--text-main)' }}>Facility Usage Intel</h1>
                    <p className="label-caps text-[10px] font-bold uppercase tracking-widest" style={{ color: 'var(--secondary)' }}>Weekly Heatmap & Peak Analytics</p>
                </div>

                <div className="flex bg-white/50 p-1.5 rounded-2xl border border-[var(--accent)] shadow-sm">
                    <button
                        onClick={() => setView('analytics')}
                        className={`px-6 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${view === 'analytics' ? 'bg-indigo-600 text-white shadow-lg' : 'text-slate-500 hover:bg-white'}`}
                    >
                        Heatmap Stats
                    </button>
                    <button
                        onClick={() => setView('management')}
                        className={`px-6 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all relative ${view === 'management' ? 'bg-indigo-600 text-white shadow-lg' : 'text-slate-500 hover:bg-white'}`}
                    >
                        Booking Requests
                        {pendingBookings.length > 0 && (
                            <span className="absolute -top-1 -right-1 w-5 h-5 bg-rose-500 text-white text-[9px] flex items-center justify-center rounded-full ring-2 ring-white">
                                {pendingBookings.length}
                            </span>
                        )}
                    </button>
                </div>
            </div>

            {view === 'analytics' ? (
                <>
                    {/* Intensity Legend */}
                    <div className="orchid-card p-8 rounded-[2rem] flex items-center gap-8">
                        <span className="text-[10px] label-caps font-black opacity-60" style={{ color: 'var(--text-main)' }}>Intensity Metrics:</span>
                        <div className="flex gap-8">
                            {[
                                { label: "Low", color: "bg-rose-50" },
                                { label: "Medium", color: "bg-[#FAE8FF]" },
                                { label: "High", color: "bg-[#D946EF]" },
                                { label: "V. High", color: "bg-[#8B5CF6]" },
                                { label: "Peak", color: "bg-[#E11D48]" }
                            ].map((item, i) => (
                                <div key={i} className="flex items-center gap-2">
                                    <div className={`w-4 h-4 rounded-md border border-[var(--accent)] ${item.color}`}></div>
                                    <span className="text-[9px] label-caps font-black" style={{ color: 'var(--text-main)' }}>{item.label}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Heatmap Cards Grid */}
                    <div className="grid grid-cols-1 gap-12">
                        {facilities.map((fac, i) => (
                            <div key={i} className="orchid-card rounded-[3rem] overflow-hidden flex flex-col md:flex-row h-auto md:h-80 group">
                                {/* Facility Image */}
                                <div className="w-full md:w-[360px] relative overflow-hidden shrink-0">
                                    <img src={fac.image} alt={fac.name} className="w-full h-full object-cover group-hover:scale-110 transition duration-700" />
                                    <div className="absolute inset-0 bg-rose-900/40 group-hover:bg-rose-900/20 transition duration-700"></div>
                                    <h3 className="absolute bottom-10 left-10 text-2xl heading-black text-white uppercase tracking-widest drop-shadow-xl">{fac.name}</h3>
                                </div>

                                {/* Usage Grid */}
                                <div className="flex-1 p-10 overflow-x-auto">
                                    <div className="min-w-[640px] h-full flex flex-col">
                                        <div className="grid grid-cols-7 mb-6">
                                            {times.map((t, idx) => (
                                                <div key={idx} className="text-center text-[10px] label-caps opacity-40" style={{ color: 'var(--text-main)' }}>{t}</div>
                                            ))}
                                            <div className="text-center"></div>
                                        </div>

                                        <div className="flex-1 flex flex-col justify-between">
                                            {fac.heatmap.map((row, rowIdx) => (
                                                <div key={rowIdx} className="grid grid-cols-7 h-full items-center">
                                                    {row.map((val, pctIdx) => (
                                                        <div key={pctIdx} className="px-1.5 h-full">
                                                            <div className={`h-full flex items-center justify-center rounded-xl text-[10px] heading-black ${intensityColors(val)}`}>
                                                                {val}%
                                                            </div>
                                                        </div>
                                                    ))}
                                                    <div className="text-center text-[10px] heading-black opacity-30 uppercase tracking-widest ml-6" style={{ color: 'var(--text-main)' }}>{days[rowIdx]}</div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Peak Usage Analysis Section */}
                    <div className="orchid-card rounded-[3rem] p-12 space-y-12">
                        <div className="flex items-center gap-4">
                            <div className="p-3 bg-rose-50 rounded-2xl border border-[var(--accent)] shadow-sm">
                                <Clock className="h-6 w-6" style={{ color: 'var(--highlight)' }} />
                            </div>
                            <h2 className="text-sm heading-black uppercase tracking-[0.2em]" style={{ color: 'var(--text-main)' }}>Intelligence Output</h2>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                            {analysisStats.map((stat, i) => (
                                <div key={i} className="p-10 bg-[var(--layout-bg)] border border-[var(--accent)] rounded-[2.5rem] group hover:border-[var(--secondary)] transition-all duration-300 shadow-sm hover:shadow-xl">
                                    <h4 className="text-[11px] label-caps opacity-40 mb-8" style={{ color: 'var(--text-main)' }}>{stat.name}</h4>
                                    <div className="space-y-8">
                                        <div>
                                            <p className="text-[10px] label-caps opacity-60 mb-2" style={{ color: 'var(--text-main)' }}>Peak Load</p>
                                            <p className="text-2xl heading-black" style={{ color: 'var(--highlight)' }}>{stat.peak}</p>
                                        </div>
                                        <div>
                                            <p className="text-[10px] label-caps opacity-60 mb-2" style={{ color: 'var(--text-main)' }}>Median Usage</p>
                                            <p className="text-2xl heading-black" style={{ color: 'var(--text-main)' }}>{stat.avg}</p>
                                        </div>
                                        <div>
                                            <p className="text-[10px] label-caps opacity-60 mb-2" style={{ color: 'var(--text-main)' }}>Prime Window</p>
                                            <p className="text-md heading-black" style={{ color: 'var(--secondary)' }}>{stat.time}</p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </>
            ) : (
                <div className="space-y-12 animate-in slide-in-from-bottom-8 duration-700">
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        {/* Pending Requests Column */}
                        <div className="lg:col-span-2 space-y-6">
                            <h2 className="text-sm heading-black uppercase tracking-widest ml-4 flex items-center gap-2">
                                <Activity className="h-4 w-4 text-amber-500" />
                                Review Required
                            </h2>
                            {pendingBookings.length === 0 ? (
                                <div className="orchid-card rounded-[2.5rem] p-16 text-center space-y-4">
                                    <div className="h-16 w-16 bg-emerald-50 rounded-full flex items-center justify-center mx-auto mb-6">
                                        <Check className="h-8 w-8 text-emerald-500" />
                                    </div>
                                    <h3 className="text-xl font-black heading-black uppercase" style={{ color: 'var(--text-main)' }}>Inbound All Clear</h3>
                                    <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">No pending booking requests to process</p>
                                </div>
                            ) : (
                                <div className="space-y-4">
                                    {pendingBookings.map((b) => (
                                        <div key={b.id} className="orchid-card rounded-3xl p-8 flex items-center justify-between group hover:border-indigo-200 transition-all border border-transparent shadow-sm">
                                            <div className="flex items-center gap-6">
                                                <div className="h-14 w-14 rounded-2xl bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600 font-black">
                                                    {b.resident.charAt(0)}
                                                </div>
                                                <div>
                                                    <div className="flex items-center gap-3 mb-1">
                                                        <h4 className="text-sm font-black text-slate-900 uppercase">{b.resident}</h4>
                                                        <span className="px-2 py-0.5 bg-amber-50 text-amber-600 text-[9px] font-black rounded uppercase tracking-tighter">New Request</span>
                                                    </div>
                                                    <div className="flex items-center gap-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                                                        <div className="flex items-center gap-1.5"><MapPin className="h-3 w-3" /> {b.facility}</div>
                                                        <div className="flex items-center gap-1.5"><Calendar className="h-3 w-3" /> {b.date}</div>
                                                        <div className="flex items-center gap-1.5"><Clock className="h-3 w-3" /> {b.slot}</div>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="flex items-center gap-3">
                                                <button
                                                    onClick={() => updateBookingStatus(b.id, 'rejected')}
                                                    className="p-3 rounded-xl bg-rose-50 text-rose-500 hover:bg-rose-500 hover:text-white transition-all shadow-sm"
                                                    title="Reject"
                                                >
                                                    <X className="h-5 w-5" />
                                                </button>
                                                <button
                                                    onClick={() => updateBookingStatus(b.id, 'confirmed')}
                                                    className="p-3 rounded-xl bg-emerald-50 text-emerald-500 hover:bg-emerald-500 hover:text-white transition-all shadow-sm"
                                                    title="Approve"
                                                >
                                                    <Check className="h-5 w-5" />
                                                </button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>

                        {/* Recent History Column */}
                        <div className="space-y-6">
                            <h2 className="text-sm heading-black uppercase tracking-widest ml-4">Processed</h2>
                            <div className="orchid-card rounded-[2.5rem] p-8 space-y-6">
                                {bookings.filter(b => b.status !== 'pending').length === 0 ? (
                                    <p className="text-[10px] font-bold text-center text-slate-400 uppercase py-8">No history yet</p>
                                ) : (
                                    bookings.filter(b => b.status !== 'pending').slice(0, 5).map((b) => (
                                        <div key={b.id} className="pb-6 border-b border-slate-50 last:border-0 last:pb-0">
                                            <div className="flex justify-between items-start mb-2">
                                                <div>
                                                    <h5 className="text-[11px] font-black text-slate-800 uppercase line-clamp-1">{b.resident}</h5>
                                                    <p className="text-[9px] font-bold text-slate-400 uppercase tracking-tighter">{b.facility}</p>
                                                </div>
                                                <span className={`px-2 py-0.5 rounded text-[8px] font-black uppercase tracking-widest ${b.status === 'confirmed' ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600'}`}>
                                                    {b.status}
                                                </span>
                                            </div>
                                            <p className="text-[9px] font-bold text-slate-300 uppercase">{b.time}</p>
                                        </div>
                                    ))
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Operations recommendations - always visible as it's part of Intel */}
            <div className="p-12 rounded-[3.5rem] border border-[var(--accent)] space-y-8" style={{ backgroundColor: 'var(--layout-bg)' }}>
                <div className="flex items-center gap-4">
                    <div className="p-3 bg-white rounded-2xl border border-[var(--accent)] shadow-sm">
                        <Target className="h-6 w-6" style={{ color: 'var(--highlight)' }} />
                    </div>
                    <h2 className="text-sm heading-black uppercase tracking-[0.2em]" style={{ color: 'var(--text-main)' }}>Operations Vector</h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {[
                        { title: "Gym Optimization", desc: "Shift maintenance protocols to off-peak 3 AM windows to handle 98% load." },
                        { title: "Court Availability", desc: "Morning slots are critical. Implement a 60-minute hard limit for Tennis." },
                        { title: "Clubhouse Logistics", desc: "Evening weekends are at max. Deploy concierge support for peak guest volume." },
                        { title: "Pool Engagement", desc: "Usage is steady at 55%. Introduce 'Night Swim' events to shift evening load." }
                    ].map((rec, i) => (
                        <div key={i} className="flex gap-6 items-start p-8 bg-white border border-[var(--accent)] rounded-3xl shadow-sm hover:shadow-md transition-shadow">
                            <div className="w-2 h-2 rounded-full mt-2.5 shrink-0" style={{ backgroundColor: 'var(--highlight)' }}></div>
                            <div>
                                <h5 className="text-xs heading-black mb-1" style={{ color: 'var(--text-main)' }}>{rec.title}</h5>
                                <p className="text-[11px] font-bold leading-relaxed opacity-60" style={{ color: 'var(--text-main)' }}>{rec.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
