import React from 'react';
import {
    Briefcase, Waves, Dumbbell, Coffee,
    Wifi, Car, ShieldCheck, Heart, ArrowRight, ArrowLeft,
    Utensils, Sparkles, MapPin, Zap
} from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

export default function ServicesPage() {
    const navigate = useNavigate();

    const services = [
        {
            label: "Concierge Services",
            icon: Heart,
            desc: "24/7 dedicated assistance for logistics, bookings, and emergency resident support.",
            tag: "Available 24/7",
            color: "text-rose-600",
            bg: "bg-rose-50"
        },
        {
            label: "Smart Connectivity",
            icon: Wifi,
            desc: "Ultra-high-speed managed fiber network throughout the premises with 99.9% uptime.",
            tag: "Included",
            color: "text-blue-600",
            bg: "bg-blue-50"
        },
        {
            label: "Elite Recreation",
            icon: Waves,
            desc: "Access to the temperature-controlled infinity pool, luxury spa, and fitness lounge.",
            tag: "Premium Access",
            color: "text-cyan-600",
            bg: "bg-cyan-50"
        },
        {
            label: "Facility Management",
            icon: Briefcase,
            desc: "On-site managers specialized in landscape, infrastructure, and facility maintenance.",
            tag: "Professional",
            color: "text-slate-600",
            bg: "bg-slate-50"
        },
        {
            label: "Gourmet Dining",
            icon: Utensils,
            desc: "In-house fine dining and coffee bar serving curated global cuisines to residents.",
            tag: "On-Demand",
            color: "text-orange-600",
            bg: "bg-orange-50"
        },
        {
            label: "Valet & EV Parking",
            icon: Car,
            desc: "Automated multi-level parking with dedicated EV charging stations and valet service.",
            tag: "Smart Access",
            color: "text-emerald-600",
            bg: "bg-emerald-50"
        },
        {
            label: "Home Automation",
            icon: Zap,
            desc: "Smart home setups and troubleshooting for enhanced energy efficiency and comfort.",
            tag: "Add-on",
            color: "text-yellow-600",
            bg: "bg-yellow-50"
        },
        {
            label: "Pet Care Zone",
            icon: Sparkles,
            desc: "Dedicated grooming and play area for your furry friends with professional care.",
            tag: "Booking Required",
            color: "text-purple-600",
            bg: "bg-purple-50"
        }
    ];

    return (
        <div className="min-h-screen bg-[#faf5ff] font-sans">
            <header className="py-24 bg-gradient-to-br from-violet-600 to-purple-900 text-white relative overflow-hidden">
                <div className="max-w-7xl mx-auto px-6 relative z-10">
                    <button
                        onClick={() => navigate('/')}
                        className="inline-flex items-center gap-2 mb-10 px-6 py-3 bg-white/10 hover:bg-white/20 backdrop-blur-sm rounded-xl text-[10px] font-black uppercase tracking-[0.2em] transition border border-white/20"
                    >
                        <ArrowLeft className="h-4 w-4" />
                        Back to Home
                    </button>
                    <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black mb-6 tracking-tight">Luxury Services</h1>
                    <p className="text-lg sm:text-xl text-violet-100/80 max-w-3xl font-medium leading-relaxed">
                        Redefining urban living with a curated selection of premium services designed for your comfort and convenience.
                    </p>
                </div>
                <div className="absolute bottom-0 right-0 w-80 h-80 bg-white/5 rounded-full blur-3xl translate-y-1/2 translate-x-1/2"></div>
                <div className="absolute top-0 left-0 w-64 h-64 bg-violet-400/10 rounded-full blur-[100px] -translate-x-1/2 -translate-y-1/2"></div>
            </header>

            <main className="max-w-7xl mx-auto px-6 py-24 sm:py-32 space-y-32">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {services.map((s, i) => (
                        <div key={i} className="bg-white p-8 rounded-[2rem] border border-purple-50 hover:border-purple-200 hover:shadow-2xl hover:shadow-purple-100/30 transition-all duration-500 group relative flex flex-col items-center text-center">
                            <div className={`${s.bg} ${s.color} w-16 h-16 rounded-2xl flex items-center justify-center mb-8 group-hover:rotate-6 transition-transform`}>
                                <s.icon className="h-8 w-8" />
                            </div>
                            <div className="absolute top-6 right-6">
                                <span className="text-[9px] font-black uppercase tracking-widest px-2.5 py-1 bg-purple-50 text-purple-600 rounded-full border border-purple-100/50">
                                    {s.tag}
                                </span>
                            </div>
                            <h3 className="text-lg font-black text-gray-900 mb-4 tracking-tight">{s.label}</h3>
                            <p className="text-gray-400 text-sm font-medium leading-relaxed flex-grow">{s.desc}</p>
                        </div>
                    ))}
                </div>

                <div className="bg-white p-10 sm:p-16 lg:p-20 rounded-[3rem] border border-purple-100/50 flex flex-col lg:flex-row items-center gap-16 lg:gap-24 overflow-hidden relative group">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-purple-100/20 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-1000"></div>
                    <div className="flex-1 space-y-8 relative z-10">
                        <div className="inline-flex items-center gap-2 px-4 py-2 bg-purple-50 rounded-full text-[10px] font-black text-purple-600 uppercase tracking-widest">
                            <Sparkles className="h-3 w-3" /> Exclusive for residents
                        </div>
                        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-gray-900 tracking-tight leading-tight">Experience Global Living Standards</h2>
                        <p className="text-lg text-gray-500 font-medium leading-relaxed">
                            Our services are tailored to meet the needs of modern global citizens. From EV charging stations to temperature-controlled pools, every detail is engineered for excellence.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4">
                            <button className="px-10 py-5 bg-purple-600 text-white rounded-2xl font-black text-xs uppercase tracking-[0.2em] shadow-xl shadow-purple-200 hover:scale-105 transition active:scale-95">
                                Schedule a Tour
                            </button>
                            <button className="px-10 py-5 bg-white border-2 border-purple-600 text-purple-600 rounded-2xl font-black text-xs uppercase tracking-[0.2em] hover:bg-purple-50 transition active:scale-95">
                                Portal Login
                            </button>
                        </div>
                    </div>
                    <div className="flex-1 relative">
                        <div className="absolute inset-0 bg-purple-600/5 rounded-[2.5rem] blur-xl animate-pulse"></div>
                        <img
                            src="https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&q=80&w=1200"
                            className="relative rounded-[2.5rem] shadow-2xl border border-purple-50 group-hover:scale-[1.02] transition-transform duration-700"
                            alt="Luxury Pool"
                        />
                    </div>
                </div>
            </main>

            {/* Scale Footer Notice */}
            <div className="bg-purple-900 py-12 text-center text-white/60">
                <p className="text-[10px] font-black uppercase tracking-[0.5em]">Future scalability enabled for additional service modules</p>
            </div>
        </div>
    );
}
