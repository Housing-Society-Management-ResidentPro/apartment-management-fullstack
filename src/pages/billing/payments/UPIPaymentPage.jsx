import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Smartphone, ArrowLeft, QrCode } from 'lucide-react';
import { useBilling } from '../../../context/BillingContext';

export default function UPIPaymentPage() {
    const navigate = useNavigate();
    const location = useLocation();
    const { markAsPaid } = useBilling();

    const { billId, amount, billName } = location.state || { billId: null, amount: 0, billName: 'Bill' };

    const [upiId, setUpiId] = useState('');
    const [loading, setLoading] = useState(false);

    const handlePay = (e) => {
        e.preventDefault();
        if (!upiId.includes('@')) {
            alert('Please enter a valid UPI ID');
            return;
        }
        setLoading(true);
        setTimeout(() => {
            markAsPaid(billId);
            setLoading(false);
            alert('UPI Payment Request Approved!');
            navigate('/billing');
        }, 2000);
    };

    return (
        <div className="min-h-screen bg-indigo-50 flex items-center justify-center p-4">
            <div className="max-w-md w-full bg-white rounded-[2.5rem] shadow-2xl overflow-hidden border border-indigo-100">
                <div className="p-10 text-center">
                    <button
                        onClick={() => navigate('/billing')}
                        className="float-left p-3 hover:bg-gray-100 rounded-full transition"
                    >
                        <ArrowLeft className="h-5 w-5 text-gray-600" />
                    </button>

                    <div className="mx-auto w-16 h-16 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mb-6">
                        <QrCode className="h-8 w-8" />
                    </div>

                    <h1 className="text-2xl font-black text-gray-900 mb-2">UPI Payment</h1>
                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-10">Scan or Enter UPI ID</p>

                    <div className="bg-gray-50 p-6 rounded-2xl mb-8 flex items-center justify-between">
                        <div className="text-left">
                            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Amount Payable</p>
                            <p className="text-2xl font-black text-gray-900 tracking-tighter">₹{amount}</p>
                        </div>
                        <div className="text-right">
                            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">For</p>
                            <p className="text-xs font-bold text-gray-700">{billName}</p>
                        </div>
                    </div>

                    <form onSubmit={handlePay} className="space-y-6">
                        <div className="space-y-2 text-left">
                            <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-4">Enter UPI ID</label>
                            <input
                                required
                                type="text"
                                value={upiId}
                                onChange={(e) => setUpiId(e.target.value)}
                                placeholder="name@bank or mobile@upi"
                                className="w-full px-8 py-5 bg-gray-50 border border-gray-100 rounded-2xl focus:ring-2 focus:ring-blue-600 focus:outline-none transition font-bold"
                            />
                        </div>

                        <div className="pt-4 flex flex-col gap-4">
                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full py-5 bg-blue-600 text-white rounded-2xl text-[11px] font-black uppercase tracking-widest hover:bg-blue-700 transition shadow-xl shadow-blue-100 flex items-center justify-center gap-3 disabled:opacity-50"
                            >
                                {loading ? (
                                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                                ) : "Pay Securely via UPI"}
                            </button>
                            <button
                                type="button"
                                onClick={() => navigate('/billing')}
                                className="w-full py-4 text-gray-400 font-bold hover:text-gray-600 transition text-[11px] uppercase tracking-widest"
                            >
                                Cancel Transaction
                            </button>
                        </div>
                    </form>

                    <div className="mt-10 flex items-center justify-center gap-8">
                        <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/e/e1/UPI-Logo-vector.svg/1200px-UPI-Logo-vector.svg.png" className="h-6 grayscale opacity-40 hover:grayscale-0 hover:opacity-100 transition" alt="UPI" />
                        <div className="h-4 w-px bg-gray-200"></div>
                        <p className="text-[9px] font-bold text-gray-400 uppercase tracking-widest leading-tight">National Payments Corporation of India</p>
                    </div>
                </div>
            </div>
        </div>
    );
}
