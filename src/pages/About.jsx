import React from 'react';
import {
    Shield, Target, Award, Users,
    ArrowRight, ArrowLeft, Eye, Star, Zap, Layout
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function AboutPage() {
    const navigate = useNavigate();

    const stats = [
        { val: "100k+", label: "Active Residents" },
        { val: "500+", label: "Premium Societies" },
        { val: "99.9%", label: "Security Uptime" },
        { val: "24/7", label: "Global Support" }
    ];

    const cards = [
        {
            title: "Our Vision",
            icon: Eye,
            desc: "Pioneering the future of community living where technology and luxury meet to create seamless, secure, and harmonious environments.",
            bg: "bg-purple-50",
            color: "text-purple-600"
        },
        {
            title: "Our Mission",
            icon: Target,
            desc: "To provide residential complexes with enterprise-grade management tools that elevate the standard of living for every resident.",
            bg: "bg-violet-50",
            color: "text-violet-600"
        },
        {
            title: "Core Values",
            icon: Star,
            desc: "Built on transparency, innovation, and uncompromising security. We prioritize the needs of the community in everything we do.",
            bg: "bg-amber-50",
            color: "text-amber-600"
        },
        {
            title: "Platform Highlights",
            icon: Zap,
            desc: "AI-driven visitor management, automated billing, and a zero-latency resident communication hub built for the modern age.",
            bg: "bg-emerald-50",
            color: "text-emerald-600"
        }
    ];

    return (
        <div className="min-h-screen bg-[#faf5ff] font-sans">
            <header className="py-24 bg-gradient-to-br from-purple-800 to-purple-950 text-white relative overflow-hidden">
                <div className="max-w-7xl mx-auto px-6 relative z-10">
                    <button
                        onClick={() => navigate('/')}
                        className="inline-flex items-center gap-2 mb-10 px-6 py-3 bg-white/10 hover:bg-white/20 backdrop-blur-sm rounded-xl text-[10px] font-black uppercase tracking-[0.2em] transition border border-white/20"
                    >
                        <ArrowLeft className="h-4 w-4" />
                        Back to Home
                    </button>
                    <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black mb-6 tracking-tight">Our Legacy & Vision</h1>
                    <p className="text-lg sm:text-xl text-purple-100/60 max-w-3xl mx-auto font-medium leading-relaxed">
                        Pioneering the future of community management through innovation, transparency, and architectural excellence.
                    </p>
                </div>
                <div className="absolute top-0 left-0 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl -translate-y-1/2 -translate-x-1/2"></div>
                <div className="absolute bottom-0 right-0 w-96 h-96 bg-violet-500/10 rounded-full blur-3xl translate-y-1/2 translate-x-1/2"></div>
            </header>

            <main className="max-w-7xl mx-auto px-6 py-24 sm:py-32 space-y-32">
                <section className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
                    <div className="space-y-10">
                        <div className="inline-flex items-center gap-3 text-[10px] font-black text-purple-600 uppercase tracking-[0.2em] bg-purple-50 px-5 py-2.5 rounded-full">
                            <span className="w-1.5 h-1.5 bg-purple-600 rounded-full animate-pulse"></span>
                            Established 2012
                        </div>
                        <h2 className="text-4xl sm:text-5xl font-black text-gray-900 leading-tight tracking-tight">Built by Visionaries for Modern Living</h2>
                        <p className="text-lg text-gray-500 font-medium leading-relaxed">
                            CommunityHub Pro started as a small internal tool for a luxury apartment complex. Today, it powers over 500 premium societies across the country, managing billions in transactions and millions of visitor entries annually.
                        </p>
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-8">
                            {stats.map((s, i) => (
                                <div key={i}>
                                    <p className="text-3xl font-black text-purple-600 mb-1">{s.val}</p>
                                    <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest">{s.label}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className="relative group">
                        <div className="absolute -inset-6 bg-purple-600/5 blur-3xl rounded-[3rem] group-hover:bg-purple-600/10 transition-all duration-700"></div>
                        <img
                            src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=1200"
                            className="relative rounded-[3rem] shadow-2xl border border-purple-50 group-hover:scale-[1.02] transition-transform duration-700"
                            alt="About Hub"
                        />
                    </div>
                </section>

                <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {cards.map((card, i) => (
                        <div key={i} className="bg-white p-10 rounded-[2.5rem] border border-purple-100/50 hover:border-purple-300 hover:shadow-2xl hover:shadow-purple-100/30 transition-all duration-500 group flex flex-col items-start">
                            <div className={`${card.bg} ${card.color} p-5 rounded-2xl mb-8 group-hover:rotate-6 transition-transform`}>
                                <card.icon className="h-8 w-8" />
                            </div>
                            <h3 className="text-2xl font-black text-gray-900 mb-4 tracking-tight">{card.title}</h3>
                            <p className="text-gray-500 text-base font-medium leading-relaxed">{card.desc}</p>
                        </div>
                    ))}
                </section>
            </main>

            {/* Platform Highlights CTA */}
            <section className="bg-white py-24 sm:py-32">
                <div className="max-w-[1400px] mx-auto px-6">
                    <div className="bg-gradient-to-br from-purple-900 to-indigo-950 rounded-[3rem] p-10 sm:p-20 text-center text-white relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-3xl translate-x-1/3 -translate-y-1/3"></div>
                        <div className="relative z-10 space-y-8">
                            <h2 className="text-3xl sm:text-5xl font-black tracking-tight">Join the Digital Revolution</h2>
                            <p className="text-purple-100/60 text-lg sm:text-xl font-medium max-w-2xl mx-auto">
                                We are committed to constantly evolving our platform to meet the needs of tomorrow's smart cities.
                            </p>
                            <button className="px-12 py-5 bg-white text-purple-900 rounded-2xl font-black text-xs uppercase tracking-[0.2em] shadow-2xl hover:scale-105 transition active:scale-95">
                                Work With Us
                            </button>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
