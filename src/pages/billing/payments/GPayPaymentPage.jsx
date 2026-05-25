import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Smartphone, ArrowLeft, ShieldCheck } from 'lucide-react';
import { useBilling } from '../../../context/BillingContext';

export default function GPayPaymentPage() {
    const navigate = useNavigate();
    const location = useLocation();
    const { markAsPaid } = useBilling();

    const { billId, amount, billName } = location.state || { billId: null, amount: 0, billName: 'Bill' };

    const [loading, setLoading] = useState(false);

    const handleConfirm = () => {
        setLoading(true);
        setTimeout(() => {
            markAsPaid(billId);
            setLoading(false);
            alert('GPay Payment Successful!');
            navigate('/billing');
        }, 1500);
    };

    return (
        <div className="min-h-screen bg-[#202124] flex items-center justify-center p-4">
            <div className="max-w-sm w-full bg-white rounded-[2rem] shadow-2xl overflow-hidden">
                <div className="p-8 flex flex-col items-center text-center">
                    <button
                        onClick={() => navigate('/billing')}
                        className="self-start mb-6 p-3 hover:bg-gray-100 rounded-full transition"
                    >
                        <ArrowLeft className="h-5 w-5 text-gray-600" />
                    </button>

                    <div className="mb-8">
                        {/* Google Pay Logo Simulation */}
                        <div className="flex items-center gap-2 mb-2">
                            <span className="text-2xl font-medium text-[#5f6368]">Google</span>
                            <span className="bg-[#4285f4] text-white px-3 py-1 rounded text-xl font-bold">Pay</span>
                        </div>
                    </div>

                    <div className="w-20 h-20 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mb-6">
                        <Smartphone className="h-10 w-10" />
                    </div>

                    <h2 className="text-xl font-bold text-gray-900 mb-1">Confirm Payment</h2>
                    <p className="text-sm text-gray-500 mb-10">ResidentPro Management System</p>

                    <div className="w-full space-y-4 mb-10">
                        <div className="flex justify-between items-center px-4">
                            <span className="text-sm font-medium text-gray-500">{billName}</span>
                            <span className="text-sm font-bold text-gray-900">₹{amount}</span>
                        </div>
                        <div className="h-px bg-gray-100 w-full"></div>
                        <div className="flex justify-between items-center px-4">
                            <span className="text-lg font-bold text-gray-900">Total</span>
                            <span className="text-2xl font-black text-gray-900">₹{amount}</span>
                        </div>
                    </div>

                    <div className="w-full space-y-4">
                        <button
                            disabled={loading}
                            onClick={handleConfirm}
                            className="w-full py-4 bg-[#1a73e8] text-white rounded-full font-bold hover:bg-[#1557b0] transition shadow-lg shadow-blue-100 flex items-center justify-center gap-3 disabled:opacity-50"
                        >
                            {loading ? (
                                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                            ) : "Confirm Payment"}
                        </button>
                        <button
                            onClick={() => navigate('/billing')}
                            className="w-full py-4 text-[#1a73e8] font-bold hover:bg-blue-50 rounded-full transition"
                        >
                            Cancel
                        </button>
                    </div>

                    <div className="mt-10 flex items-center gap-2 text-emerald-600">
                        <ShieldCheck className="h-4 w-4" />
                        <span className="text-[10px] font-black uppercase tracking-widest leading-none">Security by Google</span>
                    </div>
                </div>
            </div>
        </div>
    );
}
