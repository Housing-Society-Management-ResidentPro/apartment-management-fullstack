import React, { useState } from 'react';

import {
    Shield,
    UserPlus,
    Users,
    Clock,
    CheckCircle2,
    Phone,
    Home,
    CreditCard,
    User,
    XCircle,
    AlertCircle,
    LogOut
} from 'lucide-react';

import { useVisitors } from '../../context/VisitorContext';

export default function SecurityPage() {

    const {
        visitors,
        checkIn,
        checkOut,
        stats
    } = useVisitors();

    const [showCheckInForm, setShowCheckInForm] = useState(false);

    const [formError, setFormError] = useState('');

    const [formData, setFormData] = useState({
        visitorName: '',
        phoneNumber: '',
        flatNumber: '',
        residentName: '',
        photoIdType: 'Aadhaar Card',
        purposeOfVisit: ''
    });

    // =========================
    // INPUT CHANGE
    // =========================

    const handleInputChange = (e) => {

        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value
        }));
    };

    // =========================
    // CHECK IN
    // =========================

    const handleSubmit = async (e) => {

        e.preventDefault();

        setFormError('');

        if (
            !formData.visitorName ||
            !formData.phoneNumber ||
            !formData.flatNumber ||
            !formData.residentName
        ) {
            setFormError('Please fill all required fields');
            return;
        }

        await checkIn({
            ...formData,
            status: 'ACTIVE',
            approvalStatus: 'PENDING',
            checkInTime: new Date().toLocaleTimeString(),
            checkOutTime: null
        });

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

    // =========================
    // CHECK OUT
    // =========================

    const handleCheckOut = async (visitorId) => {

        await checkOut(visitorId);
    };

    return (

        <div className="space-y-10 pb-20">

            {/* HEADER */}

            <div>

                <h1 className="text-3xl font-black text-gray-900 uppercase tracking-widest mb-3">
                    Security Portal
                </h1>

                <p className="text-[11px] text-gray-400 font-bold uppercase tracking-widest">
                    Visitor Management & Gate Control
                </p>

            </div>

            {/* STATS */}

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

                <div className="bg-white p-8 rounded-[2rem] border border-gray-100 shadow-sm">

                    <div className="flex justify-between items-start">

                        <div>

                            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">
                                Active Visitors
                            </p>

                            <h3 className="text-4xl font-black text-gray-900">
                                {stats.activeVisitors}
                            </h3>

                        </div>

                        <div className="p-4 rounded-2xl bg-emerald-50 text-emerald-500">
                            <Users className="h-5 w-5" />
                        </div>

                    </div>

                </div>

                <div className="bg-white p-8 rounded-[2rem] border border-gray-100 shadow-sm">

                    <div className="flex justify-between items-start">

                        <div>

                            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">
                                Total Visitors
                            </p>

                            <h3 className="text-4xl font-black text-gray-900">
                                {stats.totalToday}
                            </h3>

                        </div>

                        <div className="p-4 rounded-2xl bg-blue-50 text-blue-500">
                            <Users className="h-5 w-5" />
                        </div>

                    </div>

                </div>

                <div className="bg-white p-8 rounded-[2rem] border border-gray-100 shadow-sm">

                    <div className="flex justify-between items-start">

                        <div>

                            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">
                                Checked Out
                            </p>

                            <h3 className="text-4xl font-black text-gray-900">
                                {stats.checkedOut}
                            </h3>

                        </div>

                        <div className="p-4 rounded-2xl bg-purple-50 text-purple-500">
                            <Clock className="h-5 w-5" />
                        </div>

                    </div>

                </div>

            </div>

            {/* BUTTON */}

            <button
                onClick={() => setShowCheckInForm(!showCheckInForm)}
                className="flex items-center gap-3 px-8 py-4 bg-emerald-600 hover:bg-emerald-700 text-white rounded-[2rem] font-black text-sm uppercase tracking-widest"
            >

                <UserPlus className="h-5 w-5" />

                Check In New Visitor

            </button>

            {/* FORM */}

            {showCheckInForm && (

                <form
                    onSubmit={handleSubmit}
                    className="bg-white rounded-[2.5rem] border border-gray-100 shadow-lg p-10 space-y-8"
                >

                    <h2 className="text-sm font-black uppercase tracking-widest">
                        Check In Visitor
                    </h2>

                    {formError && (

                        <div className="p-4 rounded-xl bg-red-50 border border-red-100 text-red-600 text-sm font-bold flex items-center gap-2">

                            <AlertCircle className="h-4 w-4" />

                            {formError}

                        </div>
                    )}

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                        <input
                            name="visitorName"
                            value={formData.visitorName}
                            onChange={handleInputChange}
                            placeholder="Visitor Name"
                            className="p-4 border-2 border-gray-100 rounded-2xl font-bold"
                        />

                        <input
                            name="phoneNumber"
                            value={formData.phoneNumber}
                            onChange={handleInputChange}
                            placeholder="Phone Number"
                            className="p-4 border-2 border-gray-100 rounded-2xl font-bold"
                        />

                        <input
                            name="flatNumber"
                            value={formData.flatNumber}
                            onChange={handleInputChange}
                            placeholder="Flat Number"
                            className="p-4 border-2 border-gray-100 rounded-2xl font-bold"
                        />

                        <input
                            name="residentName"
                            value={formData.residentName}
                            onChange={handleInputChange}
                            placeholder="Resident Name"
                            className="p-4 border-2 border-gray-100 rounded-2xl font-bold"
                        />

                    </div>

                    <div className="flex gap-4">

                        <button
                            type="submit"
                            className="flex-1 py-4 bg-emerald-600 text-white rounded-2xl font-black uppercase"
                        >
                            Check In
                        </button>

                        <button
                            type="button"
                            onClick={() => setShowCheckInForm(false)}
                            className="px-8 py-4 bg-gray-100 rounded-2xl font-black uppercase"
                        >
                            Cancel
                        </button>

                    </div>

                </form>
            )}

            {/* VISITORS */}

            <div className="bg-white rounded-[2.5rem] border border-gray-100 shadow-sm overflow-hidden">

                <div className="divide-y divide-gray-100">

                    {visitors.map((visitor) => (

                        <div
                            key={visitor.id}
                            className="p-10 space-y-6"
                        >

                            <div className="flex justify-between items-center">

                                <div className="flex items-center gap-3 flex-wrap">

                                    <h3 className="text-2xl font-black">
                                        {visitor.visitorName}
                                    </h3>

                                    {visitor.status === 'ACTIVE' && (

                                        <span className="px-3 py-1 bg-emerald-50 text-emerald-600 rounded-lg text-[10px] font-black uppercase flex items-center gap-1">

                                            <CheckCircle2 className="h-3 w-3" />

                                            Active

                                        </span>
                                    )}

                                    {visitor.status === 'CHECKED_OUT' && (

                                        <span className="px-3 py-1 bg-gray-100 text-gray-600 rounded-lg text-[10px] font-black uppercase">

                                            Checked Out

                                        </span>
                                    )}

                                </div>

                                {/* CHECKOUT BUTTON */}

                                {visitor.status === 'ACTIVE' && (

                                    <button
                                        onClick={() => handleCheckOut(visitor.id)}
                                        className="flex items-center gap-2 px-6 py-3 bg-red-600 hover:bg-red-700 text-white rounded-2xl text-[11px] font-black uppercase"
                                    >

                                        <LogOut className="h-4 w-4" />

                                        Check Out

                                    </button>
                                )}

                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 p-6 bg-gray-50 rounded-2xl">

                                <div className="flex items-center gap-3">

                                    <Phone className="h-4 w-4 text-emerald-600" />

                                    <div>

                                        <p className="text-[9px] font-black uppercase text-gray-400">
                                            Phone
                                        </p>

                                        <p className="text-sm font-bold text-gray-700">
                                            {visitor.phoneNumber}
                                        </p>

                                    </div>

                                </div>

                                <div className="flex items-center gap-3">

                                    <Home className="h-4 w-4 text-emerald-600" />

                                    <div>

                                        <p className="text-[9px] font-black uppercase text-gray-400">
                                            Flat
                                        </p>

                                        <p className="text-sm font-bold text-gray-700">
                                            {visitor.flatNumber}
                                        </p>

                                    </div>

                                </div>

                                <div className="flex items-center gap-3">

                                    <User className="h-4 w-4 text-emerald-600" />

                                    <div>

                                        <p className="text-[9px] font-black uppercase text-gray-400">
                                            Resident
                                        </p>

                                        <p className="text-sm font-bold text-gray-700">
                                            {visitor.residentName}
                                        </p>

                                    </div>

                                </div>

                                <div className="flex items-center gap-3">

                                    <CreditCard className="h-4 w-4 text-emerald-600" />

                                    <div>

                                        <p className="text-[9px] font-black uppercase text-gray-400">
                                            ID Type
                                        </p>

                                        <p className="text-sm font-bold text-gray-700">
                                            {visitor.photoIdType}
                                        </p>

                                    </div>

                                </div>

                            </div>

                        </div>
                    ))}

                </div>

            </div>

        </div>
    );
}