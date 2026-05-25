import React, { useState } from 'react';
import {
    Users,
    CheckCircle2,
    XCircle,
    Clock,
    Search,
    Smartphone,
    Home,
    User,
    ChevronRight,
    Check,
    X
} from 'lucide-react';

import { useVisitors } from '../../context/VisitorContext';

export default function AdminVisitorLogsPage() {

    const { visitors, updateApprovalStatus } = useVisitors();

    const [searchTerm, setSearchTerm] = useState('');
    const [filterStatus, setFilterStatus] = useState('ALL');
    const [notification, setNotification] = useState(null);

    // Notification + Update
    const handleApproval = (id, status) => {

        updateApprovalStatus(id, status);

        setNotification({
            type: status === 'ALLOWED' ? 'success' : 'error',
            message:
                status === 'ALLOWED'
                    ? 'Visitor Allowed Successfully'
                    : 'Visitor Not Allowed'
        });

        setTimeout(() => {
            setNotification(null);
        }, 3000);
    };

    // Fix Undefined Status
    const normalizedVisitors = visitors.map((visitor) => ({
        ...visitor,

        approvalStatus:
            visitor.approvalStatus || 'PENDING'
    }));

    // Search + Filter
    const filteredVisitors = normalizedVisitors.filter((v) => {

        const matchesSearch =
            (v.visitorName || '')
                .toLowerCase()
                .includes(searchTerm.toLowerCase()) ||

            (v.flatNumber || '')
                .toLowerCase()
                .includes(searchTerm.toLowerCase());

        const matchesFilter =
            filterStatus === 'ALL' ||
            v.approvalStatus === filterStatus;

        return matchesSearch && matchesFilter;
    });

    // Dynamic Stats
    const activeVisitors = normalizedVisitors.filter(
        (v) => v.approvalStatus === 'ALLOWED'
    ).length;

    const allowedToday = normalizedVisitors.filter(
        (v) => v.approvalStatus === 'ALLOWED'
    ).length;

    const pendingVisitors = normalizedVisitors.filter(
        (v) => v.approvalStatus === 'PENDING'
    ).length;

    const summaryStats = [
        {
            label: "Active Visitors",
            value: activeVisitors,
            icon: Users,
            color: "text-emerald-600",
            bg: "bg-emerald-50"
        },
        {
            label: "Visitors Allowed Today",
            value: allowedToday,
            icon: CheckCircle2,
            color: "text-blue-600",
            bg: "bg-blue-50"
        },
        {
            label: "Pending Approvals",
            value: pendingVisitors,
            icon: Clock,
            color: "text-amber-600",
            bg: "bg-amber-50"
        }
    ];

    return (

        <div className="space-y-10 animate-in fade-in duration-700 pb-20">

            {/* Notification */}
            {notification && (

                <div className={`fixed top-10 right-10 z-[100] p-5 rounded-2xl shadow-2xl flex items-center gap-4

                    ${notification.type === 'success'
                        ? 'bg-emerald-600'
                        : 'bg-red-600'
                    }

                    text-white`}>

                    {notification.type === 'success'
                        ? <CheckCircle2 className="h-5 w-5" />
                        : <XCircle className="h-5 w-5" />
                    }

                    <p className="text-xs font-black uppercase tracking-widest">
                        {notification.message}
                    </p>
                </div>
            )}

            {/* Header */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">

                <div>
                    <h1 className="text-3xl font-black text-gray-900 uppercase tracking-widest leading-none mb-3">
                        Visitor Intelligence
                    </h1>

                    <p className="text-[11px] text-gray-400 font-bold uppercase tracking-widest">
                        Global Visitor Access & Approval Logs
                    </p>
                </div>

                {/* Search */}
                <div className="flex items-center gap-4 w-full md:w-auto">

                    <div className="relative flex-1 md:w-72">

                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />

                        <input
                            type="text"
                            placeholder="Find visitor or flat..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full pl-12 pr-4 py-3 bg-white border border-gray-100 rounded-xl text-[11px] font-bold focus:outline-none focus:border-indigo-500 transition shadow-sm"
                        />
                    </div>
                </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

                {summaryStats.map((stat, i) => (

                    <div
                        key={i}
                        className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm hover:shadow-md transition"
                    >

                        <div className="flex justify-between items-start">

                            <div>
                                <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">
                                    {stat.label}
                                </p>

                                <h3 className="text-4xl font-black text-gray-900">
                                    {stat.value}
                                </h3>
                            </div>

                            <div className={`p-4 rounded-2xl ${stat.bg} ${stat.color}`}>
                                <stat.icon className="h-5 w-5" />
                            </div>

                        </div>
                    </div>
                ))}
            </div>

            {/* Filter Tabs */}
            <div className="flex gap-2 p-1.5 bg-gray-100/50 rounded-2xl w-fit">

                {['ALL', 'PENDING', 'ALLOWED', 'NOT_ALLOWED'].map((status) => (

                    <button
                        key={status}
                        onClick={() => setFilterStatus(status)}
                        className={`px-6 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition

                        ${filterStatus === status
                                ? 'bg-white text-indigo-600 shadow-sm border border-indigo-100'
                                : 'text-gray-400 hover:text-gray-600 hover:bg-gray-200/50'
                            }`}
                    >
                        {status.replace('_', ' ')}
                    </button>
                ))}
            </div>

            {/* Visitor List */}
            <div className="space-y-6">

                {filteredVisitors.length === 0 ? (

                    <div className="bg-white p-20 rounded-[3rem] border border-dashed border-gray-200 text-center flex flex-col items-center">

                        <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mb-6">
                            <Users className="h-8 w-8 text-gray-300" />
                        </div>

                        <h3 className="text-sm font-black text-gray-900 uppercase tracking-widest mb-2">
                            No Records Found
                        </h3>

                        <p className="text-xs text-gray-400 font-medium">
                            Clear search or filters to see all intelligence.
                        </p>
                    </div>

                ) : (

                    filteredVisitors.map((visitor) => (

                        <div
                            key={visitor.id}
                            className="bg-white p-8 sm:p-10 rounded-[2.5rem] border border-gray-100 shadow-sm hover:shadow-xl hover:shadow-indigo-100/30 transition-all duration-500 relative overflow-hidden"
                        >

                            {/* Glow */}
                            <div className={`absolute top-0 right-0 w-32 h-32 blur-3xl opacity-10

                                ${visitor.approvalStatus === 'ALLOWED'
                                    ? 'bg-emerald-500'
                                    : visitor.approvalStatus === 'NOT_ALLOWED'
                                        ? 'bg-red-500'
                                        : 'bg-amber-500'
                                }`}
                            />

                            <div className="relative z-10 flex flex-col lg:flex-row justify-between gap-10">

                                {/* Left */}
                                <div className="flex-1 space-y-6">

                                    {/* Name + Status */}
                                    <div className="flex flex-wrap items-center gap-4">

                                        <h3 className="text-xl font-black text-gray-900">
                                            {visitor.visitorName || 'Unknown Visitor'}
                                        </h3>

                                        {/* Pending */}
                                        {visitor.approvalStatus === 'PENDING' && (
                                            <span className="px-3 py-1 bg-amber-50 text-amber-600 border border-amber-100 rounded-lg text-[9px] font-black uppercase tracking-wider flex items-center gap-1.5 animate-pulse">
                                                <Clock className="h-3 w-3" />
                                                Pending
                                            </span>
                                        )}

                                        {/* Allowed */}
                                        {visitor.approvalStatus === 'ALLOWED' && (
                                            <span className="px-3 py-1 bg-emerald-50 text-emerald-600 border border-emerald-100 rounded-lg text-[9px] font-black uppercase tracking-wider flex items-center gap-1.5">
                                                <CheckCircle2 className="h-3 w-3" />
                                                Allowed
                                            </span>
                                        )}

                                        {/* Not Allowed */}
                                        {visitor.approvalStatus === 'NOT_ALLOWED' && (
                                            <span className="px-3 py-1 bg-red-50 text-red-600 border border-red-100 rounded-lg text-[9px] font-black uppercase tracking-wider flex items-center gap-1.5">
                                                <XCircle className="h-3 w-3" />
                                                Not Allowed
                                            </span>
                                        )}
                                    </div>

                                    {/* Details */}
                                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">

                                        {/* Contact */}
                                        <div className="flex items-center gap-3">

                                            <div className="p-2.5 bg-slate-50 rounded-xl">
                                                <Smartphone className="h-4 w-4" />
                                            </div>

                                            <div>
                                                <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest">
                                                    Contact
                                                </p>

                                                <p className="text-xs font-bold text-gray-700">
                                                    {visitor.phoneNumber || 'N/A'}
                                                </p>
                                            </div>
                                        </div>

                                        {/* Flat */}
                                        <div className="flex items-center gap-3">

                                            <div className="p-2.5 bg-slate-50 rounded-xl">
                                                <Home className="h-4 w-4" />
                                            </div>

                                            <div>
                                                <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest">
                                                    Flat
                                                </p>

                                                <p className="text-xs font-bold text-gray-700">
                                                    {visitor.flatNumber || 'N/A'}
                                                </p>
                                            </div>
                                        </div>

                                        {/* Resident */}
                                        <div className="flex items-center gap-3">

                                            <div className="p-2.5 bg-slate-50 rounded-xl">
                                                <User className="h-4 w-4" />
                                            </div>

                                            <div>
                                                <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest">
                                                    Resident
                                                </p>

                                                <p className="text-xs font-bold text-gray-700">
                                                    {visitor.residentName || 'N/A'}
                                                </p>
                                            </div>
                                        </div>

                                        {/* Check In */}
                                        <div className="flex items-center gap-3">

                                            <div className="p-2.5 bg-slate-50 rounded-xl">
                                                <Clock className="h-4 w-4" />
                                            </div>

                                            <div>
                                                <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest">
                                                    Check In
                                                </p>

                                                <p className="text-xs font-bold text-gray-700">
                                                    {visitor.checkInTime || 'N/A'}
                                                </p>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Footer */}
                                    <div className="pt-4 border-t border-gray-50 flex flex-col sm:flex-row justify-between gap-4">

                                        <div>
                                            <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest mb-1.5 opacity-60">
                                                Purpose Of Visit
                                            </p>

                                            <p className="text-sm font-medium text-gray-600 italic">
                                                "{visitor.purposeOfVisit || 'N/A'}"
                                            </p>
                                        </div>

                                        <div className="flex items-center gap-3 text-[10px] font-extrabold text-slate-400 uppercase tracking-widest">

                                            ID Verified Via {visitor.photoIdType || 'N/A'}

                                            <ChevronRight className="h-3 w-3" />
                                        </div>
                                    </div>
                                </div>

                                {/* Right Buttons */}
                                <div className="lg:w-52 flex flex-row lg:flex-col justify-end lg:justify-center gap-4 shrink-0">

                                    {/* Pending Buttons */}
                                    {visitor.approvalStatus === 'PENDING' && (
                                        <>
                                            <button
                                                onClick={() =>
                                                    handleApproval(visitor.id, 'ALLOWED')
                                                }
                                                className="flex-1 flex items-center justify-center gap-2 py-4 bg-emerald-600 hover:bg-emerald-700 text-white rounded-2xl text-[10px] font-black uppercase tracking-[0.15em] shadow-lg transition"
                                            >
                                                <Check className="h-4 w-4" />
                                                Allow Visitor
                                            </button>

                                            <button
                                                onClick={() =>
                                                    handleApproval(visitor.id, 'NOT_ALLOWED')
                                                }
                                                className="flex-1 flex items-center justify-center gap-2 py-4 bg-red-50 border border-red-100 text-red-600 hover:bg-red-100 rounded-2xl text-[10px] font-black uppercase tracking-[0.15em] transition"
                                            >
                                                <X className="h-4 w-4" />
                                                Not Allow
                                            </button>
                                        </>
                                    )}

                                    {/* Allowed Button */}
                                    {visitor.approvalStatus === 'ALLOWED' && (
                                        <button
                                            onClick={() =>
                                                handleApproval(visitor.id, 'NOT_ALLOWED')
                                            }
                                            className="w-full flex items-center justify-center gap-2 py-4 rounded-2xl text-[10px] font-black uppercase tracking-[0.15em] bg-red-50 text-red-600 hover:bg-red-100 transition"
                                        >
                                            <X className="h-4 w-4" />
                                            Not Allow
                                        </button>
                                    )}

                                    {/* Not Allowed Button */}
                                    {visitor.approvalStatus === 'NOT_ALLOWED' && (
                                        <button
                                            onClick={() =>
                                                handleApproval(visitor.id, 'ALLOWED')
                                            }
                                            className="w-full flex items-center justify-center gap-2 py-4 rounded-2xl text-[10px] font-black uppercase tracking-[0.15em] bg-emerald-50 text-emerald-600 hover:bg-emerald-100 transition"
                                        >
                                            <Check className="h-4 w-4" />
                                            Allow Visitor
                                        </button>
                                    )}

                                </div>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}