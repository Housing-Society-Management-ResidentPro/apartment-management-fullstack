import React, { useState } from 'react';
import {
    Shield, UserPlus, Users, Clock,
    LogOut, CheckCircle2, Phone,
    Home, CreditCard, User, XCircle
} from 'lucide-react';
import { useVisitors } from '../../context/VisitorContext';

export default function SecurityPage() {
    const { visitors, checkIn, checkOut, stats } = useVisitors();
    const [showCheckInForm, setShowCheckInForm] = useState(false);
    const [formData, setFormData] = useState({
        visitorName: '',
        phoneNumber: '',
        flatNumber: '',
        residentName: '',
        photoIdType: 'Aadhaar Card',
        purposeOfVisit: ''
    });

    const displayStats = [
        { label: "Active Visitors", value: stats.activeVisitors, icon: Users, color: "text-emerald-500", bg: "bg-emerald-50" },
        { label: "Total Visitors (Today)", value: stats.totalToday, icon: Users, color: "text-blue-500", bg: "bg-blue-50" },
        { label: "Checked Out", value: stats.checkedOut, icon: Clock, color: "text-purple-500", bg: "bg-purple-50" }
    ];

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!formData.visitorName || !formData.phoneNumber || !formData.flatNumber || !formData.residentName) {
            alert("Please fill in all required fields.");
            return;
        }
        checkIn(formData);
        setFormData({
            visitorName: '',
            phoneNumber: '',
            flatNumber: '',
            residentName: '',
            photoIdType: 'Aadhaar Card',
            purposeOfVisit: ''
        });
        setShowCheckInForm(false);
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    return (
        <div className="space-y-10 animate-in fade-in duration-700 pb-20">
            {/* Header */}
            <div>
                <h1 className="text-3xl font-black text-gray-900 uppercase tracking-widest leading-none mb-3">Security Portal</h1>
                <p className="text-[11px] text-gray-400 font-bold uppercase tracking-widest">Visitor Management & Gate Control</p>
            </div>

            {/* Stats Row */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {displayStats.map((stat, i) => (
                    <div key={i} className="bg-white p-8 rounded-[2rem] border border-gray-100 shadow-sm space-y-4 hover:shadow-md transition">
                        <div className="flex justify-between items-start">
                            <div>
                                <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">{stat.label}</p>
                                <h3 className="text-3xl font-black text-gray-900 leading-none">{stat.value}</h3>
                            </div>
                            <div className={`p-4 ${stat.bg} ${stat.color} rounded-2xl`}>
                                <stat.icon className="h-5 w-5" />
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Check In Button */}
            <button
                onClick={() => setShowCheckInForm(!showCheckInForm)}
                className="flex items-center gap-3 px-8 py-4 bg-emerald-600 hover:bg-emerald-700 text-white rounded-[2rem] font-black text-sm uppercase tracking-widest shadow-xl shadow-emerald-200 transition active:scale-95"
            >
                <UserPlus className="h-5 w-5" />
                Check In New Visitor
            </button>

            {/* Check In Form */}
            {showCheckInForm && (
                <form onSubmit={handleSubmit} className="bg-white rounded-[2.5rem] border border-gray-100 shadow-lg p-10 space-y-8 animate-in fade-in duration-300">
                    <h2 className="text-sm font-black text-gray-900 uppercase tracking-widest">Check In Visitor</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-3">
                            <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Visitor Name *</label>
                            <input
                                name="visitorName"
                                value={formData.visitorName}
                                onChange={handleInputChange}
                                type="text"
                                placeholder="Enter visitor name"
                                className="w-full p-4 bg-white border-2 border-gray-100 rounded-2xl text-sm font-bold text-gray-700 focus:outline-none focus:border-emerald-500 transition placeholder:text-gray-300"
                                required
                            />
                        </div>
                        <div className="space-y-3">
                            <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Phone Number *</label>
                            <input
                                name="phoneNumber"
                                value={formData.phoneNumber}
                                onChange={handleInputChange}
                                type="tel"
                                placeholder="Enter phone number"
                                className="w-full p-4 bg-white border-2 border-gray-100 rounded-2xl text-sm font-bold text-gray-700 focus:outline-none focus:border-emerald-500 transition placeholder:text-gray-300"
                                required
                            />
                        </div>
                        <div className="space-y-3">
                            <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Flat Number *</label>
                            <input
                                name="flatNumber"
                                value={formData.flatNumber}
                                onChange={handleInputChange}
                                type="text"
                                placeholder="e.g., A-101"
                                className="w-full p-4 bg-white border-2 border-gray-100 rounded-2xl text-sm font-bold text-gray-700 focus:outline-none focus:border-emerald-500 transition placeholder:text-gray-300"
                                required
                            />
                        </div>
                        <div className="space-y-3">
                            <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Resident Name *</label>
                            <input
                                name="residentName"
                                value={formData.residentName}
                                onChange={handleInputChange}
                                type="text"
                                placeholder="Enter resident name"
                                className="w-full p-4 bg-white border-2 border-gray-100 rounded-2xl text-sm font-bold text-gray-700 focus:outline-none focus:border-emerald-500 transition placeholder:text-gray-300"
                                required
                            />
                        </div>
                        <div className="space-y-3">
                            <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Photo ID Type</label>
                            <select
                                name="photoIdType"
                                value={formData.photoIdType}
                                onChange={handleInputChange}
                                className="w-full p-4 bg-white border-2 border-gray-100 rounded-2xl text-sm font-bold text-gray-700 focus:outline-none focus:border-emerald-500 transition appearance-none"
                            >
                                <option>Aadhaar Card</option>
                                <option>Driving License</option>
                                <option>PAN Card</option>
                                <option>Passport</option>
                                <option>Voter ID</option>
                            </select>
                        </div>
                        <div className="space-y-3">
                            <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Purpose of Visit</label>
                            <input
                                name="purposeOfVisit"
                                value={formData.purposeOfVisit}
                                onChange={handleInputChange}
                                type="text"
                                placeholder="e.g., Family visit, Delivery"
                                className="w-full p-4 bg-white border-2 border-gray-100 rounded-2xl text-sm font-bold text-gray-700 focus:outline-none focus:border-emerald-500 transition placeholder:text-gray-300"
                            />
                        </div>
                    </div>
                    <div className="flex gap-4">
                        <button type="submit" className="flex-1 py-4 bg-emerald-600 hover:bg-emerald-700 text-white rounded-[2rem] font-black text-xs uppercase tracking-widest shadow-lg shadow-emerald-100 transition active:scale-95">
                            Check In
                        </button>
                        <button
                            type="button"
                            onClick={() => setShowCheckInForm(false)}
                            className="px-8 py-4 bg-gray-100 hover:bg-gray-200 text-gray-600 rounded-[2rem] font-black text-xs uppercase tracking-widest transition active:scale-95"
                        >
                            Cancel
                        </button>
                    </div>
                </form>
            )}

            {/* Visitor Log */}
            <div className="bg-white rounded-[2.5rem] border border-gray-100 shadow-sm overflow-hidden">
                <div className="p-10 border-b border-gray-50 bg-gray-50/30">
                    <h2 className="text-sm font-black text-gray-900 uppercase tracking-widest">Visitor Log</h2>
                </div>
                <div className="divide-y divide-gray-50">
                    {visitors.map((visitor) => (
                        <div key={visitor.id} className="p-10 hover:bg-gray-50/30 transition space-y-6">
                            {/* Header Row */}
                            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                                <div className="flex items-center gap-3">
                                    <h3 className="text-lg font-black text-gray-900">{visitor.visitorName}</h3>
                                    <div className="flex items-center gap-2">
                                        {visitor.status === 'ACTIVE' ? (
                                            <span className="px-3 py-1 bg-emerald-50 text-emerald-600 rounded-lg text-[9px] font-black uppercase tracking-wider flex items-center gap-1">
                                                <CheckCircle2 className="h-3 w-3" />
                                                Active
                                            </span>
                                        ) : (
                                            <span className="px-3 py-1 bg-gray-100 text-gray-500 rounded-lg text-[9px] font-black uppercase tracking-wider">
                                                Checked Out
                                            </span>
                                        )}

                                        {/* Approval Status Badge */}
                                        {visitor.approvalStatus === 'PENDING' && (
                                            <span className="px-3 py-1 bg-amber-50 text-amber-600 border border-amber-100 rounded-lg text-[9px] font-black uppercase tracking-wider flex items-center gap-1.5 animate-pulse">
                                                <Clock className="h-3 w-3" /> Pending Admin
                                            </span>
                                        )}
                                        {visitor.approvalStatus === 'ALLOWED' && (
                                            <span className="px-3 py-1 bg-blue-50 text-blue-600 border border-blue-100 rounded-lg text-[9px] font-black uppercase tracking-wider flex items-center gap-1.5">
                                                <Shield className="h-3 w-3" /> Entry Authorized
                                            </span>
                                        )}
                                        {visitor.approvalStatus === 'NOT_ALLOWED' && (
                                            <span className="px-3 py-1 bg-red-50 text-red-600 border border-red-100 rounded-lg text-[9px] font-black uppercase tracking-wider flex items-center gap-1.5">
                                                <XCircle className="h-3 w-3" /> Entry Rejected
                                            </span>
                                        )}
                                    </div>
                                </div>
                                {visitor.status === 'ACTIVE' && (
                                    <button
                                        onClick={() => checkOut(visitor.id)}
                                        className="px-6 py-2.5 bg-red-600 hover:bg-red-700 text-white rounded-xl text-[10px] font-black uppercase tracking-widest shadow-lg shadow-red-100 transition active:scale-95"
                                    >
                                        Check Out
                                    </button>
                                )}
                            </div>

                            {/* Info Grid */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 p-6 bg-emerald-50/30 rounded-2xl">
                                <div className="flex items-center gap-3">
                                    <Phone className="h-4 w-4 text-emerald-500" />
                                    <div>
                                        <p className="text-[9px] font-black text-emerald-600 uppercase tracking-widest">Phone</p>
                                        <p className="text-sm font-bold text-gray-700">{visitor.phoneNumber}</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3">
                                    <Home className="h-4 w-4 text-emerald-500" />
                                    <div>
                                        <p className="text-[9px] font-black text-emerald-600 uppercase tracking-widest">Flat</p>
                                        <p className="text-sm font-bold text-gray-700">{visitor.flatNumber}</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3">
                                    <User className="h-4 w-4 text-emerald-500" />
                                    <div>
                                        <p className="text-[9px] font-black text-emerald-600 uppercase tracking-widest">Resident</p>
                                        <p className="text-sm font-bold text-gray-700">{visitor.residentName}</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3">
                                    <CreditCard className="h-4 w-4 text-emerald-500" />
                                    <div>
                                        <p className="text-[9px] font-black text-emerald-600 uppercase tracking-widest">ID Type</p>
                                        <p className="text-sm font-bold text-gray-700">{visitor.photoIdType}</p>
                                    </div>
                                </div>
                            </div>

                            {/* Purpose & Timestamps */}
                            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pt-4 border-t border-gray-50">
                                <div>
                                    <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest mb-1">Purpose</p>
                                    <p className="text-sm font-bold text-gray-700">{visitor.purposeOfVisit}</p>
                                </div>
                                <div className="text-left sm:text-right">
                                    <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest mb-1">Check-in</p>
                                    <p className="text-xs font-bold text-gray-600">{visitor.checkInTime}</p>
                                    {visitor.checkOutTime && (
                                        <>
                                            <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest mb-1 mt-2">Check-out</p>
                                            <p className="text-xs font-bold text-gray-600">{visitor.checkOutTime}</p>
                                        </>
                                    )}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Security Protocol Notice */}
            <div className="bg-emerald-50 border border-emerald-100 p-8 rounded-[2.5rem] flex items-start gap-4">
                <Shield className="h-5 w-5 text-emerald-600 shrink-0 mt-1" />
                <div>
                    <h3 className="text-xs font-black text-emerald-900 uppercase tracking-widest mb-2">Security Protocol</h3>
                    <p className="text-sm font-medium text-emerald-700 leading-relaxed">
                        All visitor entries are automatically logged and shared with admin. Please verify photo ID before check-in.
                    </p>
                </div>
            </div>
        </div>
    );
}
