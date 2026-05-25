import React, { useState, useEffect } from 'react';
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
    
    // --- Rule States ---
    const [ruleCategory, setRuleCategory] = useState('Amenities');
    const [ruleDesc, setRuleDesc] = useState('');
    const [ruleDate, setRuleDate] = useState('');
    const [isProposed, setIsProposed] = useState(false);

    // PERSISTENT COMMUNITY RULES
    const [communityRules, setCommunityRules] = useState(() => {
        const saved = localStorage.getItem('community_rules');
        return saved ? JSON.parse(saved) : [
            { id: 1, category: "Amenities", status: "Active", desc: "Clubhouse booking requires 48 hours notice", date: "2024-01-01", catColor: "bg-purple-50 text-purple-600", statusColor: "bg-emerald-50 text-emerald-600" },
            { id: 2, category: "Parking", status: "Active", desc: "Maximum 2 vehicles per flat allowed", date: "2024-01-01", catColor: "bg-pink-50 text-pink-600", statusColor: "bg-emerald-50 text-emerald-600" },
            { id: 3, category: "Maintenance", status: "Active", desc: "Late fee for maintenance: ₹100/day after 15th", date: "2024-01-01", catColor: "bg-blue-50 text-blue-600", statusColor: "bg-emerald-50 text-emerald-600" }
        ];
    });

    useEffect(() => {
        localStorage.setItem('community_rules', JSON.stringify(communityRules));
    }, [communityRules]);

    // PERSISTENT RECOMMENDATIONS
    const [recs, setRecs] = useState(() => {
        const saved = localStorage.getItem('budget_recommendations');
        return saved ? JSON.parse(saved) : [
            { id: 1, title: "Install Solar Panels", category: "Utilities", impact: "high impact", priority: "Priority #1", desc: "Installing solar panels on rooftops can reduce electricity bills by 40-60%.", savings: "₹45,000/year", cost: "₹1,50,000", payback: "3.3 Years", status: "Not Started", catColor: "bg-purple-100 text-purple-600", impColor: "bg-red-100 text-red-600" },
            { id: 2, title: "Preventive Maintenance Schedule", category: "Maintenance", impact: "high impact", priority: "Priority #2", desc: "Implement quarterly preventive maintenance to reduce emergency repairs.", savings: "₹35,000/year", cost: "₹10,000/setup", payback: "4 Months", status: "Not Started", catColor: "bg-pink-100 text-pink-600", impColor: "bg-red-100 text-red-600" },
            { id: 3, title: "LED Lighting Upgrade", category: "Utilities", impact: "medium impact", priority: "Priority #3", desc: "Replace all common area lights with LED fixtures. 70% energy savings.", savings: "₹18,000/year", cost: "₹50,000", payback: "2.7 Years", status: "Not Started", catColor: "bg-purple-100 text-purple-600", impColor: "bg-amber-100 text-amber-600" }
        ];
    });

    useEffect(() => {
        localStorage.setItem('budget_recommendations', JSON.stringify(recs));
    }, [recs]);

    const [selectedRec, setSelectedRec] = useState(null);
    const [implementSuccess, setImplementSuccess] = useState(null);

    const roadmap = [
        { quarter: "Q1 2026", items: "Install Solar Panels + LED Lighting", savings: "₹63K/year", bg: "bg-red-50 border-red-100", textColor: "text-red-700" },
        { quarter: "Q2 2026", items: "Preventive Maintenance Schedule", savings: "₹35K/year", bg: "bg-amber-50 border-amber-100", textColor: "text-amber-700" }
    ];

    const summaryStats = [
        { label: "Annual Savings", value: "₹147K", icon: TrendingDown, color: "text-emerald-500", bg: "bg-emerald-50" },
        { label: "Impact Items", value: recs.filter(r => r.status === "Not Started").length, icon: Lightbulb, color: "text-red-500", bg: "bg-red-50" },
        { label: "Active Rules", value: communityRules.length, icon: FileText, color: "text-purple-500", bg: "bg-purple-50" }
    ];

    // --- Actions ---
    const handleProposeRule = (e) => {
        e.preventDefault();
        const newRule = {
            id: Date.now(),
            category: ruleCategory,
            status: "Proposed",
            desc: ruleDesc,
            date: ruleDate,
            catColor: "bg-purple-50 text-purple-600",
            statusColor: "bg-amber-50 text-amber-600"
        };
        setCommunityRules(prev => [newRule, ...prev]);
        setIsProposed(true);
        setRuleDesc('');
        sendResidentNotification({ category: ruleCategory, title: "New Rule Proposed", description: ruleDesc });
    };

    const handleImplement = (id) => {
        setRecs(prev => prev.map(r => r.id === id ? { ...r, status: 'Implemented' } : r));
        const rec = recs.find(r => r.id === id);
        if (rec) {
            setImplementSuccess(rec.title);
            setTimeout(() => setImplementSuccess(null), 3000);
        }
    };

    return (
        <div className="space-y-10 animate-in fade-in duration-700 pb-20">
            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {summaryStats.map((stat, i) => (
                    <div key={i} className="bg-white p-8 rounded-[2rem] border border-gray-100 shadow-sm space-y-4">
                        <div className="flex justify-between items-start">
                            <div>
                                <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">{stat.label}</p>
                                <h3 className="text-2xl font-black text-gray-900 leading-none mt-2">{stat.value}</h3>
                            </div>
                            <div className={`p-4 ${stat.bg} ${stat.color} rounded-2xl`}><stat.icon className="h-5 w-5" /></div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Tabs */}
            <div className="flex gap-4">
                <button onClick={() => setActiveTab('recommendations')} className={`flex-1 py-4 px-8 rounded-2xl border-2 font-black text-xs uppercase tracking-widest transition-all ${activeTab === 'recommendations' ? 'border-red-500 text-red-500 bg-red-50/50 shadow-lg shadow-red-100' : 'border-gray-100 text-gray-400 bg-white'}`}>Budget Recommendations</button>
                <button onClick={() => setActiveTab('rules')} className={`flex-1 py-4 px-8 rounded-2xl border-2 font-black text-xs uppercase tracking-widest transition-all ${activeTab === 'rules' ? 'border-red-500 text-red-500 bg-red-50/50 shadow-lg shadow-red-100' : 'border-gray-100 text-gray-400 bg-white'}`}>Community Rules</button>
            </div>

            {activeTab === 'recommendations' ? (
                <>
                    <div className="bg-white rounded-[2.5rem] border border-gray-100 shadow-sm overflow-hidden">
                        <div className="p-10 border-b border-gray-50 bg-gray-50/30">
                            <h2 className="text-sm font-black text-gray-900 uppercase tracking-widest">Active Recommendations</h2>
                            {implementSuccess && (
                                <div className="mt-4 p-4 bg-emerald-50 text-emerald-600 rounded-xl text-[10px] font-black uppercase tracking-widest animate-pulse">Implemented: {implementSuccess}</div>
                            )}
                        </div>
                        <div className="divide-y divide-gray-100">
                            {recs.map((rec) => (
                                <div key={rec.id} className="p-10 hover:bg-gray-50/50 transition">
                                    <div className="flex flex-col lg:flex-row justify-between gap-8">
                                        <div className="space-y-4 max-w-3xl">
                                            <div className="flex flex-wrap gap-2">
                                                <span className={`px-2 py-0.5 rounded text-[8px] font-black uppercase ${rec.catColor}`}>{rec.category}</span>
                                                <span className={`px-2 py-0.5 rounded text-[8px] font-black uppercase ${rec.impColor}`}>{rec.impact}</span>
                                                <span className={`px-2 py-0.5 rounded text-[8px] font-black uppercase ${rec.status === 'Implemented' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'}`}>{rec.status}</span>
                                            </div>
                                            <h3 className="text-lg font-black text-gray-800">{rec.title}</h3>
                                            <p className="text-xs font-medium text-gray-500">{rec.desc}</p>
                                            <div className="flex gap-3">
                                                <button onClick={() => handleImplement(rec.id)} disabled={rec.status === 'Implemented'} className={`px-6 py-2.5 rounded-xl text-[10px] font-black uppercase ${rec.status === 'Implemented' ? 'bg-gray-100 text-gray-400' : 'bg-red-600 text-white hover:bg-red-700'}`}>Implement</button>
                                                <button onClick={() => setSelectedRec(rec)} className="px-6 py-2.5 bg-white border border-gray-200 text-gray-500 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-gray-50 transition">View Details</button>
                                            </div>
                                        </div>
                                        <div className="lg:text-right flex flex-col justify-center">
                                            <p className="text-[10px] font-black text-gray-400 uppercase mb-1">Savings</p>
                                            <p className="text-2xl font-black text-emerald-500">{rec.savings}</p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* ROADMAP RESTORED */}
                    <div className="bg-white rounded-[2.5rem] border border-gray-100 p-10 space-y-8">
                        <h2 className="text-sm font-black text-gray-900 uppercase tracking-widest">Savings Roadmap</h2>
                        <div className="space-y-4">
                            {roadmap.map((step, i) => (
                                <div key={i} className={`p-8 rounded-[1.5rem] border-2 ${step.bg}`}>
                                    <div className="flex justify-between items-center">
                                        <div className="space-y-1">
                                            <p className="text-[10px] font-black text-gray-400 uppercase">{step.quarter}</p>
                                            <h4 className={`text-sm font-black uppercase ${step.textColor}`}>{step.items}</h4>
                                        </div>
                                        <p className={`text-sm font-black ${step.textColor}`}>{step.savings}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </>
            ) : (
                <div className="space-y-10">
                    <div className="bg-white rounded-[2.5rem] border border-gray-100 p-10">
                        <h2 className="text-sm font-black text-gray-900 uppercase tracking-widest mb-8">Propose New Rule</h2>
                        {isProposed ? (
                            <div className="text-center py-10">
                                <CheckCircle2 className="h-12 w-12 text-emerald-500 mx-auto mb-4" />
                                <h3 className="text-xl font-black text-gray-900 mb-2">Rule Proposed Successfully</h3>
                                <button onClick={() => setIsProposed(false)} className="mt-8 text-red-600 text-[10px] font-black uppercase tracking-[0.2em] hover:underline">Propose Another guideline</button>
                            </div>
                        ) : (
                            <form className="space-y-6" onSubmit={handleProposeRule}>
                                <div className="space-y-4">
                                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Category</label>
                                    <select value={ruleCategory} onChange={(e) => setRuleCategory(e.target.value)} className="w-full p-4 border-2 border-red-500 rounded-2xl font-bold uppercase text-[10px] tracking-widest">
                                        <option>Amenities</option><option>Parking</option><option>Maintenance</option><option>Visitors</option><option>Pets</option>
                                    </select>
                                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Description</label>
                                    <textarea value={ruleDesc} onChange={(e) => setRuleDesc(e.target.value)} required className="w-full h-32 p-6 border-2 border-gray-100 rounded-[2rem] font-bold text-sm" placeholder="Ex: No loud music after 11 PM..."></textarea>
                                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Effective Date</label>
                                    <input type="date" value={ruleDate} onChange={(e) => setRuleDate(e.target.value)} required className="w-full p-4 border border-gray-200 rounded-2xl font-bold" />
                                </div>
                                <button type="submit" className="w-full py-5 bg-red-600 text-white rounded-[2rem] font-black uppercase text-xs tracking-[0.2em] hover:bg-red-700 shadow-xl shadow-red-100 transition active:scale-95">Propose Rule</button>
                            </form>
                        )}
                    </div>

                    {/* LIVE RULES LIST */}
                    <div className="bg-white rounded-[2.5rem] border border-gray-100 overflow-hidden">
                        <div className="p-10 border-b border-gray-50 bg-gray-50/10"><h2 className="text-sm font-black text-gray-900 uppercase tracking-widest">Current Rules</h2></div>
                        <div className="divide-y divide-gray-50">
                            {communityRules.map((rule) => (
                                <div key={rule.id} className="p-10 hover:bg-gray-50/30 transition">
                                    <div className="flex gap-2 mb-3">
                                        <span className={`px-2 py-0.5 rounded text-[8px] font-black uppercase ${rule.catColor}`}>{rule.category}</span>
                                        <span className={`px-2 py-0.5 rounded text-[8px] font-black uppercase ${rule.statusColor}`}>{rule.status}</span>
                                    </div>
                                    <p className="text-sm font-bold text-gray-700 leading-relaxed">{rule.desc}</p>
                                    <p className="text-[10px] font-black text-gray-400 uppercase mt-4">Effective from: {rule.date}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            )}

            {/* MODAL RESTORED */}
            {selectedRec && (
                <div className="fixed inset-0 bg-gray-900/40 backdrop-blur-md z-[100] flex items-center justify-center p-6 animate-in fade-in duration-300">
                    <div className="bg-white w-full max-w-2xl rounded-[3rem] shadow-2xl overflow-hidden p-10 border border-white/20">
                        <div className="flex items-center justify-between mb-8">
                            <h2 className="text-2xl font-black text-gray-900 tracking-tight">Recommendation Details</h2>
                            <button onClick={() => setSelectedRec(null)} className="h-10 w-10 bg-gray-50 rounded-xl flex items-center justify-center text-gray-400 hover:text-red-500 transition-all"><X className="h-5 w-5" /></button>
                        </div>
                        <div className="space-y-6">
                            <div className="p-8 bg-gray-50 rounded-3xl"><p className="text-sm text-gray-600 leading-relaxed font-medium">{selectedRec.desc}</p></div>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                <div className="p-6 bg-red-50 rounded-2xl text-center"><p className="text-[9px] font-black text-red-400 uppercase mb-2">Cost</p><p className="text-lg font-black text-gray-900">{selectedRec.cost}</p></div>
                                <div className="p-6 bg-emerald-50 rounded-2xl text-center"><p className="text-[9px] font-black text-emerald-400 uppercase mb-2">Savings</p><p className="text-lg font-black text-emerald-600">{selectedRec.savings}</p></div>
                                <div className="p-6 bg-purple-50 rounded-2xl text-center"><p className="text-[9px] font-black text-purple-400 uppercase mb-2">Payback</p><p className="text-lg font-black text-purple-600">{selectedRec.payback}</p></div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}