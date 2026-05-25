import React, { useState } from 'react';
import {
    Users, Car, Phone, Smartphone, Trash2, Plus,
    CreditCard, CheckCircle, TrendingUp, AlertCircle, ClipboardList
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

// Logic hook
import { useDashboard } from '../../hooks/useDashboard';
import { useVisitors } from '../../context/VisitorContext';
import { useUser } from '../../context/UserContext';
import { useComplaints } from '../../context/ComplaintContext';
import { useAmenities } from '../../context/AmenityContext';

export default function HomePage() {
    const navigate = useNavigate();
    const { family, setFamily, vehicles, setVehicles, addItem, deleteItem } = useDashboard();
    const { stats } = useVisitors();
    const { userData } = useUser();
    const { complaints } = useComplaints();
    const { bookings } = useAmenities();

    const residentData = userData?.Resident || {};
    const residentName = residentData.fullName || 'Parthiban';
    const residentPhoto = residentData.profileImage || null;
    const residentInitial = residentName.charAt(0).toUpperCase();

    // Dynamic Calculations
    const myComplaints = complaints.filter(c => c.resident === residentName || c.resident === "Parthiban");
    const activeTickets = myComplaints.filter(c => c.status !== 'Resolved').length;

    const myBookings = bookings.filter(b => b.resident === residentName || b.resident === "Parthiban");
    const activeBookingsCount = myBookings.filter(b => b.status === 'confirmed').length || myBookings.length;

    // Form States
    const [newFamily, setNewFamily] = useState({ name: '', role: '', age: '' });
    const [newVehicle, setNewVehicle] = useState({ type: 'Car', number: '', model: '' });

    return (
        <div className="max-w-7xl mx-auto p-4 sm:p-6 lg:p-10 space-y-12 antialiased min-h-screen">

            {/* HEADER */}
            <header className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                    <h1 className="text-4xl heading-black" style={{ color: 'var(--text-main)' }}>Dashboard Overview</h1>
                    <p className="label-caps text-xs mt-2" style={{ color: 'var(--secondary)' }}>Resident Intel • {residentName}</p>
                </div>
                <div className="flex items-center gap-3 px-5 py-2.5 orchid-card rounded-full">
                    <CheckCircle className="h-4 w-4" style={{ color: 'var(--primary)' }} />
                    <span className="text-[10px] label-caps" style={{ color: 'var(--text-main)' }}>Security Verified</span>
                </div>
            </header>

            {/* ANALYTICS GRID */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard title="Visitors Today" value={stats.totalToday || 0} trend="Active" icon={Users} color="var(--primary)" className="card-violet card-multi-glow" />
                <StatCard title="My Bookings" value={activeBookingsCount} status={activeBookingsCount > 0 ? "Active" : "None"} icon={CreditCard} color="var(--secondary)" className="card-magenta card-multi-glow" />
                <StatCard title="Open Tickets" value={activeTickets} status={activeTickets > 0 ? "Pending" : "Clear"} icon={AlertCircle} color="var(--highlight)" className="card-rose card-multi-glow" />
                <StatCard title="Streak" value="8 mo" status="Elite" icon={ClipboardList} color="var(--vibrant-amber)" className="card-amber card-multi-glow" />
            </div>

            {/* RESIDENT PROFILE - ELECTRIC GRADIENT */}
            <div className="relative overflow-hidden rounded-[2.5rem] p-10 shadow-2xl profile-gradient text-white">
                <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-[100px] -mr-32 -mt-32" />

                <div className="relative z-10 flex flex-col md:flex-row justify-between items-center gap-8">
                    <div className="flex items-center gap-8">
                        <div className="h-24 w-24 rounded-3xl bg-white/20 backdrop-blur-xl overflow-hidden flex items-center justify-center border border-white/30 text-4xl heading-black text-white shadow-2xl">
                            {residentPhoto
                                ? <img src={residentPhoto} alt="profile" className="w-full h-full object-cover" />
                                : residentInitial
                            }
                        </div>
                        <div>
                            <h2 className="text-3xl heading-black">{residentName}</h2>
                            <p className="opacity-90 font-bold text-lg mt-1 italic">Flat A-101 • Prestige Hub</p>
                        </div>
                    </div>
                    <div className="bg-white/10 backdrop-blur-xl border border-white/20 p-6 rounded-[2rem] text-center min-w-[200px]">
                        <p className="label-caps text-[10px] mb-2 text-rose-100">Loyalty Standing</p>
                        <p className="text-4xl heading-black">12 Months</p>
                    </div>
                </div>
            </div>

            {/* MAIN CONTENT GRID */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">

                {/* Family Section */}
                <SectionCard title="Family Database" icon={Users} className="card-violet shadow-2xl">
                    <div className="space-y-4">
                        {family.map(m => (
                            <ItemRow
                                key={m.id}
                                title={m.name}
                                sub={`${m.role} • ${m.age}`}
                                onDelete={() => deleteItem(setFamily, m.id)}
                            />
                        ))}
                        <div className="mt-10 pt-8 border-t border-purple-200/50 space-y-4">
                            <FormInput placeholder="Full Name" value={newFamily.name} onChange={e => setNewFamily({ ...newFamily, name: e.target.value })} />
                            <div className="grid grid-cols-2 gap-4">
                                <FormInput placeholder="Relation" value={newFamily.role} onChange={e => setNewFamily({ ...newFamily, role: e.target.value })} />
                                <FormInput placeholder="Age" value={newFamily.age} onChange={e => setNewFamily({ ...newFamily, age: e.target.value })} />
                            </div>
                            <ActionButton label="Register Member" color="var(--primary)" onClick={() => addItem(setFamily, newFamily, () => setNewFamily({ name: '', role: '', age: '' }))} />
                        </div>
                    </div>
                </SectionCard>

                {/* Vehicles Section */}
                <SectionCard title="Vehicle Fleet" icon={Car} className="card-magenta shadow-2xl">
                    <div className="space-y-4">
                        {vehicles.map(v => (
                            <ItemRow
                                key={v.id}
                                title={v.name}
                                sub={v.role}
                                onDelete={() => deleteItem(setVehicles, v.id)}
                            />
                        ))}
                        <div className="mt-10 pt-8 border-t border-pink-200/50 space-y-4">
                            <FormInput placeholder="Registration Number" value={newVehicle.number} onChange={e => setNewVehicle({ ...newVehicle, number: e.target.value })} />
                            <FormInput placeholder="Model Specification" value={newVehicle.model} onChange={e => setNewVehicle({ ...newVehicle, model: e.target.value })} />
                            <ActionButton label="Deploy Vehicle" color="var(--secondary)" onClick={() => addItem(setVehicles, { name: newVehicle.number, role: newVehicle.model }, () => setNewVehicle({ type: 'Car', number: '', model: '' }))} />
                        </div>
                    </div>
                </SectionCard>

            </div>

            {/* EXTRA WIDGET: RECENT ACTIVITY */}
            <div className="rounded-[3rem] overflow-hidden flex flex-col border orchid-card shadow-2xl transition-all duration-500 mt-10">
                <div className="p-8 flex items-center justify-between border-b border-white/20 bg-white/10 backdrop-blur-md">
                    <div className="flex items-center gap-5">
                        <div className="p-3 bg-white/90 rounded-2xl border border-white shadow-sm">
                            <TrendingUp className="h-6 w-6 text-purple-600" />
                        </div>
                        <h3 className="label-caps text-xs" style={{ color: 'var(--text-main)' }}>Community Activity Overview</h3>
                    </div>
                </div>
                <div className="p-10 relative">
                    <div className="card-glass-overlay" />
                    <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div className="bg-white/40 border border-white/50 backdrop-blur-md p-6 rounded-3xl">
                            <p className="text-[10px] label-caps text-purple-700 mb-2">Latest Complaint</p>
                            <p className="text-sm font-bold text-gray-800">
                                {myComplaints.length > 0 ? myComplaints[myComplaints.length - 1].title : "No recent complaints"}
                            </p>
                            <p className="text-xs text-gray-500 mt-1">Status: {myComplaints.length > 0 ? myComplaints[myComplaints.length - 1].status : "N/A"}</p>
                        </div>
                        <div className="bg-white/40 border border-white/50 backdrop-blur-md p-6 rounded-3xl">
                            <p className="text-[10px] label-caps text-purple-700 mb-2">Upcoming Booking</p>
                            <p className="text-sm font-bold text-gray-800">
                                {myBookings.length > 0 ? myBookings[myBookings.length - 1].facility : "No upcoming bookings"}
                            </p>
                            <p className="text-xs text-gray-500 mt-1">Date: {myBookings.length > 0 ? myBookings[myBookings.length - 1].date : "N/A"}</p>
                        </div>
                        <div className="bg-white/40 border border-white/50 backdrop-blur-md p-6 rounded-3xl">
                            <p className="text-[10px] label-caps text-purple-700 mb-2">Quick Action</p>
                            <p className="text-sm font-bold text-gray-800 mb-3">Need Assistance?</p>
                            <button
                                onClick={() => navigate('/feedback')}
                                className="w-full py-2 bg-gradient-to-r from-purple-500 to-rose-500 text-white rounded-xl text-xs font-black uppercase tracking-widest shadow-lg active:scale-95 transition-all"
                            >
                                Contact Admin
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

/* --- COMPONENTS --- */

function StatCard({ title, value, trend, status, icon: Icon, color, className }) {
    return (
        <div className={`rounded-[2.5rem] p-8 relative overflow-hidden group transition-all duration-500 border shadow-xl ${className}`}>
            <div className="card-glass-overlay" />
            <div className="card-shimmer-overlay" />
            <div className="absolute right-[-20px] bottom-[-20px] h-32 w-32 opacity-15 group-hover:scale-125 group-hover:rotate-12 transition-transform duration-700">
                <Icon className="h-full w-full" style={{ color }} />
            </div>

            <div className="relative z-10 flex flex-col h-full justify-between">
                <div className="flex justify-between items-start">
                    <div className="p-3.5 bg-white/90 backdrop-blur-md rounded-2xl border border-white shadow-sm">
                        <Icon className="h-6 w-6" style={{ color }} />
                    </div>
                    {trend && (
                        <span className="text-[10px] heading-black bg-white/40 backdrop-blur-sm text-[var(--text-main)] px-3 py-1.5 rounded-full border border-white/50">
                            {trend}
                        </span>
                    )}
                    {status && (
                        <span className="text-[10px] label-caps bg-white/40 backdrop-blur-sm text-[var(--text-main)] px-3 py-1.5 rounded-full border border-white/50">
                            {status}
                        </span>
                    )}
                </div>
                <div className="mt-10">
                    <p className="label-caps text-[10px] opacity-60 mb-2" style={{ color: 'var(--text-main)' }}>{title}</p>
                    <h3 className="text-4xl heading-black" style={{ color: 'var(--text-main)' }}>{value}</h3>
                </div>
            </div>
        </div>
    );
}

function SectionCard({ title, icon: Icon, children, className = "" }) {
    return (
        <div className={`rounded-[3rem] overflow-hidden flex flex-col border transition-all duration-500 ${className || 'orchid-card'}`}>
            <div className="p-8 flex items-center gap-5 border-b border-white/20 bg-white/10 backdrop-blur-md">
                <div className="p-3 bg-white/90 rounded-2xl border border-white shadow-sm">
                    <Icon className="h-6 w-6" style={{ color: 'var(--secondary)' }} />
                </div>
                <h3 className="label-caps text-xs" style={{ color: 'var(--text-main)' }}>{title}</h3>
            </div>
            <div className="p-10 flex-1 relative">
                <div className="card-glass-overlay" />
                <div className="relative z-10">{children}</div>
            </div>
        </div>
    );
}

function ItemRow({ title, sub, onDelete }) {
    return (
        <div className="flex items-center justify-between p-6 rounded-3xl bg-[var(--layout-bg)] border border-[var(--accent)] group hover:bg-white hover:border-[var(--secondary)] transition-all">
            <div className="flex items-center gap-5">
                <div className="h-14 w-14 rounded-xl bg-white text-[var(--primary)] flex items-center justify-center heading-black text-xl border border-[var(--accent)] shadow-sm">
                    {title.charAt(0)}
                </div>
                <div>
                    <h4 className="text-md heading-black leading-tight" style={{ color: 'var(--text-main)' }}>{title}</h4>
                    <p className="label-caps text-[9px] mt-1.5" style={{ color: 'var(--text-main)', opacity: 0.6 }}>{sub}</p>
                </div>
            </div>
            <button key={title} onClick={onDelete} className="p-3 text-[var(--text-main)] opacity-40 hover:opacity-100 hover:text-[var(--highlight)] hover:bg-rose-50 rounded-2xl transition-all">
                <Trash2 className="h-5 w-5" />
            </button>
        </div>
    );
}

function FormInput(props) {
    return (
        <input
            {...props}
            className="w-full p-5 bg-white border border-[var(--accent)] rounded-2xl text-sm font-semibold focus:ring-2 focus:ring-[var(--secondary)] transition-all outline-none placeholder:opacity-30"
            style={{ color: 'var(--text-main)' }}
        />
    );
}

function ActionButton({ label, onClick, color = "var(--primary)" }) {
    return (
        <button
            onClick={onClick}
            className="w-full py-5 text-white rounded-2xl text-xs heading-black uppercase tracking-widest transition-all shadow-lg active:scale-95 flex items-center justify-center gap-3"
            style={{ backgroundColor: color }}
        >
            <Plus className="h-5 w-5" /> {label}
        </button>
    );
}