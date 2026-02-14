import { useState } from 'react';
import { QrCode, Share2, Clock, Shield, Plus, ArrowRight, User, Package, Settings, CheckCircle } from 'lucide-react';

export default function GatePassPage() {
    const [passType, setPassType] = useState('guest');

    const activePasses = [
        { id: 1, name: 'Zomato', code: '9823', type: 'Delivery', expires: '30 mins', icon: Package, color: 'text-orange-600 bg-orange-50' },
        { id: 2, name: 'Mom & Dad', code: '4451', type: 'Guest', expires: '6 hours', icon: User, color: 'text-blue-600 bg-blue-50' },
    ];

    return (
        <div className="min-h-screen bg-gray-50/30 p-8 lg:p-12 font-sans">
            <div className="max-w-5xl mx-auto space-y-10 animate-in fade-in slide-in-from-bottom-6 duration-700">
                <div className="flex justify-between items-center">
                    <div>
                        <h1 className="text-3xl font-black text-gray-900 tracking-tight">Gate Pass</h1>
                        <p className="text-gray-500 font-medium">Manage visitor entries and security clearances</p>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
                    {/* Create Pass Section */}
                    <div className="lg:col-span-7 space-y-8">
                        <div className="bg-white p-10 rounded-[45px] shadow-sm border border-gray-100">
                            <div className="flex items-center gap-4 mb-10">
                                <div className="bg-blue-600 p-3 rounded-2xl shadow-xl shadow-blue-100">
                                    <Plus className="h-6 w-6 text-white" />
                                </div>
                                <h2 className="text-xl font-black text-gray-900 tracking-tight">Create New Entry Pass</h2>
                            </div>

                            <div className="flex gap-4 mb-10">
                                {[
                                    { id: 'guest', label: 'Guest', icon: User },
                                    { id: 'delivery', label: 'Delivery', icon: Package },
                                    { id: 'service', label: 'Service', icon: Settings },
                                ].map((type) => (
                                    <button
                                        key={type.id}
                                        onClick={() => setPassType(type.id)}
                                        className={`flex-1 flex flex-col items-center gap-3 py-6 rounded-3xl border transition-all duration-300 ${passType === type.id
                                                ? 'bg-blue-600 border-blue-600 text-white shadow-xl shadow-blue-100'
                                                : 'bg-gray-50 border-gray-100 text-gray-400 hover:bg-gray-100 hover:text-gray-600'
                                            }`}
                                    >
                                        <type.icon className="h-6 w-6" />
                                        <span className="text-[10px] font-black uppercase tracking-widest">{type.label}</span>
                                    </button>
                                ))}
                            </div>

                            <div className="space-y-6">
                                <div className="space-y-2">
                                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest px-2">Visitor Detail</p>
                                    <input type="text" placeholder="Visitor Full Name / Company" className="w-full p-5 bg-gray-50 border border-gray-100 rounded-3xl text-sm font-bold focus:ring-2 focus:ring-blue-500 focus:bg-white transition outline-none" />
                                </div>
                                <div className="space-y-2">
                                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest px-2">Identification (Optional)</p>
                                    <input type="text" placeholder="Vehicle Number (e.g. MH-12-XX-0000)" className="w-full p-5 bg-gray-50 border border-gray-100 rounded-3xl text-sm font-bold focus:ring-2 focus:ring-blue-500 focus:bg-white transition outline-none font-mono uppercase" />
                                </div>
                                <button className="w-full bg-blue-600 text-white py-5 rounded-3xl font-black text-xs uppercase tracking-widest shadow-2xl shadow-blue-100 hover:bg-blue-700 hover:-translate-y-1 transition-all active:scale-95 flex items-center justify-center gap-3">
                                    Generate Pass Code <ArrowRight className="h-4 w-4" />
                                </button>
                            </div>
                        </div>

                        {/* Info Alert */}
                        <div className="bg-purple-50 border border-purple-100 p-8 rounded-[40px] flex items-start gap-4">
                            <div className="p-3 bg-purple-100 text-purple-600 rounded-2xl">
                                <Shield className="h-6 w-6" />
                            </div>
                            <div>
                                <h4 className="font-black text-purple-900 text-sm mb-2">Gate Verification Enabled</h4>
                                <p className="text-xs text-purple-800/80 font-bold leading-relaxed">
                                    Once generated, your visitor will receive a secure QR code. They must present this at the main gate for instant entry. Security will be notified of their arrival.
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Active Passes */}
                    <div className="lg:col-span-5 space-y-8">
                        <div className="bg-white p-10 rounded-[45px] shadow-sm border border-gray-100 h-full">
                            <h2 className="text-xl font-black text-gray-900 tracking-tight mb-8 px-2">Active Clearances</h2>
                            <div className="space-y-6">
                                {activePasses.map(pass => (
                                    <div key={pass.id} className="p-6 bg-gray-50/50 border border-gray-100 rounded-[35px] group transition hover:bg-white hover:shadow-xl hover:shadow-gray-100 hover:border-transparent cursor-pointer">
                                        <div className="flex justify-between items-start mb-6">
                                            <div className="flex items-center gap-4">
                                                <div className={`p-4 rounded-2xl ${pass.color} group-hover:scale-110 transition duration-500`}>
                                                    <pass.icon className="h-6 w-6" />
                                                </div>
                                                <div>
                                                    <p className="text-sm font-black text-gray-900">{pass.name}</p>
                                                    <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">{pass.type}</p>
                                                </div>
                                            </div>
                                            <div className="flex flex-col items-end">
                                                <div className="flex items-center text-orange-600 text-[10px] font-black uppercase tracking-widest mb-1">
                                                    <Clock className="w-3.5 h-3.5 mr-1" /> {pass.expires}
                                                </div>
                                                <span className="text-[8px] font-black px-2 py-0.5 bg-purple-100 text-purple-600 rounded-full uppercase tracking-widest">Valid</span>
                                            </div>
                                        </div>

                                        <div className="flex items-center justify-between gap-4 p-4 bg-white rounded-2xl border border-gray-50">
                                            <div className="flex items-center gap-3">
                                                <QrCode className="w-5 h-5 text-gray-400" />
                                                <span className="text-xl font-black text-gray-900 tracking-widest">{pass.code}</span>
                                            </div>
                                            <button className="flex items-center gap-2 text-blue-600 font-bold text-[10px] uppercase tracking-widest hover:bg-blue-50 px-3 py-2 rounded-xl transition">
                                                <Share2 className="w-4 h-4" /> Share
                                            </button>
                                        </div>
                                    </div>
                                ))}

                                {activePasses.length === 0 && (
                                    <div className="py-20 text-center opacity-20">
                                        <QrCode className="h-16 w-16 mx-auto mb-4" />
                                        <p className="text-sm font-black uppercase tracking-widest">No Active Passes</p>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
