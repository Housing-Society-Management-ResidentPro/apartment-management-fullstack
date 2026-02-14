import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
    Calendar, Clock, CheckCircle2,
    CreditCard, Smartphone, Banknote,
    Trophy, Medal, DollarSign,
    Zap, Droplets, Building2,
    ArrowRight, Info, Heart
} from 'lucide-react';
import { useBilling } from '../../context/BillingContext';

export default function BillingPage() {
    const navigate = useNavigate();
    const { bills } = useBilling();

    const communityGoals = [
        { title: "Solar Panel Installation", category: "Infrastructure", desc: "Community-wide solar energy initiative", raised: "₹375,000", goal: "₹500,000", progress: 75 },
        { title: "Children's Playground Upgrade", category: "Recreation", desc: "New equipment and safety flooring", raised: "₹185,000", goal: "₹200,000", progress: 93 },
        { title: "Emergency Medical Fund", category: "Healthcare", desc: "Community healthcare support fund", raised: "₹67,000", goal: "₹100,000", progress: 67 }
    ];

    const badges = [
        { title: "Early Bird", desc: "Paid on time for 12 months", status: "Earned", icon: Medal, color: "bg-amber-50", text: "text-amber-600", border: "border-amber-100" },
        { title: "Good Samaritan", desc: "Contributed to 3+ community goals", status: "Earned", icon: Heart, color: "bg-blue-50", text: "text-blue-600", border: "border-blue-100" },
        { title: "Champion", desc: "Streak of 24+ months", status: "Locked", icon: Trophy, color: "bg-gray-50", text: "text-gray-400", border: "border-gray-100" },
        { title: "Community Hero", desc: "Helped 5+ residents", status: "Earned", icon: Trophy, color: "bg-red-50", text: "text-red-600", border: "border-red-100" }
    ];

    const handlePayment = (paymentMethod, bill) => {
        const routes = {
            card: '/billing/card-payment',
            gpay: '/billing/gpay-payment',
            upi: '/billing/upi-payment'
        };

        navigate(routes[paymentMethod], {
            state: {
                billId: bill.id,
                amount: bill.amount,
                billName: bill.name + ' ' + bill.type
            }
        });
    };

    return (
        <div className="space-y-12 animate-in fade-in duration-700 pb-12">
            {/* Top Dashboard Banner */}
            <div className="rounded-[2.5rem] bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 p-12 text-white relative overflow-hidden shadow-2xl">
                <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-10">
                    <div>
                        <div className="flex items-center gap-3 mb-4">
                            <div className="h-1 w-8 bg-white/40 rounded-full"></div>
                            <span className="text-[10px] font-black uppercase tracking-[0.3em] opacity-80">ResidentPro Finance</span>
                        </div>
                        <h1 className="text-5xl font-black tracking-tight leading-none mb-4">Bills & Payments</h1>
                        <p className="text-indigo-100 text-sm font-medium opacity-90 max-w-md">Manage your society dues, utility bills, and track your contribution to community goals.</p>
                    </div>
                    <div className="flex gap-4">
                        <div className="bg-white/10 backdrop-blur-xl px-8 py-6 rounded-3xl border border-white/20 shadow-xl">
                            <p className="text-[10px] font-black uppercase tracking-[0.2em] opacity-60 mb-1">Total Outstanding</p>
                            <p className="text-3xl font-black">₹{bills.filter(b => b.status === 'pending').reduce((acc, b) => acc + b.amount, 0).toLocaleString()}</p>
                        </div>
                    </div>
                </div>
                {/* Abstract background elements */}
                <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
                <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-indigo-400/20 rounded-full blur-3xl -translate-x-1/2 translate-y-1/2"></div>
            </div>

            {/* Quick Stats Row */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="bg-white p-8 rounded-[2rem] border border-gray-100 shadow-sm flex items-center justify-between group hover:shadow-xl hover:-translate-y-1 transition duration-500">
                    <div>
                        <p className="text-[11px] font-black text-gray-400 uppercase tracking-widest mb-2">Payment Streak</p>
                        <p className="text-2xl font-black text-gray-900 tracking-tight">12 Months</p>
                        <div className="flex items-center gap-2 mt-3">
                            <span className="flex h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></span>
                            <p className="text-[10px] font-bold text-emerald-600 uppercase tracking-widest">Perfect Score</p>
                        </div>
                    </div>
                    <div className="p-5 bg-purple-50 text-purple-600 rounded-[1.5rem] group-hover:scale-110 transition duration-500">
                        <Medal className="h-7 w-7" />
                    </div>
                </div>
                <div className="bg-white p-8 rounded-[2rem] border border-gray-100 shadow-sm flex items-center justify-between group hover:shadow-xl hover:-translate-y-1 transition duration-500">
                    <div>
                        <p className="text-[11px] font-black text-gray-400 uppercase tracking-widest mb-2">Saved This Year</p>
                        <p className="text-2xl font-black text-gray-900 tracking-tight">₹1,240</p>
                        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-3">Early payment rewards</p>
                    </div>
                    <div className="p-5 bg-emerald-50 text-emerald-600 rounded-[1.5rem] group-hover:scale-110 transition duration-500">
                        <Banknote className="h-7 w-7" />
                    </div>
                </div>
                <div className="bg-white p-8 rounded-[2rem] border border-gray-100 shadow-sm flex items-center justify-between group hover:shadow-xl hover:-translate-y-1 transition duration-500">
                    <div>
                        <p className="text-[11px] font-black text-gray-400 uppercase tracking-widest mb-2">Loyalty Level</p>
                        <p className="text-2xl font-black text-gray-900 tracking-tight">Gold Resident</p>
                        <p className="text-[10px] font-bold text-amber-500 uppercase tracking-widest mt-3">400 points to Platinum</p>
                    </div>
                    <div className="p-5 bg-amber-50 text-amber-500 rounded-[1.5rem] group-hover:scale-110 transition duration-500">
                        <Trophy className="h-7 w-7" />
                    </div>
                </div>
            </div>

            {/* All Bills Section */}
            <div className="bg-white rounded-[2.5rem] border border-gray-100 shadow-sm overflow-hidden">
                <div className="p-10 border-b border-gray-50 flex items-center justify-between bg-gray-50/30">
                    <div>
                        <h2 className="text-sm font-black text-gray-900 uppercase tracking-widest">Active Bills</h2>
                        <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mt-2">Maintenance, Water & Electricity Dues</p>
                    </div>
                    <div className="flex items-center gap-2">
                        <span className="h-2 w-2 bg-amber-500 rounded-full"></span>
                        <span className="text-[10px] font-black text-gray-500 uppercase tracking-widest">{bills.filter(b => b.status === "pending").length} Pending</span>
                    </div>
                </div>
                <div className="divide-y divide-gray-50">
                    {bills.map((bill) => (
                        <div key={bill.id} className="p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8 hover:bg-gray-50/50 transition duration-500">
                            <div className="flex items-start gap-6">
                                <div className={`p-4 rounded-2xl ${bill.category === 'maintenance' ? 'bg-indigo-50 text-indigo-600' :
                                        bill.category === 'water' ? 'bg-blue-50 text-blue-600' :
                                            'bg-amber-50 text-amber-600'
                                    } shadow-sm`}>
                                    {bill.category === 'maintenance' ? <Building2 className="h-6 w-6" /> :
                                        bill.category === 'water' ? <Droplets className="h-6 w-6" /> :
                                            <Zap className="h-6 w-6" />}
                                </div>
                                <div className="space-y-1">
                                    <div className="flex items-center gap-3">
                                        <h4 className="text-base font-bold text-gray-900 tracking-tight">{bill.name}</h4>
                                        <span className={`px-2.5 py-1 text-[9px] font-black uppercase tracking-wider rounded-lg ${bill.category === 'maintenance' ? 'bg-indigo-50 text-indigo-600' :
                                                bill.category === 'water' ? 'bg-blue-50 text-blue-600' :
                                                    'bg-amber-50 text-amber-600'
                                            }`}>{bill.type}</span>
                                    </div>
                                    <div className="flex items-center gap-4">
                                        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest flex items-center gap-1.5">
                                            <Calendar className="h-3 w-3" />
                                            {bill.status === 'paid' ? `Paid on ${bill.paidDate}` : `Due: ${bill.date}`}
                                        </p>
                                        {bill.status === 'pending' && (
                                            <p className="text-[10px] font-black text-red-500 uppercase tracking-widest flex items-center gap-1.5">
                                                <Clock className="h-3 w-3" />
                                                Action Required
                                            </p>
                                        )}
                                    </div>
                                </div>
                            </div>

                            <div className="flex flex-col md:flex-row items-center gap-12">
                                <div className="text-right">
                                    <p className="text-2xl font-black text-gray-900 tracking-tighter">₹{bill.amount.toLocaleString()}</p>
                                    <div className="flex justify-end mt-1">
                                        <span className={`text-[9px] font-black uppercase tracking-widest px-3 py-1.5 rounded-full shadow-sm flex items-center gap-1.5 ${bill.status === 'paid' ? 'bg-emerald-50 text-emerald-600 border border-emerald-100' : 'bg-amber-50 text-amber-600 border border-amber-100'
                                            }`}>
                                            {bill.status === 'paid' && <CheckCircle2 className="h-3 w-3" />}
                                            {bill.status}
                                        </span>
                                    </div>
                                </div>

                                {bill.status === 'pending' ? (
                                    <div className="flex flex-wrap justify-center gap-3">
                                        <button
                                            onClick={() => handlePayment('card', bill)}
                                            className="h-11 px-6 bg-white border-2 border-indigo-600 text-indigo-600 rounded-xl text-[10px] font-black uppercase tracking-widest flex items-center gap-2 hover:bg-indigo-600 hover:text-white transition duration-300 shadow-sm"
                                        >
                                            <CreditCard className="h-4 w-4" /> Card
                                        </button>
                                        <button
                                            onClick={() => handlePayment('gpay', bill)}
                                            className="h-11 px-6 bg-white border-2 border-emerald-600 text-emerald-600 rounded-xl text-[10px] font-black uppercase tracking-widest flex items-center gap-2 hover:bg-emerald-600 hover:text-white transition duration-300 shadow-sm"
                                        >
                                            <Smartphone className="h-4 w-4" /> GPay
                                        </button>
                                        <button
                                            onClick={() => handlePayment('upi', bill)}
                                            className="h-11 px-6 bg-white border-2 border-blue-600 text-blue-600 rounded-xl text-[10px] font-black uppercase tracking-widest flex items-center gap-2 hover:bg-blue-600 hover:text-white transition duration-300 shadow-sm"
                                        >
                                            <Smartphone className="h-4 w-4" /> UPI
                                        </button>
                                    </div>
                                ) : (
                                    <div className="h-11 px-6 bg-gray-50 text-gray-400 rounded-xl text-[10px] font-black uppercase tracking-widest flex items-center gap-2 border border-gray-100">
                                        <CheckCircle2 className="h-4 w-4" /> Cleared
                                    </div>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Reward Badges */}
            <div className="bg-white rounded-[2.5rem] border border-gray-100 shadow-sm p-10">
                <div className="flex items-center justify-between mb-10">
                    <div className="flex items-center gap-3">
                        <div className="h-10 w-10 bg-amber-50 text-amber-500 rounded-xl flex items-center justify-center">
                            <Medal className="h-6 w-6" />
                        </div>
                        <h2 className="text-sm font-black text-gray-900 uppercase tracking-widest">Achievement Badges</h2>
                    </div>
                    <button className="text-[10px] font-black text-indigo-600 uppercase tracking-widest hover:underline">View All</button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {badges.map((badge, i) => (
                        <div key={i} className={`${badge.color} ${badge.border} border shadow-sm p-8 rounded-[2rem] flex flex-col gap-6 relative group overflow-hidden hover:shadow-md transition`}>
                            <div className="flex items-center gap-4 relative z-10">
                                <div className={`p-4 bg-white/60 backdrop-blur-sm rounded-2xl shadow-sm ${badge.text}`}>
                                    <badge.icon className="h-6 w-6" />
                                </div>
                            </div>
                            <div className="space-y-1 relative z-10">
                                <h3 className="text-sm font-bold text-gray-900 tracking-tight">{badge.title}</h3>
                                <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest leading-relaxed">{badge.desc}</p>
                            </div>
                            <div className="flex mt-auto relative z-10">
                                <span className={`px-4 py-1.5 bg-white/90 backdrop-blur-sm rounded-lg text-[9px] font-black uppercase tracking-[0.2em] shadow-sm ${badge.text}`}>
                                    {badge.status}
                                </span>
                            </div>
                            <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-white/20 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-700"></div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Bottom Habit Banner */}
            <div className="bg-indigo-900 rounded-[3rem] p-12 text-white flex flex-wrap justify-between gap-10 shadow-2xl relative overflow-hidden">
                <div className="relative z-10">
                    <div className="flex items-center gap-4 mb-6">
                        <TrendingUp className="h-10 w-10 text-indigo-400" />
                        <div className="space-y-1">
                            <p className="text-[10px] font-black uppercase tracking-[0.3em] text-indigo-400">Financial Performance</p>
                            <p className="text-2xl font-black">Proactive Resident</p>
                        </div>
                    </div>
                    <p className="text-indigo-200 text-sm max-w-sm font-medium">You are in the top 10% of residents for on-time payments. Keep it up!</p>
                </div>

                <div className="grid grid-cols-2 gap-x-16 gap-y-8 relative z-10">
                    <div>
                        <p className="text-[10px] font-black uppercase tracking-[0.2em] text-indigo-400 mb-2">Avg Payment Time</p>
                        <p className="text-lg font-black tracking-tight">5 days before due</p>
                    </div>
                    <div>
                        <p className="text-[10px] font-black uppercase tracking-[0.2em] text-indigo-400 mb-2">On-time Payments</p>
                        <p className="text-lg font-black tracking-tight">100% (24/24)</p>
                    </div>
                    <div>
                        <p className="text-[10px] font-black uppercase tracking-[0.2em] text-indigo-400 mb-2">Late Fees Saved</p>
                        <p className="text-lg font-black tracking-tight">₹4,200 Total</p>
                    </div>
                    <div>
                        <p className="text-[10px] font-black uppercase tracking-[0.2em] text-indigo-400 mb-2">Community Rank</p>
                        <p className="text-lg font-black tracking-tight">#14 / 450</p>
                    </div>
                </div>

                {/* Decorative background flare */}
                <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-br from-indigo-500/10 to-transparent pointer-events-none"></div>
            </div>
        </div>
    );
}

function TrendingUp(props) {
    return (
        <svg
            {...props}
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
            <polyline points="16 7 22 7 22 13" />
        </svg>
    )
}
