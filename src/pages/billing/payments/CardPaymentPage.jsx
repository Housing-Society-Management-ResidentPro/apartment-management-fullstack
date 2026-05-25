import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { CreditCard, Lock, ArrowLeft } from 'lucide-react';
import { useBilling } from '../../../context/BillingContext';

export default function CardPaymentPage() {
    const navigate = useNavigate();
    const location = useLocation();
    const { markAsPaid } = useBilling();

    // Get bill details from navigation state
    const { billId, amount, billName } = location.state || { billId: null, amount: 0, billName: 'Bill' };

    const [loading, setLoading] = useState(false);

    const handlePay = (e) => {
        e.preventDefault();
        setLoading(true);
        // Simulate payment processing
        setTimeout(() => {
            markAsPaid(billId);
            setLoading(false);
            alert('Payment Successful!');
            navigate('/billing');
        }, 2000);
    };

    return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
            <div className="max-w-md w-full bg-white rounded-[2.5rem] shadow-2xl border border-gray-100 overflow-hidden">
                <div className="p-10 bg-gradient-to-br from-purple-600 to-indigo-700 text-white">
                    <button
                        onClick={() => navigate('/billing')}
                        className="mb-8 p-3 bg-white/10 hover:bg-white/20 rounded-2xl transition"
                    >
                        <ArrowLeft className="h-5 w-5" />
                    </button>
                    <div className="flex items-center gap-4 mb-2">
                        <CreditCard className="h-8 w-8" />
                        <h1 className="text-2xl font-black">Card Payment</h1>
                    </div>
                    <p className="text-purple-100 font-medium opacity-80 uppercase tracking-widest text-[10px]">Secure Transaction</p>
                </div>

                <div className="p-10">
                    <div className="mb-10 p-6 bg-purple-50 rounded-2xl border border-purple-100">
                        <p className="text-[10px] font-black text-purple-600 uppercase tracking-[0.2em] mb-1">Paying for</p>
                        <h3 className="text-lg font-bold text-gray-900">{billName}</h3>
                        <div className="mt-4 pt-4 border-t border-purple-100 flex justify-between items-center">
                            <span className="text-sm font-medium text-gray-500">Amount to Pay</span>
                            <span className="text-2xl font-black text-gray-900">₹{amount}</span>
                        </div>
                    </div>

                    <form onSubmit={handlePay} className="space-y-6">
                        <div className="space-y-2">
                            <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Card Number</label>
                            <input
                                required
                                type="text"
                                placeholder="xxxx xxxx xxxx xxxx"
                                className="w-full px-6 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:ring-2 focus:ring-purple-600 focus:outline-none transition font-medium"
                            />
                        </div>

                        <div className="grid grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Expiry Date</label>
                                <input
                                    required
                                    type="text"
                                    placeholder="MM/YY"
                                    className="w-full px-6 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:ring-2 focus:ring-purple-600 focus:outline-none transition font-medium"
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">CVV</label>
                                <input
                                    required
                                    type="password"
                                    placeholder="***"
                                    maxLength="3"
                                    className="w-full px-6 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:ring-2 focus:ring-purple-600 focus:outline-none transition font-medium"
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Card Holder Name</label>
                            <input
                                required
                                type="text"
                                placeholder="Full Name on Card"
                                className="w-full px-6 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:ring-2 focus:ring-purple-600 focus:outline-none transition font-medium"
                            />
                        </div>

                        <div className="pt-4 flex items-center gap-4">
                            <button
                                type="button"
                                onClick={() => navigate('/billing')}
                                className="flex-1 px-8 py-5 bg-gray-100 text-gray-600 rounded-2xl text-[11px] font-black uppercase tracking-widest hover:bg-gray-200 transition"
                            >
                                Cancel
                            </button>
                            <button
                                type="submit"
                                disabled={loading}
                                className="flex-[2] px-8 py-5 bg-purple-600 text-white rounded-2xl text-[11px] font-black uppercase tracking-widest hover:bg-purple-700 transition shadow-xl shadow-purple-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3"
                            >
                                {loading ? (
                                    <>
                                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                                        Processing...
                                    </>
                                ) : (
                                    <>
                                        <Lock className="h-4 w-4" /> Pay Now
                                    </>
                                )}
                            </button>
                        </div>
                    </form>

                    <div className="mt-8 flex items-center justify-center gap-2 text-gray-400">
                        <Lock className="h-3 w-3" />
                        <span className="text-[10px] font-bold uppercase tracking-widest">PCI-DSS Compliant Gateway</span>
                    </div>
                </div>
            </div>
        </div>
    );
}
