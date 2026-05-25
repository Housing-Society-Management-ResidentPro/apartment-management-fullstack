import React, { useState } from 'react';
import {
    Lightbulb, FileText, TrendingDown,
    Zap, Wrench, Users, Droplets,
    ChevronRight, CheckCircle2, Calendar, Target,
    Plus, AlertCircle, X, Check
} from 'lucide-react';
import { useComplaints } from '../../context/ComplaintContext';

export default function BudgetToolsPage() {
    const { sendResidentNotification } = useComplaints();
    const [activeTab, setActiveTab] = useState('recommendations');
    const [ruleCategory, setRuleCategory] = useState('Amenities');
    const [ruleDesc, setRuleDesc] = useState('');
    const [ruleDate, setRuleDate] = useState('');
    const [isProposed, setIsProposed] = useState(false);

    const summaryStats = [
        { label: "Potential Annual Savings", value: "₹147K", sub: "From all recommendations", icon: TrendingDown, color: "text-emerald-500", bg: "bg-emerald-50" },
        { label: "High Impact Items", value: "2", sub: "Requiring immediate attention", icon: Lightbulb, color: "text-red-500", bg: "bg-red-50" },
        { label: "Active Rules", value: "7", sub: "Community guidelines", icon: FileText, color: "text-purple-500", bg: "bg-purple-50" }
    ];

    const [recs, setRecs] = useState(() => {
        const saved = localStorage.getItem('budget_recommendations');
        const defaultRecs = [
            {
                id: 1,
                title: "Install Solar Panels",
                category: "Utilities",
                impact: "high impact",
                priority: "Priority #1",
                desc: "Installing solar panels on rooftops can reduce electricity bills by 40-60%. Initial investment will be recovered in 3-4 years.",
                savings: "₹45,000/year",
                cost: "₹1,50,000",
                payback: "3.3 Years",
                status: "Not Started",
                catColor: "bg-purple-100 text-purple-600",
                impColor: "bg-red-100 text-red-600"
            },
            {
                id: 2,
                title: "Preventive Maintenance Schedule",
                category: "Maintenance",
                impact: "high impact",
                priority: "Priority #2",
                desc: "Implement quarterly preventive maintenance to reduce emergency repairs by 30%. Schedule during low-usage months.",
                savings: "₹35,000/year",
                cost: "₹10,000/setup",
                payback: "4 Months",
                status: "Not Started",
                catColor: "bg-pink-100 text-pink-600",
                impColor: "bg-red-100 text-red-600"
            },
            {
                id: 3,
                title: "LED Lighting Upgrade",
                category: "Utilities",
                impact: "medium impact",
                priority: "Priority #3",
                desc: "Replace all common area lights with LED fixtures. 70% energy savings with 5-year lifespan.",
                savings: "₹18,000/year",
                cost: "₹50,000",
                payback: "2.7 Years",
                status: "Not Started",
                catColor: "bg-purple-100 text-purple-600",
                impColor: "bg-amber-100 text-amber-600"
            },
            {
                id: 4,
                title: "Time-based Usage Charges",
                category: "Amenities",
                impact: "medium impact",
                priority: "Priority #4",
                desc: "Implement peak/off-peak pricing for amenities to distribute usage and reduce operational costs.",
                savings: "₹12,000/year",
                cost: "₹5,000",
                payback: "5 Months",
                status: "Not Started",
                catColor: "bg-blue-100 text-blue-600",
                impColor: "bg-amber-100 text-amber-600"
            },
            {
                id: 5,
                title: "Water Conservation Systems",
                category: "Maintenance",
                impact: "medium impact",
                priority: "Priority #5",
                desc: "Install rainwater harvesting and drip irrigation to reduce water bills by 25%.",
                savings: "₹22,000/year",
                cost: "₹80,000",
                payback: "3.6 Years",
                status: "Not Started",
                catColor: "bg-pink-100 text-pink-600",
                impColor: "bg-amber-100 text-amber-600"
            },
            {
                id: 6,
                title: "Multi-skill Training",
                category: "Staff",
                impact: "low impact",
                priority: "Priority #6",
                desc: "Train staff members in multiple skills to reduce dependency on external contractors.",
                savings: "₹15,000/year",
                cost: "₹20,000",
                payback: "1.3 Years",
                status: "Not Started",
                catColor: "bg-purple-100 text-purple-600",
                impColor: "bg-emerald-100 text-emerald-600"
            }
        ];

        if (!saved) return defaultRecs;

        try {
            const parsed = JSON.parse(saved);
            // Ensure icons are not in parsed data (components can't be serialized)
            return parsed.map(r => {
                const { icon, ...rest } = r;
                return rest;
            });
        } catch (e) {
            return defaultRecs;
        }
    });

    const getRecIcon = (category) => {
        switch (category) {
            case 'Utilities': return Zap;
            case 'Maintenance': return Wrench;
            case 'Amenities': return Target;
            case 'Staff': return Users;
            default: return Lightbulb;
        }
    };

    const [selectedRec, setSelectedRec] = useState(null);
    const [implementSuccess, setImplementSuccess] = useState(null);

    React.useEffect(() => {
        localStorage.setItem('budget_recommendations', JSON.stringify(recs));
    }, [recs]);

    const handleImplement = (id) => {
        setRecs(prev => prev.map(r =>
            r.id === id ? { ...r, status: 'Implemented' } : r
        ));
        const rec = recs.find(r => r.id === id);
        if (rec) {
            setImplementSuccess(rec.title);
            setTimeout(() => setImplementSuccess(null), 3000);
        }
    };

    const roadmap = [
        { quarter: "Q1 2025", items: "Install Solar Panels + LED Lighting Upgrade", savings: "₹63K/year", bg: "bg-red-50 border-red-100", textColor: "text-red-700" },
        { quarter: "Q2 2025", items: "Preventive Maintenance Schedule + Water Conservation", savings: "₹57K/year", bg: "bg-amber-50 border-amber-100", textColor: "text-amber-700" },
        { quarter: "Q3 2025", items: "Time-based Usage Charges + Staff Training", savings: "₹27K/year", bg: "bg-purple-50 border-purple-100", textColor: "text-purple-700" }
    ];

    const communityRules = [
        {
            id: 1,
            category: "Amenities",
            status: "Active",
            desc: "Clubhouse booking requires 48 hours advance notice and ₹500 refundable deposit",
            date: "2024-01-01",
            catColor: "bg-purple-50 text-purple-600",
            statusColor: "bg-emerald-50 text-emerald-600"
        },
        {
            id: 2,
            category: "Parking",
            status: "Active",
            desc: "Maximum 2 vehicles per flat allowed in society parking area",
            date: "2024-01-01",
            catColor: "bg-pink-50 text-pink-600",
            statusColor: "bg-emerald-50 text-emerald-600"
        },
        {
            id: 3,
            category: "Maintenance",
            status: "Active",
            desc: "Monthly maintenance fees must be paid by 10th of each month. Late fee: ₹100/day after 15th",
            date: "2024-01-01",
            catColor: "bg-blue-50 text-blue-600",
            statusColor: "bg-emerald-50 text-emerald-600"
        },
        {
            id: 4,
            category: "Visitors",
            status: "Active",
            desc: "All visitors must register at gate and provide valid ID. Entry allowed 6 AM - 11 PM",
            date: "2024-01-01",
            catColor: "bg-purple-50 text-purple-600",
            statusColor: "bg-emerald-50 text-emerald-600"
        },
        {
            id: 5,
            category: "Amenities",
            status: "Active",
            desc: "Swimming pool timings: 6 AM - 8 PM. Children under 12 must be accompanied by adults",
            date: "2024-06-01",
            catColor: "bg-purple-50 text-purple-600",
            statusColor: "bg-emerald-50 text-emerald-600"
        },
        {
            id: 6,
            category: "Construction",
            status: "Active",
            desc: "Interior renovation work allowed only 9 AM - 6 PM on weekdays. No work on Sundays",
            date: "2024-03-01",
            catColor: "bg-pink-50 text-pink-600",
            statusColor: "bg-emerald-50 text-emerald-600"
        },
        {
            id: 7,
            category: "Pets",
            status: "Active",
            desc: "Pets must be on leash in common areas. Owner responsible for cleaning and any damages",
            date: "2024-01-01",
            catColor: "bg-blue-50 text-blue-600",
            statusColor: "bg-emerald-50 text-emerald-600"
        },
        {
            id: 8,
            category: "Amenities",
            status: "Proposed",
            desc: "Gym and sports facilities free for residents. Guest access: ₹200/day",
            date: "2025-01-01",
            catColor: "bg-purple-50 text-purple-600",
            statusColor: "bg-amber-50 text-amber-600"
        }
    ];

    return (
        <div className="space-y-10 animate-in fade-in duration-700 pb-20">
            {/* Summary Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {summaryStats.map((stat, i) => (
                    <div key={i} className="bg-white p-8 rounded-[2rem] border border-gray-100 shadow-sm space-y-4">
                        <div className="flex justify-between items-start">
                            <div>
                                <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">{stat.label}</p>
                                <h3 className="text-2xl font-black text-gray-900 leading-none">{stat.value}</h3>
                            </div>
                            <div className={`p-4 ${stat.bg} ${stat.color} rounded-2xl`}>
                                <stat.icon className="h-5 w-5" />
                            </div>
                        </div>
                        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{stat.sub}</p>
                    </div>
                ))}
            </div>

            {/* Navigation Tabs */}
            <div className="flex gap-4">
                <button
                    onClick={() => setActiveTab('recommendations')}
                    className={`flex-1 py-4 px-8 rounded-2xl border-2 font-black text-xs uppercase tracking-widest transition-all ${activeTab === 'recommendations'
                        ? 'border-red-500 text-red-500 bg-red-50/50 shadow-lg shadow-red-100'
                        : 'border-gray-100 text-gray-400 hover:border-gray-200 bg-white'
                        }`}
                >
                    Budget Recommendations
                </button>
                <button
                    onClick={() => setActiveTab('rules')}
                    className={`flex-1 py-4 px-8 rounded-2xl border-2 font-black text-xs uppercase tracking-widest transition-all ${activeTab === 'rules'
                        ? 'border-red-500 text-red-500 bg-red-50/50 shadow-lg shadow-red-100'
                        : 'border-gray-100 text-gray-400 hover:border-gray-200 bg-white'
                        }`}
                >
                    Community Rules
                </button>
            </div>

            {activeTab === 'recommendations' ? (
                <>
                    {/* Recommendations Content */}
                    <div className="bg-white rounded-[2.5rem] border border-gray-100 shadow-sm overflow-hidden">
                        <div className="p-10 border-b border-gray-50 bg-gray-50/30">
                            <div className="flex items-center gap-3 mb-2">
                                <Lightbulb className="h-5 w-5 text-red-500" />
                                <h2 className="text-sm font-black text-gray-900 uppercase tracking-widest">Budget Improvement Recommendations</h2>
                            </div>
                            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Sorted by priority and potential impact</p>

                            {implementSuccess && (
                                <div className="mt-6 p-4 bg-emerald-50 border border-emerald-100 rounded-xl flex items-center gap-3 animate-in slide-in-from-top-4 duration-500">
                                    <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                                    <p className="text-[10px] font-bold text-emerald-800 uppercase tracking-widest">
                                        Implementation started for: {implementSuccess}
                                    </p>
                                </div>
                            )}
                        </div>

                        <div className="divide-y divide-gray-100">
                            {recs.map((rec) => (
                                <div key={rec.id} className="p-10 hover:bg-gray-50/50 transition-all group">
                                    <div className="flex flex-col lg:flex-row justify-between gap-8">
                                        <div className="space-y-4 max-w-3xl">
                                            <div className="flex flex-wrap gap-2">
                                                <span className={`px-2 py-0.5 rounded text-[8px] font-black uppercase tracking-wider ${rec.catColor}`}>
                                                    {rec.category}
                                                </span>
                                                <span className={`px-2 py-0.5 rounded text-[8px] font-black uppercase tracking-wider ${rec.impColor}`}>
                                                    {rec.impact}
                                                </span>
                                                <span className="px-2 py-0.5 rounded bg-gray-100 text-gray-400 text-[8px] font-black uppercase tracking-wider">
                                                    {rec.priority}
                                                </span>
                                                <span className={`px-2 py-0.5 rounded text-[8px] font-black uppercase tracking-wider ${rec.status === 'Implemented' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'
                                                    }`}>
                                                    {rec.status}
                                                </span>
                                            </div>
                                            <div>
                                                <h3 className="text-lg font-black text-gray-800 mb-2">{rec.title}</h3>
                                                <p className="text-xs font-medium text-gray-500 leading-relaxed max-w-2xl">{rec.desc}</p>
                                            </div>
                                            <div className="flex gap-3">
                                                <button
                                                    onClick={() => handleImplement(rec.id)}
                                                    disabled={rec.status === 'Implemented'}
                                                    className={`px-6 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition shadow-lg active:scale-95 ${rec.status === 'Implemented'
                                                        ? 'bg-gray-100 text-gray-400 cursor-not-allowed shadow-none'
                                                        : 'bg-red-600 text-white hover:bg-red-700 shadow-red-200'
                                                        }`}
                                                >
                                                    {rec.status === 'Implemented' ? 'Implemented' : 'Implement'}
                                                </button>
                                                <button
                                                    onClick={() => setSelectedRec(rec)}
                                                    className="px-6 py-2.5 bg-white border border-gray-200 text-gray-500 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-gray-50 transition active:scale-95"
                                                >
                                                    View Details
                                                </button>
                                            </div>
                                        </div>
                                        <div className="lg:text-right flex flex-col justify-center">
                                            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Potential Savings</p>
                                            <p className="text-2xl font-black text-emerald-500 tracking-tighter">{rec.savings}</p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Details Modal */}
                    {selectedRec && (
                        <div className="fixed inset-0 bg-gray-900/40 backdrop-blur-md z-[100] flex items-center justify-center p-6 animate-in fade-in duration-300">
                            <div className="bg-white w-full max-w-2xl rounded-[3rem] shadow-2xl overflow-hidden animate-in zoom-in-95 border border-white/20">
                                <div className="p-10 border-b border-gray-100 flex items-center justify-between">
                                    <h2 className="text-2xl font-black text-gray-900 tracking-tight">Strategic Intel</h2>
                                    <button onClick={() => setSelectedRec(null)} className="h-10 w-10 bg-gray-50 rounded-xl flex items-center justify-center text-gray-400 hover:text-red-500 transition-all">
                                        <X className="h-5 w-5" />
                                    </button>
                                </div>
                                <div className="p-10 space-y-8">
                                    <div className="flex gap-4">
                                        <div className={`p-4 rounded-2xl ${selectedRec.catColor} bg-opacity-10`}>
                                            {(() => {
                                                const Icon = getRecIcon(selectedRec.category);
                                                return <Icon className="h-6 w-6" />;
                                            })()}
                                        </div>
                                        <div>
                                            <h3 className="text-xl font-black text-gray-900">{selectedRec.title}</h3>
                                            <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">{selectedRec.category} Operations</p>
                                        </div>
                                    </div>

                                    <div className="p-8 bg-gray-50/50 rounded-3xl space-y-4">
                                        <p className="text-sm text-gray-600 leading-relaxed font-medium">{selectedRec.desc}</p>
                                    </div>

                                    <div className="grid grid-cols-2 lg:grid-cols-3 gap-6">
                                        <div className="p-6 bg-red-50/50 border border-red-100 rounded-2xl">
                                            <p className="text-[9px] font-black text-red-400 uppercase tracking-widest mb-2">Est. Cost</p>
                                            <p className="text-lg font-black text-gray-900">{selectedRec.cost}</p>
                                        </div>
                                        <div className="p-6 bg-emerald-50/50 border border-emerald-100 rounded-2xl">
                                            <p className="text-[9px] font-black text-emerald-400 uppercase tracking-widest mb-2">Annual Savings</p>
                                            <p className="text-lg font-black text-emerald-600">{selectedRec.savings}</p>
                                        </div>
                                        <div className="p-6 bg-purple-50/50 border border-purple-100 rounded-2xl">
                                            <p className="text-[9px] font-black text-purple-400 uppercase tracking-widest mb-2">Payback</p>
                                            <p className="text-lg font-black text-purple-600">{selectedRec.payback}</p>
                                        </div>
                                    </div>

                                    <div className="flex items-center justify-between p-6 border border-gray-100 rounded-2xl">
                                        <div className="space-y-1">
                                            <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest">Execution Status</p>
                                            <p className="text-xs font-black text-gray-800 uppercase tracking-widest">{selectedRec.status}</p>
                                        </div>
                                        <div className="flex gap-2">
                                            <span className={`px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest ${selectedRec.impColor}`}>
                                                {selectedRec.impact}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                                <div className="p-10 bg-gray-50/50 border-t border-gray-100 flex gap-4">
                                    <button
                                        onClick={() => setSelectedRec(null)}
                                        className="flex-1 py-4 text-[10px] font-black uppercase tracking-widest text-gray-400 hover:text-gray-600"
                                    >
                                        Dismiss
                                    </button>
                                    <button
                                        disabled={selectedRec.status === 'Implemented'}
                                        onClick={() => {
                                            handleImplement(selectedRec.id);
                                            setSelectedRec(null);
                                        }}
                                        className={`flex-[2] py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest shadow-xl transition-all ${selectedRec.status === 'Implemented'
                                            ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                                            : 'bg-red-600 text-white hover:bg-red-700 shadow-red-200'
                                            }`}
                                    >
                                        {selectedRec.status === 'Implemented' ? 'Execution Complete' : 'Authorize Implementation'}
                                    </button>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Implementation Roadmap */}
                    <div className="bg-white rounded-[2.5rem] border border-gray-100 shadow-sm p-10 space-y-8">
                        <h2 className="text-sm font-black text-gray-900 uppercase tracking-widest">Suggested Implementation Roadmap</h2>
                        <div className="space-y-4">
                            {roadmap.map((step, i) => (
                                <div key={i} className={`flex flex-col md:flex-row items-center gap-6 p-2 rounded-[2rem] transition-all hover:scale-[1.01]`}>
                                    <div className="w-full md:w-32 shrink-0 text-center md:text-left">
                                        <p className="text-xs font-black text-gray-400 uppercase tracking-widest">{step.quarter}</p>
                                    </div>
                                    <div className={`flex-1 w-full p-8 rounded-[1.5rem] border-2 shadow-sm ${step.bg}`}>
                                        <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
                                            <div className="space-y-1 text-center sm:text-left">
                                                <h4 className={`text-sm font-black uppercase tracking-wider ${step.textColor}`}>{step.items}</h4>
                                                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Expected savings: {step.savings}</p>
                                            </div>
                                            <div className={`${step.textColor} opacity-20 hidden sm:block`}>
                                                <ChevronRight className="h-8 w-8" strokeWidth={3} />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </>
            ) : (
                <>
                    <div className="bg-white rounded-[2.5rem] border border-gray-100 shadow-sm p-10 space-y-8">
                        <h2 className="text-sm font-black text-gray-900 uppercase tracking-widest">Propose New Rule</h2>
                        {isProposed ? (
                            <div className="py-20 text-center animate-in zoom-in duration-500">
                                <div className="h-20 w-20 bg-emerald-50 rounded-full flex items-center justify-center mx-auto mb-6">
                                    <CheckCircle2 className="h-10 w-10 text-emerald-500" />
                                </div>
                                <h3 className="text-xl font-black text-gray-900 mb-2">Rule Proposed & Transmitted!</h3>
                                <p className="text-xs font-bold text-gray-400 uppercase tracking-widest max-w-xs mx-auto">All residents have been notified of this new community guideline.</p>
                                <button
                                    onClick={() => setIsProposed(false)}
                                    className="mt-8 text-red-600 text-[10px] font-black uppercase tracking-[0.2em] hover:underline"
                                >
                                    Propose Another guideline
                                </button>
                            </div>
                        ) : (
                            <form className="space-y-6" onSubmit={(e) => {
                                e.preventDefault();
                                sendResidentNotification({
                                    category: ruleCategory,
                                    title: "New Community Rule Proposed",
                                    description: ruleDesc
                                });
                                setIsProposed(true);
                                setRuleDesc('');
                                setRuleDate('');
                            }}>
                                <div className="grid grid-cols-1 gap-6">
                                    <div className="space-y-3">
                                        <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Category</label>
                                        <div className="relative">
                                            <select
                                                value={ruleCategory}
                                                onChange={(e) => setRuleCategory(e.target.value)}
                                                className="w-full p-4 bg-white border-2 border-red-500 rounded-2xl text-sm font-bold text-gray-700 focus:outline-none appearance-none"
                                            >
                                                <option>Amenities</option>
                                                <option>Parking</option>
                                                <option>Maintenance</option>
                                                <option>Visitors</option>
                                                <option>Pets</option>
                                            </select>
                                            <ChevronRight className="absolute right-6 top-1/2 -translate-y-1/2 h-4 w-4 text-red-500 rotate-90" />
                                        </div>
                                    </div>
                                    <div className="space-y-3">
                                        <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Rule Description</label>
                                        <textarea
                                            value={ruleDesc}
                                            onChange={(e) => setRuleDesc(e.target.value)}
                                            placeholder="Enter the complete rule description"
                                            className="w-full h-32 p-6 bg-white border-2 border-gray-100 rounded-[2rem] text-sm font-bold text-gray-700 focus:outline-none focus:border-red-100 placeholder:text-gray-300 transition"
                                            required
                                        ></textarea>
                                    </div>
                                    <div className="space-y-3">
                                        <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Effective Date</label>
                                        <input
                                            type="date"
                                            value={ruleDate}
                                            onChange={(e) => setRuleDate(e.target.value)}
                                            className="w-full p-4 bg-white border border-gray-200 rounded-2xl text-sm font-bold text-gray-700 focus:outline-none"
                                            required
                                        />
                                    </div>
                                </div>
                                <button type="submit" className="w-full py-5 bg-red-600 text-white rounded-[2rem] text-xs font-black uppercase tracking-widest flex items-center justify-center gap-3 hover:bg-red-700 transition shadow-xl shadow-red-100 active:scale-[0.98]">
                                    <FileText className="h-4 w-4" />
                                    Propose Rule
                                </button>
                            </form>
                        )}
                    </div>

                    {/* Community Rules & Guidelines List */}
                    <div className="bg-white rounded-[2.5rem] border border-gray-100 shadow-sm overflow-hidden">
                        <div className="p-10 border-b border-gray-50 bg-gray-50/30">
                            <h2 className="text-sm font-black text-gray-900 uppercase tracking-widest">Community Rules & Guidelines</h2>
                        </div>
                        <div className="divide-y divide-gray-50">
                            {communityRules.map((rule) => (
                                <div key={rule.id} className="p-10 hover:bg-gray-50/30 transition group">
                                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                                        <div className="space-y-4 flex-1">
                                            <div className="flex gap-2">
                                                <span className={`px-2 py-1 rounded text-[8px] font-black uppercase tracking-wider ${rule.catColor}`}>
                                                    {rule.category}
                                                </span>
                                                <span className={`px-2 py-1 rounded text-[8px] font-black uppercase tracking-wider flex items-center gap-1 ${rule.statusColor}`}>
                                                    {rule.status === 'Active' ? <CheckCircle2 className="h-2 w-2" /> : <AlertCircle className="h-2 w-2" />}
                                                    {rule.status}
                                                </span>
                                            </div>
                                            <p className="text-sm font-bold text-gray-700 leading-relaxed max-w-3xl">
                                                {rule.desc}
                                            </p>
                                            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">
                                                Effective from: {rule.date}
                                            </p>
                                        </div>
                                        {rule.status === 'Proposed' && (
                                            <div className="flex gap-2 shrink-0">
                                                <button className="p-2.5 bg-emerald-500 text-white rounded-xl hover:bg-emerald-600 transition shadow-lg shadow-emerald-100 active:scale-90">
                                                    <Check className="h-4 w-4" />
                                                </button>
                                                <button className="p-2.5 bg-red-500 text-white rounded-xl hover:bg-red-600 transition shadow-lg shadow-red-100 active:scale-90">
                                                    <X className="h-4 w-4" />
                                                </button>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </>
            )}
        </div>
    );
}
